import pytest

from jarvis_pc import config
from jarvis_pc.abrir import open_target


class Recorder:
    def __init__(self):
        self.launched = []

    def __call__(self, target):
        self.launched.append(target)


def test_app_da_lista():
    rec = Recorder()
    open_target("Chrome", launcher=rec)
    assert rec.launched == [config.ALLOWED_APPS["chrome"]]


def test_site_da_lista():
    rec = Recorder()
    open_target("youtube", launcher=rec)
    assert rec.launched == [config.ALLOWED_SITES["youtube"]]
    assert rec.launched[0].startswith("https://")


def test_maiusculas_e_espacos_sao_aceitos():
    rec = Recorder()
    open_target("  CHROME ", launcher=rec)
    assert rec.launched == [config.ALLOWED_APPS["chrome"]]


def test_acento_e_ignorado():
    rec = Recorder()
    open_target("Explorádor", launcher=rec)
    assert rec.launched == [config.ALLOWED_APPS["explorador"]]


@pytest.mark.parametrize(
    "name",
    ["cmd", "powershell", "file:///c:/windows/system32", "javascript:alert(1)", "http://evil.test", ""],
)
def test_fora_da_lista_e_recusado(name):
    rec = Recorder()
    text = open_target(name, launcher=rec)
    assert rec.launched == []
    assert "não" in text.lower()
