import os

import pytest

from jarvis_pc.tela import see_screen


class Spy:
    def __init__(self):
        self.grabs = 0
        self.prompts = []

    def grab(self):
        self.grabs += 1
        return b"\x89PNG-fake"

    def vision(self, model, prompt, png):
        self.prompts.append((model, prompt, png))
        return "Um vídeo de culinária está aberto."


def test_inclui_titulo_no_prompt():
    spy = Spy()
    text = see_screen(
        "O que você acha?", grab=spy.grab, title=lambda: "Receita de bolo - YouTube", ask_vision=spy.vision
    )
    model, prompt, png = spy.prompts[0]
    assert "Receita de bolo - YouTube" in prompt
    assert "O que você acha?" in prompt
    assert png == b"\x89PNG-fake"
    assert "vídeo de culinária" in text


@pytest.mark.parametrize("title", ["Banco do Brasil - Chrome", "BANCO", "Bitwarden", "Minha Senha"])
def test_titulo_bloqueado_nao_captura(title):
    spy = Spy()
    text = see_screen(grab=spy.grab, title=lambda: title, ask_vision=spy.vision)
    assert spy.grabs == 0
    assert spy.prompts == []
    assert "privacidade" in text


def test_bloqueio_ignora_maiusculas_e_acentos():
    spy = Spy()
    text = see_screen(grab=spy.grab, title=lambda: "BÁNCO digital", ask_vision=spy.vision)
    assert spy.grabs == 0 and "privacidade" in text


def test_ollama_fora_do_ar():
    def down(model, prompt, png):
        raise ConnectionError("recusou")

    text = see_screen(grab=lambda: b"x", title=lambda: "Video", ask_vision=down)
    assert "Ollama não está respondendo" in text


def test_modelo_nao_baixado():
    def missing(model, prompt, png):
        raise RuntimeError("model 'gemma3:4b' not found")

    text = see_screen(grab=lambda: b"x", title=lambda: "Video", ask_vision=missing)
    assert "ollama pull gemma3:4b" in text


def test_nada_vai_para_disco(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    monkeypatch.setenv("TMPDIR", str(tmp_path))
    monkeypatch.setattr("tempfile.tempdir", str(tmp_path))
    spy = Spy()
    see_screen(grab=spy.grab, title=lambda: "Video", ask_vision=spy.vision)
    assert list(tmp_path.iterdir()) == []
    assert os.listdir(tmp_path) == []


@pytest.mark.parametrize("title", ["Pixar - Trailer oficial - YouTube", "Pixel 9 review - Chrome", "Bancos de imagens grátis"])
def test_bloqueio_nao_pega_palavras_parecidas(title):
    spy = Spy()
    text = see_screen(grab=spy.grab, title=lambda: title, ask_vision=spy.vision)
    # "Bancos de imagens" é plural de banco: continua bloqueado (conservador); Pixar e Pixel não.
    if "Bancos" in title:
        assert spy.grabs == 0
    else:
        assert spy.grabs == 1, text


@pytest.mark.parametrize("title", ["Pix - Nubank - Google Chrome", "Senhas salvas - Chrome"])
def test_bloqueio_pega_palavra_inteira_e_plural(title):
    spy = Spy()
    see_screen(grab=spy.grab, title=lambda: title, ask_vision=spy.vision)
    assert spy.grabs == 0
