"""Tratamento do que foi falado: remove o nome do assistente e decide se vale chamar o agente."""

from __future__ import annotations

import re
from typing import Callable

from jarvis_pc.config import ASSISTANT_NAME

# Variantes que o reconhecimento de fala costuma produzir para "Jeff".
_VARIANTS = {"jeff": ("jeff", "jef", "geff", "jeph", "geph")}


def strip_name(text: str, name: str = ASSISTANT_NAME) -> str:
    names = _VARIANTS.get(name.casefold(), (name.casefold(),))
    pattern = r"^\s*(?:" + "|".join(re.escape(n) for n in names) + r")\b[\s,.:;!?\-]*"
    return re.sub(pattern, "", text, count=1, flags=re.IGNORECASE)


def handle_utterance(
    text: str,
    ask: Callable[[str], str],
    speak: Callable[[str], None] | None,
) -> str | None:
    cleaned = strip_name(text).strip()
    if not re.search(r"\w", cleaned):
        return None
    reply = ask(cleaned)
    if speak is not None:
        speak(reply)
    return reply
