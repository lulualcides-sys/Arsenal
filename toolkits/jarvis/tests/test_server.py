import asyncio

from jarvis_pc.server import build_server

EXPECTED = {
    "pc_weather",
    "pc_next_tab",
    "pc_prev_tab",
    "pc_switch_window",
    "pc_open",
    "pc_volume",
    "pc_media",
    "pc_datetime",
    "pc_see_screen",
}

FORBIDDEN_WORDS = {"shell", "exec", "delete", "remove", "kill", "run", "cmd"}


def _names():
    return {tool.name for tool in asyncio.run(build_server().list_tools())}


def test_ferramentas_registradas():
    assert _names() == EXPECTED


def test_nenhuma_ferramenta_de_shell():
    for name in _names():
        assert not (set(name.split("_")) & FORBIDDEN_WORDS), name


def test_pc_datetime_formato():
    result = asyncio.run(build_server().call_tool("pc_datetime", {}))
    text = str(result)
    assert any(
        day in text
        for day in (
            "segunda-feira",
            "terça-feira",
            "quarta-feira",
            "quinta-feira",
            "sexta-feira",
            "sábado",
            "domingo",
        )
    )
    assert ":" in text
