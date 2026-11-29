"""Servidor local: API JSON + escritório 3D. Uso: python -m casaflow.server"""
import json, os, time, threading
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from .db import DB
from .android import KillSwitch, ADB, Ollama, Interrompido
from .agents import Equipe

RAIZ = Path(__file__).resolve().parent.parent
CFG = {"portal": "https://realizacoesimoveismongagua.com.br/", "paginas_listagem": ["https://realizacoesimoveismongagua.com.br/p-imoveis-todos-ordenacao-7.html?page={n}"], "max_paginas": 100, "pausa_portal_s": 1.0,
       "dados": str(RAIZ / "dados"), "intervalo_s": 900, "ollama_url": "http://127.0.0.1:11434",
       "modelo": "qwen2.5vl:7b", "porta": 8765,
       "publicacao_automatica": True, "nota_minima": 75, "publicar_com_divergencia": False, "ja_publicados": [], "min_fotos": 3, "curadoria_visual": True, "verificacao_visual": True, "max_fotos": 10,
       "limites": {"max_por_dia": 10, "intervalo_min_s": 600}, "pausa_humana_s": [0.8, 2.0]}
if (RAIZ / "config.json").exists():
    CFG.update(json.loads((RAIZ / "config.json").read_text(encoding="utf-8")))


def montar(cfg=CFG):
    db = DB(Path(cfg["dados"]) / "casaflow.db")
    kill = KillSwitch()
    eq = Equipe(db, cfg, kill, ADB(kill), Ollama(cfg["ollama_url"], cfg["modelo"]))
    if cfg.get("usar_marketplace", True):  # anúncio no Marketplace; grupos são marcados na tela final
        db.x("INSERT OR IGNORE INTO destinos(nome,tipo) VALUES('Marketplace','marketplace')")
    return eq


class _Status:
    """Cache de status de ADB/Ollama para não chamar subprocessos a cada poll da UI."""
    def __init__(self, eq): self.eq, self.v, self.t = eq, {}, 0
    def get(self):
        if time.time() - self.t > 3:
            self.v = {"android": self.eq.adb.status(), "ollama": self.eq.ollama.status()}
            self.t = time.time()
        return self.v


def handler_para(eq):
    st = _Status(eq)

    class H(BaseHTTPRequestHandler):
        def log_message(self, *a): pass

        def _json(self, obj, code=200):
            b = json.dumps(obj, ensure_ascii=False, default=str).encode()
            self.send_response(code); self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)

        def do_GET(self):
            p = self.path.split("?")[0]
            if p in ("/", "/index.html"):
                b = (RAIZ / "web" / "index.html").read_bytes()
                self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.end_headers(); self.wfile.write(b)
            elif p.startswith("/vendor/") and p.endswith(".js") and ".." not in p:
                f = RAIZ / "web" / p.lstrip("/")
                if not f.is_file():
                    return self._json({"erro": "não encontrado"}, 404)
                b = f.read_bytes()
                self.send_response(200); self.send_header("Content-Type", "text/javascript"); self.end_headers(); self.wfile.write(b)
            elif p == "/api/estado":
                self._json({"rodando": eq.rodando, "pausado": eq.kill.pausado, "interrompido": eq.kill.parado,
                            "agentes": [a.snapshot() for a in eq.ag.values()], "contadores": eq.db.contadores(eq.cfg.get("nota_minima", 75)),
                            **st.get()})
            elif p == "/api/historico":
                self._json(eq.db.q("SELECT * FROM historico ORDER BY id DESC LIMIT 200"))
            elif p.startswith("/api/agente/"):
                k = p.rsplit("/", 1)[1]
                self._json({"tarefas": eq.db.q("SELECT * FROM tarefas WHERE agente=? ORDER BY id DESC LIMIT 50", (k,)),
                            "historico": eq.db.q("SELECT * FROM historico WHERE agente=? ORDER BY id DESC LIMIT 50", (k,))})
            elif p == "/api/imoveis":
                self._json(eq.db.q("SELECT id,codigo,titulo,preco,bairro,status,motivo_reprovacao,url FROM imoveis ORDER BY id DESC"))
            elif p == "/api/destinos":
                self._json(eq.db.q("SELECT * FROM destinos"))
            elif p == "/api/oportunidades":
                self._json(eq.db.q("SELECT id,codigo,titulo,tipo,cidade,bairro,preco,nota,nota_motivos,alerta,divergencia,status,url "
                                   "FROM imoveis WHERE nota IS NOT NULL ORDER BY nota DESC LIMIT 50"))
            elif p == "/api/tela.png":
                # espelho da tela; não passa pelo kill switch pois é só leitura e não age no celular
                try:
                    png = eq.adb._cmd("exec-out", "screencap", "-p", binary=True)
                    self.send_response(200); self.send_header("Content-Type", "image/png"); self.send_header("Cache-Control", "no-store")
                    self.end_headers(); self.wfile.write(png)
                except Exception as e:
                    self._json({"erro": str(e)}, 503)
            else:
                self._json({"erro": "não encontrado"}, 404)

        def do_POST(self):
            n = int(self.headers.get("Content-Length") or 0)
            body = json.loads(self.rfile.read(n) or b"{}")
            p = self.path
            try:
                if p == "/api/iniciar":
                    self._json({"ok": eq.iniciar()})
                elif p == "/api/pausar":
                    eq.kill.pausar(); eq.db.log("guardiao", "Pausado"); self._json({"ok": True})
                elif p == "/api/continuar":
                    eq.kill.continuar(); eq.db.log("guardiao", "Retomado"); self._json({"ok": True})
                elif p == "/api/interromper":
                    eq.interromper(); self._json({"ok": True})
                elif p == "/api/destinos":
                    self._json({"id": eq.db.x("INSERT INTO destinos(nome,tipo) VALUES(?,?)", (body["nome"], body.get("tipo", "grupo")))})
                elif p == "/api/publicar":
                    eq.kill.check()
                    self._json({"resultado": eq.publicar(int(body["imovel_id"]), int(body["destino_id"]))})
                elif p == "/api/destinos/ativo":
                    eq.db.x("UPDATE destinos SET ativo=? WHERE id=?", (1 if body.get("ativo") else 0, int(body["id"])))
                    self._json({"ok": True})
                elif p == "/api/ollama/preparar":
                    threading.Thread(target=lambda: eq.ollama.garantir_modelo(lambda m: eq.db.log("guardiao", m)), daemon=True).start()
                    self._json({"ok": True})
                else:
                    self._json({"erro": "não encontrado"}, 404)
            except Interrompido as e:
                self._json({"erro": str(e)}, 409)
            except (ValueError, KeyError) as e:
                self._json({"erro": str(e)}, 400)
    return H


def main():
    eq = montar()
    srv = ThreadingHTTPServer(("127.0.0.1", CFG["porta"]), handler_para(eq))
    print(f"CasaFlow em http://127.0.0.1:{CFG['porta']}")
    srv.serve_forever()


if __name__ == "__main__":
    main()
