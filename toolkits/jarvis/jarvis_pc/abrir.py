"""Abrir apps e sites SOMENTE se estiverem nas listas de config.py."""

from __future__ import annotations

import os
from typing import Callable

from jarvis_pc import config
from jarvis_pc.texto import normalize


def _default_launcher(target: str) -> None:
    os.startfile(target)  # type: ignore[attr-defined]  # só existe no Windows


def open_target(name: str, launcher: Callable[[str], None] = _default_launcher) -> str:
    key = normalize(name)
    apps = {normalize(k): v for k, v in config.ALLOWED_APPS.items()}
    sites = {normalize(k): v for k, v in config.ALLOWED_SITES.items()}
    target = apps.get(key) or sites.get(key)
    if not key or target is None:
        known = ", ".join(sorted({*config.ALLOWED_APPS, *config.ALLOWED_SITES}))
        return f"Não posso abrir {name!r}: não está na lista permitida. Posso abrir: {known}."
    launcher(target)
    return f"Abrindo {key}."
