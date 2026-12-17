import pytest

from jarvis_pc import teclas


class FakeBackend:
    def __init__(self):
        self.calls = []

    def hotkey(self, *keys):
        self.calls.append(("hotkey", keys))

    def press(self, key):
        self.calls.append(("press", key))


@pytest.fixture
def fb():
    return FakeBackend()


def test_next_tab(fb):
    teclas.next_tab(fb)
    assert fb.calls == [("hotkey", ("ctrl", "tab"))]


def test_prev_tab(fb):
    teclas.prev_tab(fb)
    assert fb.calls == [("hotkey", ("ctrl", "shift", "tab"))]


def test_switch_window(fb):
    teclas.switch_window(fb)
    assert fb.calls == [("hotkey", ("alt", "tab"))]


@pytest.mark.parametrize(
    "action,key", [("up", "volumeup"), ("down", "volumedown"), ("mute", "volumemute")]
)
def test_volume(fb, action, key):
    teclas.set_volume(action, fb)
    assert fb.calls == [("press", key)]


@pytest.mark.parametrize(
    "action,key",
    [("play_pause", "playpause"), ("next", "nexttrack"), ("previous", "prevtrack")],
)
def test_media(fb, action, key):
    teclas.media(action, fb)
    assert fb.calls == [("press", key)]


def test_acao_invalida_nao_pressiona_nada(fb):
    assert "inválid" in teclas.set_volume("explodir", fb)
    assert "inválid" in teclas.media("explodir", fb)
    assert fb.calls == []
