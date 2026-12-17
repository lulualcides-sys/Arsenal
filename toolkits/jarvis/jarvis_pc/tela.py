"""Ver a tela SOB PEDIDO: captura em memória, descreve com modelo de visão local (Ollama)."""

from __future__ import annotations

import base64
import re
from typing import Callable

import httpx

from jarvis_pc import config
from jarvis_pc.texto import normalize


def _grab_png() -> bytes:
    import mss
    import mss.tools

    with mss.mss() as sct:
        shot = sct.grab(sct.monitors[1])
        return mss.tools.to_png(shot.rgb, shot.size)


def _active_title() -> str:
    try:
        import ctypes

        user32 = ctypes.windll.user32  # só existe no Windows
        hwnd = user32.GetForegroundWindow()
        buffer = ctypes.create_unicode_buffer(512)
        user32.GetWindowTextW(hwnd, buffer, 512)
        return buffer.value
    except (AttributeError, OSError):
        return ""


def _ollama_vision(model: str, prompt: str, png: bytes) -> str:
    body = {
        "model": model,
        "stream": False,
        "messages": [
            {"role": "user", "content": prompt, "images": [base64.b64encode(png).decode()]}
        ],
    }
    try:
        response = httpx.post(f"{config.OLLAMA_URL}/api/chat", json=body, timeout=120)
    except httpx.ConnectError as exc:
        raise ConnectionError(str(exc)) from exc
    if response.status_code == 404:
        raise RuntimeError(response.text)
    response.raise_for_status()
    return response.json()["message"]["content"]


def _is_blocked(title: str) -> bool:
    folded = normalize(title)
    # Palavra inteira (com plural simples): "pix" bloqueia "Pix", mas não "Pixar" nem "Pixel".
    return any(re.search(rf"\b{re.escape(term)}s?\b", folded) for term in config.SCREEN_BLOCKLIST)


def see_screen(
    question: str = "Descreva o que está na tela.",
    *,
    grab: Callable[[], bytes] = _grab_png,
    title: Callable[[], str] = _active_title,
    ask_vision: Callable[[str, str, bytes], str] = _ollama_vision,
) -> str:
    window = title()
    if _is_blocked(window):
        return "Não olhei a tela por privacidade: a janela ativa parece ser de banco ou senhas."
    prompt = (
        f"Janela ativa: {window or 'desconhecida'}.\n"
        f"Pedido do usuário: {question}\n"
        "Responda em português, de forma objetiva, descrevendo o que aparece na imagem."
    )
    try:
        description = ask_vision(config.VISION_MODEL, prompt, grab())
    except ConnectionError:
        return "O Ollama não está respondendo. Abra o Ollama e tente de novo."
    except RuntimeError as exc:
        if "not found" in str(exc).lower():
            return f"O modelo de visão não está baixado. Rode: ollama pull {config.VISION_MODEL}"
        return f"Falha ao analisar a tela: {exc}"
    return f"Janela ativa: {window or 'desconhecida'}. Na tela: {description}"
