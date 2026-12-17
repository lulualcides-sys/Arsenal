"""Teclas de atalho: abas, janelas, volume e mídia. O backend é injetável para teste."""

from __future__ import annotations

from typing import Literal, Protocol


class KeyBackend(Protocol):
    def hotkey(self, *keys: str) -> None: ...

    def press(self, key: str) -> None: ...


class PyAutoGuiBackend:
    """Backend real (Windows). O import é tardio para os testes rodarem em qualquer sistema."""

    def hotkey(self, *keys: str) -> None:
        import pyautogui

        pyautogui.hotkey(*keys)

    def press(self, key: str) -> None:
        import pyautogui

        pyautogui.press(key)


_VOLUME = {"up": "volumeup", "down": "volumedown", "mute": "volumemute"}
_MEDIA = {"play_pause": "playpause", "next": "nexttrack", "previous": "prevtrack"}


def next_tab(backend: KeyBackend) -> str:
    backend.hotkey("ctrl", "tab")
    return "Passei para a próxima aba."


def prev_tab(backend: KeyBackend) -> str:
    backend.hotkey("ctrl", "shift", "tab")
    return "Voltei para a aba anterior."


def switch_window(backend: KeyBackend) -> str:
    backend.hotkey("alt", "tab")
    return "Troquei de janela."


def set_volume(action: Literal["up", "down", "mute"], backend: KeyBackend) -> str:
    key = _VOLUME.get(action)
    if key is None:
        return f"Ação de volume inválida: {action!r}. Use up, down ou mute."
    backend.press(key)
    return "Volume ajustado."


def media(action: Literal["play_pause", "next", "previous"], backend: KeyBackend) -> str:
    key = _MEDIA.get(action)
    if key is None:
        return f"Ação de mídia inválida: {action!r}. Use play_pause, next ou previous."
    backend.press(key)
    return "Comando de mídia enviado."
