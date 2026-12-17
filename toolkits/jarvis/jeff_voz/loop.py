"""Laço de voz: grava (tecla), transcreve, pergunta ao agente e mostra/fala a resposta."""

from __future__ import annotations

from typing import Any, Callable

from jeff_voz.comando import handle_utterance


def run(
    record: Callable[[], Any],
    transcribe: Callable[[Any], str],
    ask: Callable[[str], str],
    speak: Callable[[str], None] | None = None,
) -> None:
    """`record` bloqueia até o usuário falar e soltar a tecla; devolver None encerra o laço."""
    while True:
        audio = record()
        if audio is None:
            return
        heard = transcribe(audio)
        if heard.strip():
            print(f"Ouvi: {heard}", flush=True)
        reply = handle_utterance(heard, ask=ask, speak=speak)
        if reply is not None:
            print(reply, flush=True)
