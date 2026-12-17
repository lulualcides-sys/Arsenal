from jarvis_pc.clima import describe_weather

PAYLOAD = {
    "current": {"temperature_2m": 28.4, "weather_code": 1},
    "daily": {
        "temperature_2m_max": [30.1, 26.0],
        "temperature_2m_min": [22.0, 19.4],
        "precipitation_probability_max": [10, 80],
        "weather_code": [1, 63],
    },
}


def fake_get(url, params):
    return PAYLOAD


def test_hoje_inclui_temperatura_atual():
    text = describe_weather("hoje", get=fake_get)
    assert "28" in text
    assert "Mongaguá" in text


def test_amanha_usa_indice_1():
    text = describe_weather("amanha", get=fake_get)
    assert "26" in text and "19" in text
    assert "80" in text


def test_falha_de_rede_devolve_mensagem():
    def broken(url, params):
        raise OSError("sem rede")

    text = describe_weather("hoje", get=broken)
    assert text.startswith("Não consegui consultar o clima")


def test_codigo_do_tempo_desconhecido():
    payload = {
        "current": {"temperature_2m": 20.0, "weather_code": 999},
        "daily": PAYLOAD["daily"],
    }
    text = describe_weather("hoje", get=lambda u, p: payload)
    assert "tempo não identificado" in text


import pytest


@pytest.mark.parametrize("day", ["amanhã", "Amanhã", "amanha", "tomorrow"])
def test_amanha_com_acento_ou_em_ingles(day):
    text = describe_weather(day, get=fake_get)
    assert text.startswith("Amanhã")
