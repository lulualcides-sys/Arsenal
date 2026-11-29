"""Equipe de agentes e orquestrador. Cada agente tem estado, fila, histórico e erros reais."""
import threading, time, hashlib, json, collections
from pathlib import Path
from . import scraper
from .android import Interrompido

AGENTES = {
    "radar":      {"nome": "Radar",      "papel": "Varre o portal e detecta imóveis novos/atualizados", "cor": "#38bdf8", "andar": 2},
    "captador":   {"nome": "Captador",   "papel": "Extrai texto, preço, local e características originais", "cor": "#a78bfa", "andar": 2},
    "fotografo":  {"nome": "Fotógrafo",  "papel": "Baixa fotos originais e elimina duplicadas", "cor": "#f472b6", "andar": 1},
    "conferente": {"nome": "Conferente", "papel": "Reconfere dados com o portal e barra anúncios incompletos", "cor": "#facc15", "andar": 1},
    "publicador": {"nome": "Publicador", "papel": "Prepara a publicação no Android e verifica o resultado", "cor": "#4ade80", "andar": 0},
    "guardiao":   {"nome": "Guardião",   "papel": "Duplicidade, histórico, falhas e recuperação", "cor": "#fb923c", "andar": 0},
}
OBRIGATORIOS = ["titulo", "preco", "descricao"]


class Agente:
    def __init__(self, chave, eq):
        self.chave, self.eq = chave, eq
        self.info = AGENTES[chave]
        self.estado, self.tarefa_atual, self.acao = "ocioso", None, None
        self.fila = collections.deque()
        self.erros = 0

    def snapshot(self):
        return {"id": self.chave, **self.info, "estado": self.estado, "tarefa": self.tarefa_atual,
                "acao": self.acao, "fila": len(self.fila), "erros": self.erros}

    def log(self, msg, nivel="info", imovel_id=None):
        self.eq.db.log(self.chave, msg, nivel, imovel_id)


