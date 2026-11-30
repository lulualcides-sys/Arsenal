"""Fase 3/4: operador + publicador contra o celular simulado (comandos adb reais emulados)."""
import sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from casaflow.db import DB
from casaflow.android import KillSwitch, Interrompido
from casaflow.agents import Equipe
from casaflow.operador import Operador, publicar_em_grupo, FalhaOperacao, ler_arvore
from tests.celular_simulado import CelularSimulado, ADBSimulado
from tests.test_core import FakeSite, LISTA, ficha, FakeOllama, JPG_A, JPG_B

GRUPO = "Imóveis Mongaguá e Região"
TEXTO = "Casa A1 Mongaguá\nR$ 450.000,00\nLinda casa perto da praia."


class Operacao(unittest.TestCase):
    def op(self, cenario="normal", fotos=3, ollama=None):
        self.kill = KillSwitch(); self.cel = CelularSimulado(cenario, fotos)
        self.cel.ime = "com.android.adbkeyboard/.AdbIME"  # chamada direta = como dentro de teclado_automacao()
        self.adb = ADBSimulado(self.kill, self.cel)
        return Operador(self.adb, ollama, pausa=(0, 0))

    def test_le_tamanho_real_da_tela(self):
        self.assertEqual(self.op().tela, (1080, 2400))

    def test_arvore_ui(self):
        o = self.op(); self.adb.abrir_app("x")
        nos = ler_arvore(self.adb.dump_ui())
        self.assertEqual(nos[0].desc, "Pesquisar"); self.assertEqual(nos[0].centro, (100, 140))

    def test_publica_com_acentos_e_fotos_e_confirma(self):
        r = publicar_em_grupo(self.op(), GRUPO, TEXTO, 3)
        self.assertTrue(r["confirmado"])
        self.assertEqual(self.cel.publicados, [(GRUPO, TEXTO, 3)])  # texto original intacto, com acentos

    def test_grupo_abaixo_da_dobra_exige_rolagem(self):
        r = publicar_em_grupo(self.op("grupo_abaixo"), GRUPO, TEXTO, 0)
        self.assertTrue(r["confirmado"]); self.assertGreater(self.cel.rolagem, 0)

    def test_publicar_que_nao_sobe_nao_vira_sucesso(self):
        with self.assertRaises(FalhaOperacao):
            publicar_em_grupo(self.op("falha_publicar"), GRUPO, TEXTO, 0)
        self.assertEqual(self.cel.publicados, [])

    def test_verificacao_de_seguranca_para_sem_contornar(self):
        with self.assertRaisesRegex(FalhaOperacao, "Meta"):
            publicar_em_grupo(self.op("bloqueio"), GRUPO, TEXTO, 0)
        self.assertFalse(any(c[:3] == ("shell", "input", "text") for c in self.cel.cmds))

    def test_galeria_com_menos_fotos_que_o_esperado_falha(self):
        with self.assertRaisesRegex(FalhaOperacao, "galeria"):
            publicar_em_grupo(self.op(fotos=1), GRUPO, TEXTO, 3)

    def test_fallback_visual_quando_arvore_nao_tem_o_botao(self):
        o = self.op(ollama=FakeOllama({"achou": True, "x": 100 / 1080, "y": 140 / 2400}))
        self.adb.abrir_app("x")
        o.tocar(r"lupa-inexistente", "lupa", timeout=0, rolar=False)
        self.assertEqual(self.cel.tela, "busca")

    def test_interrupcao_no_meio_da_operacao(self):
        o = self.op(); orig = self.cel.tap
        def tap_e_para(x, y):
            orig(x, y)
            if self.cel.tela == "grupo": self.kill.interromper()
        self.cel.tap = tap_e_para
        with self.assertRaises(Interrompido):
            publicar_em_grupo(o, GRUPO, TEXTO, 0)
        self.assertEqual(self.cel.tela, "grupo"); self.assertEqual(self.cel.publicados, [])


class PipelineCompleto(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp(); site = FakeSite(); base = site.start()
        site.pages.update({"/": LISTA, "/imovel/casa-1": ficha("A1", "R$ 450.000,00"),
                           "/imovel/casa-2": ficha("A2", "R$ 300.000,00", foto=False),
                           "/fotos/a.jpg": JPG_A, "/fotos/b.jpg": JPG_B})
        self.kill = KillSwitch(); self.cel = CelularSimulado()
        self.db = DB(Path(self.tmp) / "t.db")
        self.cfg = {"portal": base, "dados": self.tmp, "pausa_humana_s": [0, 0],
                    "limites": {"max_por_dia": 10, "intervalo_min_s": 0}, "nota_minima": 0, "min_fotos": 1}
        self.eq = Equipe(self.db, self.cfg, self.kill, ADBSimulado(self.kill, self.cel), FakeOllama({"publicado": False}))
        self.g1 = self.db.x("INSERT INTO destinos(nome,tipo) VALUES(?, 'grupo')", (GRUPO,))
        self.g2 = self.db.x("INSERT INTO destinos(nome,tipo) VALUES('Casas Litoral Sul', 'grupo')")

    def test_portal_ate_grupos_sem_duplicar(self):
        self.eq.ciclo()
        self.assertEqual(len(self.cel.publicados), 2)  # 1 imóvel aprovado × 2 grupos; o reprovado não sai
        self.assertEqual({p[0] for p in self.cel.publicados}, {GRUPO, "Casas Litoral Sul"})
        self.assertTrue(all(p[2] == 2 for p in self.cel.publicados))  # 2 fotos
        self.assertIn("R$ 450.000,00", self.cel.publicados[0][1])
        c = self.db.contadores(); self.assertEqual((c["publicacoes_confirmadas"], c["destinos_processados"]), (2, 2))
        self.assertTrue(all(Path(p["evidencia"]).exists() for p in self.db.q("SELECT * FROM publicacoes")))
        self.eq.ciclo(); self.assertEqual(len(self.cel.publicados), 2)  # segundo ciclo não republica

    def test_limite_diario_respeitado(self):
        self.cfg["limites"]["max_por_dia"] = 1
        self.eq.ciclo(); self.assertEqual(len(self.cel.publicados), 1)

    def test_bloqueio_da_meta_pausa_a_equipe(self):
        self.cel.cenario = "bloqueio"; self.eq.ciclo()
        self.assertTrue(self.kill.pausado)
        self.assertEqual(self.db.q("SELECT status FROM publicacoes")[0]["status"], "bloqueado")
        self.assertEqual(self.db.contadores()["publicacoes_confirmadas"], 0)


if __name__ == "__main__":
    unittest.main()
