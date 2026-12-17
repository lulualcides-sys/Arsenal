from jeff_voz.comando import handle_utterance, strip_name
from jeff_voz.loop import run


def test_remove_nome_e_virgula():
    assert strip_name("Jeff, o que você acha desse vídeo?") == "o que você acha desse vídeo?"


def test_remove_variante_sem_diferenciar_maiusculas():
    assert strip_name("jef quantos graus hoje") == "quantos graus hoje"
    assert strip_name("GEFF: abre o youtube") == "abre o youtube"


def test_texto_sem_nome_fica_igual():
    assert strip_name("quantos graus hoje") == "quantos graus hoje"


def test_nome_no_meio_nao_e_removido():
    assert strip_name("eu disse ao Jeff para abrir") == "eu disse ao Jeff para abrir"


def test_silencio_nao_chama_o_agente():
    calls = []
    assert handle_utterance("", ask=calls.append, speak=None) is None
    assert handle_utterance("  Jeff.  ", ask=calls.append, speak=None) is None
    assert calls == []


def test_texto_valido_chama_agente_sem_o_nome_e_fala():
    asked, spoken = [], []

    def ask(text):
        asked.append(text)
        return "Está nublado."

    reply = handle_utterance("Jeff, como está o tempo?", ask=ask, speak=spoken.append)
    assert asked == ["como está o tempo?"]
    assert spoken == ["Está nublado."]
    assert reply == "Está nublado."


def test_laco_processa_ate_o_record_devolver_none():
    audios = iter(["a1", "a2", None])
    texts = {"a1": "", "a2": "Jeff, próxima aba"}
    asked = []
    run(
        record=lambda: next(audios),
        transcribe=lambda audio: texts[audio],
        ask=lambda text: asked.append(text) or "feito",
        speak=None,
    )
    assert asked == ["próxima aba"]


def test_implementacoes_reais_importam_sem_libs_de_audio():
    import jeff_voz.real as real

    assert callable(real.make_record) and callable(real.make_transcribe) and callable(real.make_ask)


def test_ask_real_monta_comando_do_jarvis():
    import jeff_voz.real as real

    seen = {}

    def fake_run(cmd, **kwargs):
        seen["cmd"] = cmd

        class Done:
            stdout = "ok\n"
            returncode = 0

        return Done()

    ask = real.make_ask(agent="native_react", jarvis_cmd="jarvis", runner=fake_run, log=lambda line: None)
    assert ask("próxima aba") == "ok"
    assert seen["cmd"] == ["jarvis", "ask", "--json", "--agent", "native_react", "próxima aba"]


BANNER = "  ___ ascii banner ___\n  Personal AI, On Personal Devices\n"


def _fake_runner(stdout):
    def runner(cmd, **kwargs):
        runner.cmd = cmd

        class Done:
            returncode = 0

        Done.stdout = stdout
        return Done()

    return runner


def test_ask_usa_json_e_extrai_texto_e_ferramentas_ignorando_banner():
    import jeff_voz.real as real

    payload = (
        '{"content": "Passei para a próxima aba.", "turns": 2, '
        '"tool_results": [{"tool_name": "pc_next_tab", "content": "ok", "success": true}]}'
    )
    runner = _fake_runner(BANNER + payload + "\n")
    logged = []
    ask = real.make_ask(agent="native_react", jarvis_cmd="jarvis", runner=runner, log=logged.append)
    assert ask("próxima aba") == "Passei para a próxima aba."
    assert "--json" in runner.cmd
    assert any("pc_next_tab" in line for line in logged)


def test_ask_sem_ferramenta_avisa_que_nenhuma_foi_usada():
    import jeff_voz.real as real

    runner = _fake_runner('{"content": "Pronto!", "turns": 1, "tool_results": []}')
    logged = []
    ask = real.make_ask(agent="native_react", jarvis_cmd="jarvis", runner=runner, log=logged.append)
    assert ask("oi") == "Pronto!"
    assert any("nenhuma ferramenta" in line for line in logged)


def test_ask_com_saida_que_nao_e_json_devolve_o_texto_cru():
    import jeff_voz.real as real

    runner = _fake_runner(BANNER + "erro estranho")
    ask = real.make_ask(agent="native_react", jarvis_cmd="jarvis", runner=runner, log=lambda line: None)
    assert "erro estranho" in ask("oi")


def test_laco_mostra_o_que_ouviu(capsys):
    audios = iter(["a1", None])
    run(
        record=lambda: next(audios),
        transcribe=lambda audio: "Jeff, próxima aba",
        ask=lambda text: "feito",
        speak=None,
    )
    out = capsys.readouterr().out
    assert "Ouvi: Jeff, próxima aba" in out


def test_laco_cronometra_transcricao_e_agente(capsys):
    audios = iter(["a1", None])
    ticks = iter([0.0, 2.5, 3.0, 13.0])
    run(
        record=lambda: next(audios),
        transcribe=lambda audio: "próxima aba",
        ask=lambda text: "feito",
        speak=None,
        clock=lambda: next(ticks),
    )
    out = capsys.readouterr().out
    assert "transcrição: 2.5 s" in out
    assert "agente: 10.0 s" in out
