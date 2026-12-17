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

    ask = real.make_ask(agent="native_react", jarvis_cmd="jarvis", runner=fake_run)
    assert ask("próxima aba") == "ok"
    assert seen["cmd"] == ["jarvis", "ask", "--agent", "native_react", "próxima aba"]
