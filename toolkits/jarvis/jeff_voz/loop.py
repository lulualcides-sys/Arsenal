"""Laço de voz: grava (tecla), transcreve, pergunta ao agente e mostra/fala a resposta."""

from __future__ import annotations

import time
from typing import Any, Callable

from jeff_voz.comando import handle_utterance


def run(
    record: Callable[[], Any],
    transcribe: Callable[[Any], str],
    ask: Callable[[str], str],
    speak: Callable[[str], None] | None = None,
    clock: Callable[[], float] = time.perf_counter,
) -> None:
    """`record` bloqueia até o usuário falar e soltar a tecla; devolver None encerra o laço."""
    while True:
        audio = record()
        if audio is None:
            return
        started = clock()
        heard = transcribe(audio)
        elapsed = clock() - started
        if heard.strip():
            print(f"Ouvi: {heard}  (transcrição: {elapsed:.1f} s)", flush=True)

        def timed_ask(text: str) -> str:
            began = clock()
            answer = ask(text)
            print(f"  (agente: {clock() - began:.1f} s)", flush=True)
            return answer

        reply = handle_utterance(heard, ask=timed_ask, speak=speak)
        if reply is not None:
            print(reply, flush=True)
