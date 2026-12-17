"""Clima de hoje e amanhã via Open-Meteo (grátis, sem chave)."""

from __future__ import annotations

from typing import Callable

import httpx

from jarvis_pc import config
from jarvis_pc.texto import normalize

_URL = "https://api.open-meteo.com/v1/forecast"

_WMO = {
    0: "céu limpo",
    1: "céu quase limpo",
    2: "parcialmente nublado",
    3: "nublado",
    45: "neblina",
    48: "neblina",
    51: "garoa fraca",
    53: "garoa",
    55: "garoa forte",
    61: "chuva fraca",
    63: "chuva",
    65: "chuva forte",
    80: "pancadas de chuva fracas",
    81: "pancadas de chuva",
    82: "pancadas de chuva fortes",
    95: "tempestade",
    96: "tempestade com granizo",
    99: "tempestade com granizo forte",
}


def _http_get(url: str, params: dict) -> dict:
    response = httpx.get(url, params=params, timeout=10)
    response.raise_for_status()
    return response.json()


def fetch_forecast(get: Callable[[str, dict], dict] = _http_get) -> dict:
    city = config.CITY
    params = {
        "latitude": city["latitude"],
        "longitude": city["longitude"],
        "timezone": city["timezone"],
        "current": "temperature_2m,weather_code",
        "daily": "temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code",
        "forecast_days": 2,
    }
    return get(_URL, params)


def _sky(code: int) -> str:
    return _WMO.get(code, "tempo não identificado")


def describe_weather(
    day: str = "hoje",
    get: Callable[[str, dict], dict] = _http_get,
) -> str:
    city = config.CITY["name"]
    try:
        data = fetch_forecast(get)
        tomorrow = normalize(day) in ("amanha", "tomorrow")
        index = 1 if tomorrow else 0
        daily = data["daily"]
        high = round(daily["temperature_2m_max"][index])
        low = round(daily["temperature_2m_min"][index])
        rain = round(daily["precipitation_probability_max"][index])
        if tomorrow:
            sky = _sky(daily["weather_code"][1])
            return (
                f"Amanhã em {city}: {sky}, máxima de {high}°C, mínima de {low}°C, "
                f"chance de chuva de {rain}%."
            )
        now = data["current"]
        return (
            f"Agora em {city}: {round(now['temperature_2m'])}°C, {_sky(now['weather_code'])}. "
            f"Hoje a máxima é {high}°C, a mínima {low}°C, chance de chuva de {rain}%."
        )
    except (OSError, httpx.HTTPError, ValueError, KeyError, IndexError, TypeError) as exc:
        return f"Não consegui consultar o clima agora ({type(exc).__name__}). Tente de novo em instantes."
