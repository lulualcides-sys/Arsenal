"""Servidor MCP (stdio) com as ferramentas do Jarvis no PC. Lista fixa: sem shell, sem apagar."""

from __future__ import annotations

from datetime import datetime
from typing import Literal
from zoneinfo import ZoneInfo

from mcp.server.fastmcp import FastMCP

from jarvis_pc import abrir, clima, config, tela, teclas

_WEEKDAYS = [
    "segunda-feira",
    "terça-feira",
    "quarta-feira",
    "quinta-feira",
    "sexta-feira",
    "sábado",
    "domingo",
]


def _datetime_text() -> str:
    now = datetime.now(ZoneInfo(config.CITY["timezone"]))
    return f"Hoje é {_WEEKDAYS[now.weekday()]}, {now:%d/%m/%Y}, agora são {now:%H:%M}."


def build_server() -> FastMCP:
    server = FastMCP("jarvis-pc")
    keys = teclas.PyAutoGuiBackend()

    @server.tool()
    def pc_weather(day: Literal["hoje", "amanha"] = "hoje") -> str:
        """Clima de Mongaguá: temperatura atual, máxima, mínima e chance de chuva (hoje ou amanhã)."""
        return clima.describe_weather(day)

    @server.tool()
    def pc_next_tab() -> str:
        """Vai para a próxima aba do navegador (Ctrl+Tab)."""
        return teclas.next_tab(keys)

    @server.tool()
    def pc_prev_tab() -> str:
        """Volta para a aba anterior do navegador (Ctrl+Shift+Tab)."""
        return teclas.prev_tab(keys)

    @server.tool()
    def pc_switch_window() -> str:
        """Troca para a outra janela aberta (Alt+Tab)."""
        return teclas.switch_window(keys)

    @server.tool()
    def pc_open(name: str) -> str:
        """Abre um programa ou site da lista permitida (ex.: chrome, youtube, calculadora)."""
        return abrir.open_target(name)

    @server.tool()
    def pc_volume(action: Literal["up", "down", "mute"]) -> str:
        """Ajusta o volume do PC: up (aumenta), down (diminui) ou mute (silencia)."""
        return teclas.set_volume(action, keys)

    @server.tool()
    def pc_media(action: Literal["play_pause", "next", "previous"]) -> str:
        """Controla a mídia: play_pause, next (próxima faixa) ou previous (anterior)."""
        return teclas.media(action, keys)

    @server.tool()
    def pc_datetime() -> str:
        """Diz o dia da semana, a data e a hora atuais."""
        return _datetime_text()

    @server.tool()
    def pc_see_screen(question: str = "Descreva o que está na tela.") -> str:
        """Olha a tela AGORA (só quando o usuário pedir) e responde sobre o que aparece nela."""
        return tela.see_screen(question)

    return server
