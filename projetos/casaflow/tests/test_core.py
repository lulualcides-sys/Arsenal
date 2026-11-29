import sys, threading, http.server, functools, tempfile, unittest, json
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from casaflow.db import DB
from casaflow import scraper
from casaflow.android import KillSwitch, Interrompido, ADB
from casaflow.agents import Equipe

LISTA = b'<a href="/imovel/casa-1">c1</a><a href="/imovel/casa-2">c2</a><a href="/contato">x</a><a href="https://outro.com/imovel/z">y</a>'
def ficha(cod, preco, foto=True):
    img = '<img src="/fotos/a.jpg"><img src="/fotos/b.jpg"><img src="/logo.png">' if foto else ''
    return f'''<html><head><meta property="og:title" content="Casa {cod} Mongagu&aacute;"><meta name="description" content="Linda casa perto da praia."></head><body>
    <h1>Casa {cod}</h1><p>Linda casa perto da praia.</p><span>{preco}</span><p>Código: {cod}</p>
    <li>3 Dormitórios</li><li>1 Suíte</li><li>2 Banheiros</li><li>2 Vagas</li><li>Área construída: 120 m²</li><li>Área total: 250 m²</li>{img}</body></html>'''.encode()

class FakeSite:
    def __init__(s): s.pages = {}
    def start(s):
        pages = s.pages
        class H(http.server.BaseHTTPRequestHandler):
            def log_message(self,*a): pass
            def do_GET(self):
                b = pages.get(self.path)
                if b is None: self.send_response(404); self.end_headers(); return
                self.send_response(200); self.end_headers(); self.wfile.write(b)
        s.srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
        threading.Thread(target=s.srv.serve_forever, daemon=True).start()
        return f"http://127.0.0.1:{s.srv.server_port}/"

class FakeADB(ADB):
    def __init__(s, kill): super().__init__(kill); s.cmds = []
    def _cmd(s, *a, **k): s.cmds.append(a); return b"PNG" if k.get("binary") else ""

class FakeOllama:
    def __init__(s, resp): s.resp = resp
    def ver(s, png, q): return s.resp
    def status(s): return {"online": False}

class T(unittest.TestCase):
    def setUp(s):
        s.tmp = tempfile.mkdtemp(); s.site = FakeSite()
        s.base = s.site.start()
        s.site.pages.update({"/": LISTA, "/imovel/casa-1": ficha("A1", "R$ 450.000,00"),
                             "/imovel/casa-2": ficha("A2", "R$ 300.000,00", foto=False),
                             "/fotos/a.jpg": b"\xff\xd8img-a", "/fotos/b.jpg": b"\xff\xd8img-a"})  # b duplicada de a
        s.kill = KillSwitch(); s.db = DB(Path(s.tmp)/"t.db")
        s.eq = Equipe(s.db, {"portal": s.base, "dados": s.tmp}, s.kill, FakeADB(s.kill), FakeOllama({"publicado": True}))

    def test_extracao_preserva_original(s):
        d, _ = scraper.extrair_imovel("u", ficha("A1", "R$ 450.000,00"))
        s.assertEqual(d["preco"], "R$ 450.000,00"); s.assertEqual(d["codigo"], "A1")
        s.assertEqual((d["dormitorios"], d["suites"], d["banheiros"], d["vagas"]), ("3","1","2","2"))
        s.assertEqual((d["area_construida"], d["area_total"]), ("120","250"))
        s.assertEqual(d["tipo"], "casa"); s.assertEqual(len(d["fotos"]), 2)
        s.assertIsNone(d["bairro"])  # não inventa

    def test_pipeline_completo_e_reprovacao(s):
        s.eq.ciclo()
        st = {r["url"].rsplit("/",1)[1]: r for r in s.db.q("SELECT * FROM imoveis")}
        s.assertEqual(len(st), 2)  # link externo ignorado
        s.assertEqual(st["casa-1"]["status"], "conferido")
        s.assertEqual(st["casa-2"]["status"], "reprovado"); s.assertIn("fotos", st["casa-2"]["motivo_reprovacao"])
        s.assertEqual(s.db.contadores()["fotos"], 1)  # duplicata por hash eliminada
        s.eq.ciclo(); s.assertEqual(s.db.contadores()["imoveis"], 2)  # sem duplicar na 2ª varredura

    def test_divergencia_de_preco_reprova(s):
        s.eq._trabalhar("radar","r",lambda: s.eq._radar(s.base))
        iid = s.db.q("SELECT id FROM imoveis WHERE url LIKE '%casa-1'")[0]["id"]
        s.eq._captar(iid); s.eq._fotos(iid)
        s.site.pages["/imovel/casa-1"] = ficha("A1", "R$ 999.000,00")
        s.eq._conferir(iid)
        s.assertEqual(s.db.q("SELECT status FROM imoveis WHERE id=?", (iid,))[0]["status"], "reprovado")

    def test_publicacao_exige_evidencia_e_bloqueia_duplicada(s):
        s.eq.ciclo(); iid = s.db.q("SELECT id FROM imoveis WHERE status='conferido'")[0]["id"]
        did = s.db.x("INSERT INTO destinos(nome,tipo) VALUES('Grupo X','grupo')")
        r = s.eq.preparar_publicacao(iid, did)
        s.assertIn("R$ 450.000,00", r["texto_original"])
        s.assertEqual(s.db.q("SELECT status FROM publicacoes")[0]["status"], "aguardando_humano")
        s.eq.verificar_publicacao(iid, did)
        p = s.db.q("SELECT * FROM publicacoes")[0]; s.assertEqual(p["status"], "confirmado"); s.assertTrue(Path(p["evidencia"]).exists())
        with s.assertRaises(ValueError): s.eq.preparar_publicacao(iid, did)

    def test_visao_negativa_nao_registra_sucesso(s):
        s.eq.ollama = FakeOllama({"publicado": False, "motivo": "formulário aberto"})
        s.eq.ciclo(); iid = s.db.q("SELECT id FROM imoveis WHERE status='conferido'")[0]["id"]
        did = s.db.x("INSERT INTO destinos(nome,tipo) VALUES('G','grupo')")
        s.eq.preparar_publicacao(iid, did); s.eq.verificar_publicacao(iid, did)
        s.assertEqual(s.db.contadores()["publicacoes_confirmadas"], 0)

    def test_guardiao_rebaixa_sucesso_sem_evidencia(s):
        s.eq.ciclo(); iid = s.db.q("SELECT id FROM imoveis")[0]["id"]
        did = s.db.x("INSERT INTO destinos(nome,tipo) VALUES('G','grupo')")
        s.db.x("INSERT INTO publicacoes(imovel_id,destino_id,status) VALUES(?,?,'confirmado')", (iid, did))
        s.eq._auditar(); s.assertEqual(s.db.q("SELECT status FROM publicacoes")[0]["status"], "falhou")

    def test_kill_switch_bloqueia_acoes_no_celular(s):
        n = len(s.eq.adb.cmds); s.eq.interromper()
        for f in (lambda: s.eq.adb.tap(1,1), lambda: s.eq.adb.texto("oi"), lambda: s.eq.adb.screenshot()):
            with s.assertRaises(Interrompido): f()
        s.assertEqual(len(s.eq.adb.cmds), n)

if __name__ == "__main__": unittest.main()