class Equipe:
    def __init__(self, db, cfg, kill, adb, ollama):
        self.db, self.cfg, self.kill, self.adb, self.ollama = db, cfg, kill, adb, ollama
        self.ag = {k: Agente(k, self) for k in AGENTES}
        self.fotos_dir = Path(cfg["dados"]) / "fotos"
        self.thread = None
        self.rodando = False
        adb.on_acao = lambda a: setattr(self.ag["publicador"], "acao", a)

    # ---------- controle ----------
    def iniciar(self):
        if self.rodando:
            return False
        self.kill.resetar()
        self.rodando = True
        self.thread = threading.Thread(target=self._loop, daemon=True)
        self.thread.start()
        self.db.log("guardiao", "Execução iniciada")
        return True

    def interromper(self):
        self.kill.interromper()
        self.rodando = False
        for a in self.ag.values():
            a.estado, a.acao = "interrompido", None
        self.db.log("guardiao", "INTERRUPÇÃO IMEDIATA acionada pelo usuário", "aviso")

    def _loop(self):
        try:
            while self.rodando:
                self.ciclo()
                for _ in range(int(self.cfg.get("intervalo_s", 900))):
                    self.kill.check(); time.sleep(1)
        except Interrompido:
            pass
        finally:
            self.rodando = False

    def _trabalhar(self, chave, descricao, fn, imovel_id=None):
        a = self.ag[chave]
        self.kill.check()
        a.estado, a.tarefa_atual = "trabalhando", descricao
        tid = self.db.x("INSERT INTO tarefas(agente,tipo,imovel_id,status,criado_em,iniciado_em) VALUES(?,?,?,?,?,?)",
                        (chave, descricao, imovel_id, "executando", time.time(), time.time()))
        try:
            r = fn()
            self.db.x("UPDATE tarefas SET status='ok', finalizado_em=? WHERE id=?", (time.time(), tid))
            return r
        except Interrompido:
            self.db.x("UPDATE tarefas SET status='erro', detalhe='interrompido', finalizado_em=? WHERE id=?", (time.time(), tid))
            raise
        except Exception as e:
            a.erros += 1
            a.estado = "erro"
            self.db.x("UPDATE tarefas SET status='erro', detalhe=?, finalizado_em=? WHERE id=?", (str(e), time.time(), tid))
            a.log(f"{descricao}: {e}", "erro", imovel_id)
            return None
        finally:
            if a.estado != "erro":
                a.estado = "ocioso"
            a.tarefa_atual = None

    # ---------- pipeline ----------
    def ciclo(self):
        base = self.cfg["portal"]
        urls = self._trabalhar("radar", "varrer portal", lambda: self._radar(base)) or []
        for iid in [r["id"] for r in self.db.q("SELECT id FROM imoveis WHERE status='encontrado'")]:
            self._trabalhar("captador", f"captar imóvel #{iid}", lambda: self._captar(iid), iid)
        for iid in [r["id"] for r in self.db.q("SELECT id FROM imoveis WHERE status='captado'")]:
            self._trabalhar("fotografo", f"fotos do imóvel #{iid}", lambda: self._fotos(iid), iid)
        for iid in [r["id"] for r in self.db.q("SELECT id FROM imoveis WHERE status='fotografado'")]:
            self._trabalhar("conferente", f"conferir imóvel #{iid}", lambda: self._conferir(iid), iid)
        self._trabalhar("guardiao", "auditar pendências", self._auditar)
        return len(urls)

    def _radar(self, base):
        paginas = [base] + self.cfg.get("paginas_listagem", [])
        achados, novos = [], 0
        for p in paginas:
            self.kill.check()
            for u in scraper.listar_imoveis(p, scraper.baixar(p)):
                iid, novo = self.db.registrar_url(u)
                novos += novo
                achados.append(u)
        self.ag["radar"].log(f"{len(achados)} anúncios no portal, {novos} novos")
        return achados

    def _captar(self, iid):
        url = self.db.q("SELECT url FROM imoveis WHERE id=?", (iid,))[0]["url"]
        dados, h = scraper.extrair_imovel(url, scraper.baixar(url))
        if not self.db.salvar_captura(iid, dados, h):
            self.ag["guardiao"].log(f"imóvel #{iid} barrado: código já existente", "aviso", iid)
            return
        for f in dados["fotos"]:
            self.db.x("INSERT OR IGNORE INTO fotos(imovel_id,url_original) VALUES(?,?)", (iid, f))
        self.ag["captador"].log(f"captado: {dados.get('titulo')!r} {dados.get('preco')}", imovel_id=iid)

    def _fotos(self, iid):
        pasta = self.fotos_dir / str(iid)
        pasta.mkdir(parents=True, exist_ok=True)
        vistos = {r["sha256"] for r in self.db.q("SELECT sha256 FROM fotos WHERE imovel_id=? AND sha256 IS NOT NULL", (iid,))}
        ok = 0
        for f in self.db.q("SELECT id,url_original FROM fotos WHERE imovel_id=? AND caminho_local IS NULL", (iid,)):
            self.kill.check()
            b = scraper.baixar(f["url_original"], timeout=60)
            sha = hashlib.sha256(b).hexdigest()
            if sha in vistos:
                self.db.x("DELETE FROM fotos WHERE id=?", (f["id"],)); continue
            ext = f["url_original"].split("?")[0].rsplit(".", 1)[-1].lower()[:4]
            destino = pasta / f"{f['id']}.{ext}"
            destino.write_bytes(b)  # bytes originais, sem recompressão
            vistos.add(sha); ok += 1
            self.db.x("UPDATE fotos SET caminho_local=?, sha256=?, bytes=? WHERE id=?", (str(destino), sha, len(b), f["id"]))
        self.db.set_status(iid, "fotografado")
        self.ag["fotografo"].log(f"{ok} fotos baixadas", imovel_id=iid)

    def _conferir(self, iid):
        im = self.db.q("SELECT * FROM imoveis WHERE id=?", (iid,))[0]
        faltando = [c for c in OBRIGATORIOS if not im.get(c)]
        nfotos = self.db.q("SELECT COUNT(*) n FROM fotos WHERE imovel_id=? AND caminho_local IS NOT NULL", (iid,))[0]["n"]
        if nfotos == 0:
            faltando.append("fotos")
        # reconsulta o portal: preço e título precisam bater com o que foi captado
        atual, _ = scraper.extrair_imovel(im["url"], scraper.baixar(im["url"]))
        divergencias = [c for c in ("preco", "titulo") if atual.get(c) != im.get(c)]
        if faltando or divergencias:
            motivo = "; ".join(filter(None, [faltando and f"faltando: {', '.join(faltando)}",
                                             divergencias and f"divergente: {', '.join(divergencias)}"]))
            self.db.set_status(iid, "reprovado", motivo)
            self.ag["conferente"].log(f"reprovado — {motivo}", "aviso", iid)
        else:
            self.db.set_status(iid, "conferido")
            self.ag["conferente"].log("conferido e aprovado", imovel_id=iid)

    def _auditar(self):
        presas = self.db.q("SELECT COUNT(*) n FROM tarefas WHERE status='executando' AND iniciado_em < ?", (time.time() - 3600,))[0]["n"]
        if presas:
            self.db.x("UPDATE tarefas SET status='erro', detalhe='expirada' WHERE status='executando' AND iniciado_em < ?", (time.time() - 3600,))
            self.ag["guardiao"].log(f"{presas} tarefas travadas marcadas como erro", "aviso")
        falsas = self.db.q("SELECT id FROM publicacoes WHERE status='confirmado' AND (evidencia IS NULL OR evidencia='')")
        for p in falsas:
            self.db.x("UPDATE publicacoes SET status='falhou' WHERE id=?", (p["id"],))
            self.ag["guardiao"].log(f"publicação {p['id']} sem evidência rebaixada para 'falhou'", "erro")

    # ---------- publicação (humano no circuito) ----------
    def preparar_publicacao(self, iid, destino_id):
        """Envia fotos ao celular e retorna o texto ORIGINAL para colar. O toque final em 'Publicar'
        é do humano: automação de postagem no Facebook viola os Termos da Meta e derruba contas."""
        if self.db.ja_publicado(iid, destino_id):
            raise ValueError("já publicado neste destino (bloqueado pelo Guardião)")
        im = self.db.q("SELECT * FROM imoveis WHERE id=? AND status='conferido'", (iid,))
        if not im:
            raise ValueError("imóvel não está conferido")
        im = im[0]
        fotos = [r["caminho_local"] for r in self.db.q("SELECT caminho_local FROM fotos WHERE imovel_id=? AND caminho_local IS NOT NULL", (iid,))]

        def run():
            self.adb.enviar_fotos(fotos)
            self.db.x("INSERT INTO publicacoes(imovel_id,destino_id,status,criado_em) VALUES(?,?,?,?) "
                      "ON CONFLICT(imovel_id,destino_id) DO UPDATE SET status='aguardando_humano'",
                      (iid, destino_id, "aguardando_humano", time.time()))
            self.ag["publicador"].log(f"{len(fotos)} fotos no celular; aguardando humano publicar", imovel_id=iid)
        self._trabalhar("publicador", f"preparar #{iid}", run, iid)
        self.ag["publicador"].acao = "aguardando"
        texto = "\n".join(filter(None, [im["titulo"], im["preco"], im["descricao"], f"Ref: {im['codigo']}" if im["codigo"] else None]))
        return {"texto_original": texto, "fotos": len(fotos)}

    def verificar_publicacao(self, iid, destino_id):
        """Captura a tela e pede ao modelo de visão para confirmar. Sem confirmação = não registra sucesso."""
        im = self.db.q("SELECT titulo FROM imoveis WHERE id=?", (iid,))[0]

        def run():
            png = self.adb.screenshot()
            self.ag["publicador"].acao = "verificando"
            ev = Path(self.cfg["dados"]) / "evidencias" / f"{iid}_{destino_id}_{int(time.time())}.png"
            ev.parent.mkdir(parents=True, exist_ok=True); ev.write_bytes(png)
            r = self.ollama.ver(png, "Esta tela mostra uma publicação já publicada (não um rascunho/formulário) "
                                     f"contendo o título {im['titulo']!r}? Responda JSON: "
                                     '{"publicado": true|false, "motivo": "..."}')
            if r.get("publicado") is True:
                self.db.x("UPDATE publicacoes SET status='confirmado', evidencia=?, confirmado_em=? WHERE imovel_id=? AND destino_id=?",
                          (str(ev), time.time(), iid, destino_id))
                self.db.set_status(iid, "publicado")
                self.ag["guardiao"].log(f"publicação confirmada com evidência {ev.name}", imovel_id=iid)
            else:
                self.ag["guardiao"].log(f"NÃO confirmada: {r.get('motivo')}", "aviso", iid)
            return r
        return self._trabalhar("publicador", f"verificar #{iid}", run, iid)
