from jarvis_pc import config


def test_defaults():
    assert config.CITY["name"] == "Mongaguá"
    assert config.CITY["timezone"] == "America/Sao_Paulo"
    assert config.ASSISTANT_NAME == "Jeff"
    assert all(url.startswith("https://") for url in config.ALLOWED_SITES.values())
    assert "banco" in config.SCREEN_BLOCKLIST
