# Instalador do Jarvis (OpenJarvis 1.0.4 + extensoes jarvis-pc) para Windows.
# Uso (PowerShell, na pasta toolkits\jarvis):  .\instalar.ps1
# Pode rodar de novo sem problema: o que ja foi baixado/instalado e reaproveitado.
# Texto sem acentos de proposito: o Windows PowerShell 5.1 le arquivos sem BOM como ANSI.
# Este script NUNCA usa os comandos de mineracao do OpenJarvis e NAO conecta Gmail/Drive.

$ErrorActionPreference = "Stop"
$Here = $PSScriptRoot
$Venv = Join-Path $Here ".venv-jarvis"
$VenvPython = Join-Path $Venv "Scripts\python.exe"
$VenvJarvis = Join-Path $Venv "Scripts\jarvis.exe"

function Need-Command($name) {
    return [bool](Get-Command $name -ErrorAction SilentlyContinue)
}

Write-Host "== 1/7 Ferramentas base (uv e Ollama) =="
if (-not (Need-Command "uv")) {
    winget install --id astral-sh.uv -e --accept-source-agreements --accept-package-agreements
    $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
if (-not (Need-Command "ollama")) {
    winget install --id Ollama.Ollama -e --accept-source-agreements --accept-package-agreements
    $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
if (-not (Need-Command "uv")) { throw "uv nao encontrado. Feche e reabra o PowerShell e rode de novo." }
if (-not (Need-Command "ollama")) { throw "ollama nao encontrado. Feche e reabra o PowerShell e rode de novo." }

Write-Host "== 2/7 Modelos (texto e visao) =="
# Um modelo por vez na memoria da placa de video (6 GB de VRAM).
$env:OLLAMA_MAX_LOADED_MODELS = "1"
[Environment]::SetEnvironmentVariable("OLLAMA_MAX_LOADED_MODELS", "1", "User")
ollama pull qwen3:8b
ollama pull gemma3:4b

# O OpenJarvis 1.0.4 abre o servidor MCP sem informar a codificacao e usa a pagina de codigo do
# Windows (cp1252), o que estraga os acentos das respostas. O modo UTF-8 do Python corrige os dois lados.
$env:PYTHONUTF8 = "1"
[Environment]::SetEnvironmentVariable("PYTHONUTF8", "1", "User")

Write-Host "== 3/7 Ambiente isolado e pacotes =="
if (-not (Test-Path $VenvPython)) { uv venv -p 3.13 $Venv }
uv pip install -p $VenvPython "OpenJarvis==1.0.4"
uv pip install -p $VenvPython -e $Here

Write-Host "== 4/7 Configuracao do OpenJarvis =="
$ConfigDir = $env:OPENJARVIS_HOME
if (-not $ConfigDir) { $ConfigDir = Join-Path $env:USERPROFILE ".openjarvis" }
New-Item -ItemType Directory -Force -Path $ConfigDir | Out-Null
$ConfigPath = Join-Path $ConfigDir "config.toml"
if (Test-Path $ConfigPath) {
    $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
    Copy-Item $ConfigPath "$ConfigPath.bak-$stamp"
    Write-Host "Backup da configuracao antiga: $ConfigPath.bak-$stamp"
}

Write-Host "== 5/7 Ligando o servidor MCP jarvis-pc =="
# O OpenJarvis 1.0.4 so aceita o JSON dos servidores MCP escrito dentro do config.toml.
$server = [ordered]@{
    name    = "jarvis-pc"
    command = $VenvPython
    args    = @("-m", "jarvis_pc")
}
$serversJson = ConvertTo-Json -InputObject @($server) -Depth 4 -Compress
$template = Get-Content -Path (Join-Path $Here "config\config.toml") -Raw -Encoding UTF8
$config = $template.Replace("__SERVERS_JSON__", $serversJson)
# UTF-8 SEM BOM: o BOM do PowerShell 5.1 pode quebrar o parser de TOML.
$NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($ConfigPath, $config, $NoBom)
Write-Host "Configuracao gravada em $ConfigPath"

Write-Host "== 6/7 Diagnostico =="
& $VenvJarvis doctor

Write-Host "== 7/7 Pronto =="
Write-Host "IMPORTANTE: feche e abra um PowerShell NOVO antes de usar (para valer o modo UTF-8 dos acentos)."
Write-Host "Teste rapido:  $VenvJarvis ask ""que horas sao?"""
Write-Host "Voz:           $VenvPython -m jeff_voz   (segure F9, fale 'Jeff, ...' e solte)"
Write-Host "Roteiro de teste de 5 minutos: LEIA-ME.md"
