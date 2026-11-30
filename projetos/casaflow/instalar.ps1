# CasaFlow — instalação no Windows. Idempotente: pode rodar de novo sem problema.
$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Set-Location $PSScriptRoot
function Passo($t) { Write-Host "`n== $t ==" -ForegroundColor Cyan }

Passo "Python"
$py = Get-Command python -ErrorAction SilentlyContinue
if (-not $py) {
  Write-Host "Instalando Python 3.12 (winget)..."
  winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements
  Write-Host "Feche e abra este instalador de novo para o Python entrar no PATH." -ForegroundColor Yellow
  exit 1
}
python --version

Passo "Pillow (avaliação de fotos)"
python -m pip install --upgrade --quiet pillow

Passo "adb (platform-tools oficial do Google)"
$pt = Join-Path $PSScriptRoot "ferramentas\platform-tools\adb.exe"
if (-not (Test-Path $pt)) {
  New-Item -ItemType Directory -Force -Path ferramentas | Out-Null
  $zip = Join-Path $env:TEMP "platform-tools.zip"
  Invoke-WebRequest "https://dl.google.com/android/repository/platform-tools-latest-windows.zip" -OutFile $zip
  Expand-Archive $zip -DestinationPath ferramentas -Force
}
& $pt version | Select-Object -First 1

Passo "Ollama"
if (-not (Get-Command ollama -ErrorAction SilentlyContinue)) {
  winget install -e --id Ollama.Ollama --accept-source-agreements --accept-package-agreements
  $env:Path += ";$env:LOCALAPPDATA\Programs\Ollama"
}
$modelo = "qwen2.5vl:7b"
if (Test-Path config.json) { $c = Get-Content config.json -Raw | ConvertFrom-Json; if ($c.modelo) { $modelo = $c.modelo } }
Write-Host "Baixando modelo $modelo (~6 GB na primeira vez)..."
ollama pull $modelo

Passo "Configuração"
if (-not (Test-Path config.json)) { Copy-Item config.example.json config.json; Write-Host "config.json criado." }

Passo "ADBKeyboard no celular (acentos)"
$dev = (& $pt devices) | Select-String "`tdevice$"
if ($dev) {
  $tem = & $pt shell pm list packages com.android.adbkeyboard
  if (-not $tem) {
    $dst = Join-Path $env:TEMP "ADBKeyboard.apk"
    $urls = @()
    try {  # 1) alguma versão publicada (o projeto pode não ter "latest")
      $rels = Invoke-RestMethod "https://api.github.com/repos/senzhk/ADBKeyBoard/releases"
      $urls += $rels | ForEach-Object { $_.assets } | Where-Object { $_.name -like "*.apk" } | ForEach-Object { $_.browser_download_url }
    } catch { }
    $urls += "https://github.com/senzhk/ADBKeyBoard/raw/master/ADBKeyboard.apk"  # 2) APK na raiz do repositório
    $ok = $false
    foreach ($u in $urls) {
      try { Invoke-WebRequest $u -OutFile $dst; $ok = $true; Write-Host "APK baixado de $u"; break } catch { Write-Host "falhou: $u" }
    }
    if ($ok) { & $pt install -r $dst } else {
      Write-Host "Não consegui baixar o ADBKeyboard. Baixe o ADBKeyboard.apk em github.com/senzhk/ADBKeyBoard e rode: ferramentas\platform-tools\adb install ADBKeyboard.apk" -ForegroundColor Yellow
    }
  }
  & $pt shell ime enable com.android.adbkeyboard/.AdbIME
  # não troca o teclado do usuário: o CasaFlow liga o ADBKeyboard só durante a publicação e devolve o original
} else {
  Write-Host "Celular não conectado: conecte via USB (depuração ativada) e rode de novo para instalar o teclado." -ForegroundColor Yellow
}

Passo "Diagnóstico"
python -m casaflow.diagnostico
