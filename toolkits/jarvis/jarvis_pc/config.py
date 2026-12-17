"""Configuração única do Jarvis no PC. Edite aqui para trocar nome, cidade, apps e sites."""

ASSISTANT_NAME: str = "Jeff"

# Coordenadas aproximadas de Mongaguá-SP; o roteiro de teste confere a cidade no PC real.
CITY: dict = {
    "name": "Mongaguá",
    "latitude": -24.0933,
    "longitude": -46.6197,
    "timezone": "America/Sao_Paulo",
}

OLLAMA_URL: str = "http://localhost:11434"
VISION_MODEL: str = "gemma3:4b"

# apelido (minúsculas, sem acento) -> executável. Só o que estiver aqui pode ser aberto.
ALLOWED_APPS: dict[str, str] = {
    "chrome": "chrome.exe",
    "edge": "msedge.exe",
    "calculadora": "calc.exe",
    "bloco de notas": "notepad.exe",
    "explorador": "explorer.exe",
}

# apelido -> URL https.
ALLOWED_SITES: dict[str, str] = {
    "youtube": "https://www.youtube.com",
    "gmail": "https://mail.google.com",
    "google": "https://www.google.com",
    "github": "https://github.com",
}

# Se o título da janela ativa contiver algum destes termos, a tela NÃO é capturada.
SCREEN_BLOCKLIST: tuple[str, ...] = (
    "banco",
    "senha",
    "password",
    "bitwarden",
    "1password",
    "keepass",
    "pix",
)

HOTKEY: str = "f9"
