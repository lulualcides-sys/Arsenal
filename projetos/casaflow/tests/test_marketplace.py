"""Fluxo do Marketplace (telas dos prints do usuário) contra o celular simulado."""
import sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from casaflow.db import DB
from casaflow.android import KillSwitch
from casaflow.agents import Equipe
from casaflow.operador import Operador, publicar_marketplace, FalhaOperacao
from tests.celular_simulado import MarketplaceSimulado, ADBMarketplace
from tests.test_core import FakeSite, LISTA, ficha, FakeOllama, JPG_A, JPG_B

G1, G2 = "Imóveis Mongaguá e Região", "Casas Litoral Sul"
G_ESP = "Imóveis  Permutas e Vendas"  # nome real com espaço duplo
DADOS = {"tipo": "Casa", "quartos": "2", "banheiros": "1", "preco": "250000", "local": "Itanhaém, SP", "finalidade": "Venda",
         "descricao": "CASA EM MONGAGUÁ\nR$ 250.000,00\nCasa com quintal e churrasqueira.", "m2": "80",
         "iptu": "819", "condominio": None, "vagas": "2"}


class Fluxo(unittest.TestCase):
    def op(self, cenario="normal", fotos=3):
        self.kill = KillSwitch(); self.cel = MarketplaceSimulado(cenario, fotos)
        self.cel.ime = "com.android.adbkeyboard/.AdbIME"  # chamada direta = como dentro de teclado_automacao()
        self.adb = ADBMarketplace(self.kill, self.cel); self.avisos = []
        return Operador(self.adb, None, pausa=(0, 0))

    def pub(self, op, grupos=(G1, G2), dados=DADOS, fotos=3):
        return publicar_marketplace(op, dados, fotos, grupos, log=lambda m, n="info": self.avisos.append(m))

    def test_preenche_formulario_inteiro_e_publica_em_mkt_e_grupos(self):
        r = self.pub(self.op())
        self.assertTrue(r["confirmado"]); self.assertEqual(r["grupos"], [G1, G2])
        a = self.cel.anuncios[0]
        self.assertEqual((a["Tipo de propriedade"], a["Quartos"], a["Banheiros"], a["Preço"]), ("Casa", "2", "1", "250000"))
        self.assertEqual((a["Metros quadrados"], a["Imposto Predial e Territorial Urbano"], a["Vagas de estacionamento"]), ("80", "819", "2"))
        self.assertEqual(a["Endereço da propriedade"], "11740-000 Itanhaém, SP")
        self.assertEqual(a["Imóveis residenciais para venda ou locação"], "Para venda")
        self.assertEqual(a["Descrição da propriedade"], DADOS["descricao"])  # acentos preservados
        self.assertEqual(a["fotos"], 3); self.assertEqual(a["destinos"], ["Marketplace", G1, G2])

    def test_apartamento_vira_opcao_apartamento(self):
        self.pub(self.op(), dados=dict(DADOS, tipo="Apartamento"))
        self.assertEqual(self.cel.anuncios[0]["Tipo de propriedade"], "Apartamento")

    def test_sem_campo_preco_publica_com_preco_na_descricao(self):
        r = self.pub(self.op("sem_preco"))
        self.assertTrue(r["confirmado"]); self.assertTrue(any("preço" in a for a in self.avisos))

    def test_grupo_inexistente_avisa_e_publica_nos_outros(self):
        r = self.pub(self.op(), grupos=(G1, "Grupo Que Não Existe"))
        self.assertEqual(r["grupos"], [G1]); self.assertEqual(r["grupos_faltando"], ["Grupo Que Não Existe"])
        self.assertEqual(self.cel.anuncios[0]["destinos"], ["Marketplace", G1])


    def test_locacao_escolhe_para_alugar(self):
        self.pub(self.op(), dados=dict(DADOS, finalidade="Locação"))
        self.assertEqual(self.cel.anuncios[0]["Imóveis residenciais para venda ou locação"], "Para alugar")

    def test_grupo_ja_marcado_pelo_app_nao_e_desmarcado_e_espaco_duplo(self):
        o = self.op(); self.cel.grupos_tela.append(G_ESP); self.cel.marcados[G_ESP] = False
        self.cel.marcados[G1] = True  # o app lembrou da última vez
        r = self.pub(o, grupos=(G1, "Imóveis Permutas e Vendas"))
        self.assertEqual(self.cel.anuncios[0]["destinos"], ["Marketplace", G1, G_ESP])

    def test_bloqueio_da_meta(self):
        with self.assertRaisesRegex(FalhaOperacao, "Meta"):
            self.pub(self.op("bloqueio"))
        self.assertEqual(self.cel.anuncios, [])


