"""Peças reais (microfone, Whisper, OpenJarvis). Imports pesados são tardios; só rodam no Windows."""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any, Callable

from jarvis_pc import config

SAMPLE_RATE = 16_000


def make_record(hotkey: str = config.HOTKEY) -> Callable[[], Any]:
    def record():
        import keyboard
        import numpy as np
        import sounddevice as sd

        keyboard.wait(hotkey)
        frames = []
        with sd.InputStream(samplerate=SAMPLE_RATE, channels=1, dtype="float32",
                            callback=lambda data, *_: frames.append(data.copy())):
            while keyboard.is_pressed(hotkey):
                sd.sleep(30)
        return np.concatenate(frames).flatten() if frames else np.zeros(0, dtype="float32")

    return record


def make_transcribe(model_size: str | None = None) -> Callable[[Any], str]:
    model_size = model_size or os.environ.get("JEFF_WHISPER", "small")
    state: dict[str, Any] = {}

    def transcribe(audio) -> str:
        if len(audio) < SAMPLE_RATE // 4:  # menos de 0,25 s: ruído de toque na tecla
            return ""
        if "model" not in state:
            from faster_whisper import WhisperModel

            state["model"] = WhisperModel(model_size, device="cpu", compute_type="int8")
        segments, _ = state["model"].transcribe(audio, language="pt", vad_filter=True)
        return " ".join(segment.text.strip() for segment in segments).strip()

    return transcribe


def _find_jarvis() -> str:
    found = shutil.which("jarvis")
    if found:
        return found
    candidate = Path(sys.executable).parent / ("jarvis.exe" if os.name == "nt" else "jarvis")
    return str(candidate)


def _parse_answer(stdout: str) -> tuple[str, list[str]]:
    """Extrai (texto, ferramentas usadas) da saida de `jarvis ask --json`, ignorando o banner."""
    start, end = stdout.find("{"), stdout.rfind("}")
    if start != -1 and end > start:
        try:
            data = json.loads(stdout[start : end + 1])
            tools = [r.get("tool_name", "?") for r in data.get("tool_results", [])]
            return str(data.get("content", "")).strip(), tools
        except (json.JSONDecodeError, AttributeError):
            pass
    return stdout.strip(), []


def make_ask(
    agent: str | None = None,
    jarvis_cmd: str | None = None,
    runner: Callable[..., Any] = subprocess.run,
    log: Callable[[str], None] = print,
) -> Callable[[str], str]:
    agent = agent or os.environ.get("JEFF_AGENT", "native_react")
    command = jarvis_cmd or _find_jarvis()

    def ask(text: str) -> str:
        done = runner([command, "ask", "--json", "--agent", agent, text],
                      capture_output=True, text=True, timeout=300)
        answer, tools = _parse_answer(done.stdout or "")
        log(f"  (ferramentas usadas: {', '.join(tools)})" if tools else "  (nenhuma ferramenta usada)")
        return answer or "Não consegui uma resposta do Jarvis."

    return ask
