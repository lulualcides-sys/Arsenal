# Instalador do Jarvis (OpenJarvis 1.0.4 + extensoes jarvis-pc) para Windows.
# Uso (PowerShell, na pasta toolkits\jarvis):  .\instalar.ps1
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

Write-Host "== 3/7 Ambiente isolado e pacotes =="
uv venv -p 3.13 $Venv
uv pip install -p $VenvPython "OpenJarvis==1.0.4"
uv pip install -p $VenvPython -e $Here

Write-Host "== 4/7 Configuracao do OpenJarvis =="
$ConfigDir = $env:OPENJARVIS_HOME
if (-not $ConfigDir) { $ConfigDir = Join-Path $env:USERPROFILE ".openjarvis" }
$ConfigPath = Join-Path $ConfigDir "config.toml"
if (Test-Path $ConfigPath) {
    $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
    Copy-Item $ConfigPath "$ConfigPath.bak-$stamp"
    Write-Host "Backup da configuracao antiga: $ConfigPath.bak-$stamp"
}
& $VenvJarvis init --preset chat-simple --force

Write-Host "== 5/7 Ligando o servidor MCP jarvis-pc =="
$server = [ordered]@{
    name    = "jarvis-pc"
    command = $VenvPython
    args    = @("-m", "jarvis_pc")
}
# UTF-8 SEM BOM: o BOM que o PowerShell 5.1 grava com -Encoding UTF8 pode quebrar o parser de TOML/JSON.
$NoBom = New-Object System.Text.UTF8Encoding($false)
$json = ConvertTo-Json -InputObject @($server) -Depth 4
[System.IO.File]::WriteAllText((Join-Path $ConfigDir "mcp-servers.json"), $json, $NoBom)

# Garante: [tools.mcp] com enabled = true e servers = "mcp-servers.json" (sem chave duplicada).
$lines = Get-Content -Path $ConfigPath -Encoding UTF8
$out = New-Object System.Collections.Generic.List[string]
$inMcp = $false
$found = $false
foreach ($line in $lines) {
    if ($line -match '^\s*\[tools\.mcp\]\s*$') {
        $inMcp = $true
        $found = $true
        $out.Add($line)
        $out.Add('servers = "mcp-servers.json"')
        continue
    }
    if ($line -match '^\s*\[') { $inMcp = $false }
    if ($inMcp -and $line -match '^\s*servers\s*=') { continue }
    $out.Add($line)
}
if (-not $found) {
    $out.Add("")
    $out.Add("[tools.mcp]")
    $out.Add("enabled = true")
    $out.Add('servers = "mcp-servers.json"')
}
[System.IO.File]::WriteAllLines($ConfigPath, $out.ToArray(), $NoBom)

Write-Host "== 6/7 Diagnostico =="
& $VenvJarvis doctor

Write-Host "== 7/7 Pronto =="
Write-Host "Teste rapido:  $VenvJarvis ask --agent native_react ""que horas sao?"""
Write-Host "Voz:           $VenvPython -m jeff_voz   (segure F9, fale 'Jeff, ...' e solte)"
Write-Host "Roteiro de teste de 5 minutos: LEIA-ME.md"