class Pipeline(unittest.TestCase):
    def test_portal_ate_marketplace_com_grupos_sem_repetir(self):
        tmp = tempfile.mkdtemp(); site = FakeSite(); base = site.start()
        site.pages.update({"/": LISTA, "/imovel/casa-1": ficha("A1", "R$ 450.000,00"),
                           "/imovel/casa-2": ficha("A2", "R$ 300.000,00", foto=False),
                           "/fotos/a.jpg": JPG_A, "/fotos/b.jpg": JPG_B})
        kill = KillSwitch(); cel = MarketplaceSimulado()
        db = DB(Path(tmp) / "t.db")
        cfg = {"portal": base, "dados": tmp, "pausa_humana_s": [0, 0], "nota_minima": 0, "min_fotos": 1,
               "limites": {"max_por_dia": 10, "intervalo_min_s": 0}}
        eq = Equipe(db, cfg, kill, ADBMarketplace(kill, cel), FakeOllama({"publicado": False}))
        db.x("INSERT INTO destinos(nome,tipo) VALUES('Marketplace','marketplace')")
        db.x("INSERT INTO destinos(nome,tipo) VALUES(?, 'grupo')", (G1,))
        eq.ciclo()
        self.assertEqual(len(cel.anuncios), 1)  # 1 anúncio, compartilhado no grupo (não 2 posts separados)
        a = cel.anuncios[0]
        self.assertEqual(a["destinos"], ["Marketplace", G1]); self.assertEqual(a["fotos"], 2)
        self.assertEqual((a["Quartos"], a["Banheiros"], a["Vagas de estacionamento"], a["Metros quadrados"]), ("3", "2", "2", "120"))
        self.assertIn("R$ 450.000,00", a["Descrição da propriedade"])
        self.assertEqual(db.contadores()["publicacoes_confirmadas"], 1)
        eq.ciclo(); self.assertEqual(len(cel.anuncios), 1)

    def _equipe(self, cel, kill):
        tmp = tempfile.mkdtemp(); site = FakeSite(); base = site.start()
        site.pages.update({"/": LISTA, "/imovel/casa-1": ficha("A1", "R$ 450.000,00"),
                           "/imovel/casa-2": ficha("A2", "R$ 300.000,00", foto=False),
                           "/fotos/a.jpg": JPG_A, "/fotos/b.jpg": JPG_B})
        db = DB(Path(tmp) / "t.db")
        cfg = {"portal": base, "dados": tmp, "pausa_humana_s": [0, 0], "nota_minima": 0, "min_fotos": 1,
               "limites": {"max_por_dia": 10, "intervalo_min_s": 0}}
        eq = Equipe(db, cfg, kill, ADBMarketplace(kill, cel), FakeOllama({}))
        db.x("INSERT INTO destinos(nome,tipo) VALUES('Marketplace','marketplace')")
        return eq, db

    def test_teclado_do_usuario_e_devolvido(self):
        kill = KillSwitch(); cel = MarketplaceSimulado(); orig = cel.ime
        eq, db = self._equipe(cel, kill); eq.ciclo()
        self.assertEqual(len(cel.anuncios), 1)
        self.assertIn("Linda casa", cel.anuncios[0]["Descrição da propriedade"])  # digitou com ADBKeyboard
        self.assertEqual(cel.ime, orig); self.assertEqual(cel.trocas_ime, ["com.android.adbkeyboard/.AdbIME", orig])

    def test_teclado_devolvido_mesmo_com_interrupcao(self):
        kill = KillSwitch(); cel = MarketplaceSimulado(); orig = cel.ime
        eq, db = self._equipe(cel, kill)
        t = cel.tap
        def tap(x, y):
            t(x, y)
            if cel.tela == "form": kill.interromper()
        cel.tap = tap
        try:
            eq.ciclo()
        except Exception:
            pass
        self.assertEqual(cel.anuncios, []); self.assertEqual(cel.ime, orig)

    def test_ja_publicado_manualmente_nao_sai(self):
        tmp = tempfile.mkdtemp(); site = FakeSite(); base = site.start()
        site.pages.update({"/": LISTA, "/imovel/casa-1": ficha("A1", "R$ 450.000,00"),
                           "/imovel/casa-2": ficha("A2", "R$ 300.000,00", foto=False),
                           "/fotos/a.jpg": JPG_A, "/fotos/b.jpg": JPG_B})
        kill = KillSwitch(); cel = MarketplaceSimulado(); db = DB(Path(tmp) / "t.db")
        cfg = {"portal": base, "dados": tmp, "pausa_humana_s": [0, 0], "nota_minima": 0, "min_fotos": 1,
               "limites": {"max_por_dia": 10, "intervalo_min_s": 0}, "ja_publicados": ["A1"]}
        eq = Equipe(db, cfg, kill, ADBMarketplace(kill, cel), FakeOllama({}))
        db.x("INSERT INTO destinos(nome,tipo) VALUES('Marketplace','marketplace')")
        eq.ciclo()
        self.assertEqual(cel.anuncios, [])
        self.assertEqual(db.q("SELECT status FROM imoveis WHERE codigo='A1'")[0]["status"], "publicado")


if __name__ == "__main__":
    unittest.main()
