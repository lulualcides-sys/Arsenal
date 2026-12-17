import json
import tomllib
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parents[1] / "config" / "config.toml"
WINDOWS_PYTHON = r"C:\Users\lucas\Arsenal\toolkits\jarvis\.venv-jarvis\Scripts\python.exe"


def _render(command: str) -> dict:
    servers = json.dumps(
        [{"name": "jarvis-pc", "command": command, "args": ["-m", "jarvis_pc"]}],
        separators=(",", ":"),
    )
    return tomllib.loads(TEMPLATE.read_text(encoding="utf-8").replace("__SERVERS_JSON__", servers))


def test_template_vira_toml_valido_com_servidor_inline():
    cfg = _render(WINDOWS_PYTHON)
    assert cfg["engine"]["default"] == "ollama"
    assert cfg["intelligence"]["default_model"] == "qwen3:8b"
    assert cfg["tools"]["mcp"]["enabled"] is True
    # O OpenJarvis 1.0.4 faz json.loads() direto neste valor: tem de ser JSON, não caminho de arquivo.
    servers = json.loads(cfg["tools"]["mcp"]["servers"])
    assert servers[0]["name"] == "jarvis-pc"
    assert servers[0]["command"] == WINDOWS_PYTHON
    assert servers[0]["args"] == ["-m", "jarvis_pc"]


def test_template_nao_usa_preset_nem_arquivo_de_servidores():
    text = TEMPLATE.read_text(encoding="utf-8")
    assert "mcp-servers.json" not in text.replace("# ", "").split("[tools.mcp]")[1]
