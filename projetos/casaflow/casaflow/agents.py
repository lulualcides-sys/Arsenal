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
    "curador":    {"nome": "Curador",    "papel": "Ranqueia oportunidades (R$/m² vs mercado) e escolhe as melhores fotos", "cor": "#2dd4bf", "andar": 1},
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
        self._trabalhar("curador", "ranquear oportunidades", self._curar)
        self._trabalhar("guardiao", "auditar pendências", self._auditar)
        self._publicar_pendentes()
        return len(urls)

    def _paginas(self, base):
        yield base
        for p in self.cfg.get("paginas_listagem", []):
            if "{n}" not in p:
                yield p; continue
            for n in range(1, int(self.cfg.get("max_paginas", 100)) + 1):
                yield p.replace("{n}", str(n))

    def _radar(self, base):
        achados, novos, vazias = [], 0, 0
        for p in self._paginas(base):
            self.kill.check()
            links = [u for u in scraper.listar_imoveis(p, scraper.baixar(p)) if u not in achados]
            if "{n}" in "".join(self.cfg.get("paginas_listagem", [])) and p != base:
                vazias = vazias + 1 if not links else 0
                if vazias >= 2:  # fim da paginação
                    break
            for u in links:
                iid, novo = self.db.registrar_url(u)
                novos += novo
                achados.append(u)
            time.sleep(self.cfg.get("pausa_portal_s", 1.0))  # educado com o servidor da imobiliária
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

    def _nota_visual(self, caminho):
        """Atratividade da foto para anúncio (0-100) pelo modelo de visão; None se indisponível."""
        if not self.cfg.get("curadoria_visual", True):
            return None
        try:
            r = self.ollama.ver(Path(caminho).read_bytes(),
                "Avalie esta foto para um anúncio de venda de imóvel. Considere se mostra algo atrativo (fachada, "
                "vista, sala, área de lazer, varanda) e se está bem enquadrada. Banheiro/corredor vazio valem menos. "
                'Responda JSON {"nota": 0..10, "o_que_mostra": "..."}')
            return max(0.0, min(10.0, float(r["nota"]))) * 10
        except Exception:
            return None

    def _curar(self):
        from . import curador
        c = self.ag["curador"]
        # 1) fotos ainda não avaliadas
        visual_ok = None
        for f in self.db.q("SELECT id, caminho_local FROM fotos WHERE caminho_local IS NOT NULL AND qualidade IS NULL"):
            self.kill.check()
            nota, ok, motivos = curador.avaliar_foto(f["caminho_local"])
            if ok and visual_ok is not False:
                v = self._nota_visual(f["caminho_local"])
                visual_ok = v is not None
                if v is not None:
                    nota = round(nota * 0.4 + v * 0.6, 1); motivos.append(f"visão: {v:.0f}")
            self.db.x("UPDATE fotos SET qualidade=?, aprovada=?, motivos=? WHERE id=?",
                      (nota, int(ok), "; ".join(motivos), f["id"]))
        # 2) nota de oportunidade (recalcula todos: a mediana muda conforme o catálogo cresce)
        todos = self.db.q("SELECT * FROM imoveis WHERE status NOT IN ('encontrado')")
        med = curador.comparaveis(todos)
        for im in todos:
            if im["status"] not in ("conferido", "publicado"):
                continue
            fotos = [(r["qualidade"] or 0, bool(r["aprovada"])) for r in self.db.q(
                "SELECT qualidade, aprovada FROM fotos WHERE imovel_id=? AND caminho_local IS NOT NULL", (im["id"],))]
            interp = curador.interpretar(im["descricao"], im["preco"])
            nota, motivos, alerta = curador.nota_imovel(im, fotos, med, interp)
            if interp["divergencia"] and im["divergencia"] != interp["divergencia"]:
                c.log(f"{im['codigo']}: {interp['divergencia']} — não publica até corrigirem no portal", "aviso", im["id"])
            self.db.x("UPDATE imoveis SET nota=?, nota_motivos=?, alerta=?, interpretacao=?, divergencia=? WHERE id=?",
                      (nota, json.dumps(motivos, ensure_ascii=False), alerta,
                       json.dumps(interp, ensure_ascii=False), interp["divergencia"], im["id"]))
        top = self.db.q("SELECT codigo, nota FROM imoveis WHERE nota IS NOT NULL ORDER BY nota DESC LIMIT 3")
        c.log(f"{len(med)} grupos de comparação; top: " + ", ".join(f"{t['codigo']} ({t['nota']})" for t in top))
        if visual_ok is False:
            c.log("modelo de visão indisponível: notas de foto só técnicas", "aviso")

    def _auditar(self):
        presas = self.db.q("SELECT COUNT(*) n FROM tarefas WHERE status='executando' AND iniciado_em < ?", (time.time() - 3600,))[0]["n"]
        if presas:
            self.db.x("UPDATE tarefas SET status='erro', detalhe='expirada' WHERE status='executando' AND iniciado_em < ?", (time.time() - 3600,))
            self.ag["guardiao"].log(f"{presas} tarefas travadas marcadas como erro", "aviso")
        falsas = self.db.q("SELECT id FROM publicacoes WHERE status='confirmado' AND (evidencia IS NULL OR evidencia='')")
        for p in falsas:
            self.db.x("UPDATE publicacoes SET status='falhou' WHERE id=?", (p["id"],))
            self.ag["guardiao"].log(f"publicação {p['id']} sem evidência rebaixada para 'falhou'", "erro")

    # ---------- publicação autônoma (fase 4/6) ----------
    def _texto(self, im):
        """Somente informação original do portal — nada é reescrito."""
        from .curador import interpretar
        preco = im["preco"]
        if any("ENTRADA" in o for o in interpretar(im["descricao"], im["preco"])["observacoes"]):
            preco = f"Entrada de {preco}"  # a própria descrição diz que o valor do site é a entrada
        return "\n".join(filter(None, [im["titulo"], preco, im["descricao"],
                                        f"Ref: {im['codigo']}" if im["codigo"] else None]))

    def _marcar_ja_publicados(self):
        """Códigos publicados à mão pelo usuário (config 'ja_publicados') nunca são publicados pelo sistema."""
        for cod in self.cfg.get("ja_publicados", []):
            n = self.db.q("SELECT id FROM imoveis WHERE codigo=? AND status!='publicado'", (cod,))
            for r in n:
                self.db.set_status(r["id"], "publicado", "publicado manualmente")
                self.ag["guardiao"].log(f"{cod} já publicado manualmente: não será republicado", imovel_id=r["id"])

    def _pode_publicar_agora(self):
        lim = self.cfg.get("limites", {})
        hoje = time.time() - 86400
        feitas = self.db.q("SELECT COUNT(*) n, MAX(criado_em) u FROM publicacoes WHERE criado_em>?", (hoje,))[0]
        if feitas["n"] >= lim.get("max_por_dia", 10):
            return False, f"limite diário ({lim.get('max_por_dia', 10)}) atingido"
        espera = lim.get("intervalo_min_s", 600) - (time.time() - (feitas["u"] or 0))
        if espera > 0:
            return False, f"aguardando intervalo mínimo ({int(espera)}s)"
        return True, ""

    def _publicar_pendentes(self):
        if not self.cfg.get("publicacao_automatica", True):
            return
        self._marcar_ja_publicados()
        pend = self.db.q("""SELECT i.id iid, d.id did, d.nome FROM imoveis i CROSS JOIN destinos d
                            WHERE i.status IN ('conferido','publicado') AND d.ativo=1
                            AND COALESCE(i.motivo_reprovacao,'') != 'publicado manualmente'
                            AND (d.tipo='marketplace' OR NOT EXISTS (SELECT 1 FROM destinos m WHERE m.tipo='marketplace' AND m.ativo=1))
                            AND i.nota >= ? AND (i.divergencia IS NULL OR ?)
                            AND NOT EXISTS (SELECT 1 FROM publicacoes p WHERE p.imovel_id=i.id AND p.destino_id=d.id
                                            AND p.status IN ('confirmado','bloqueado'))
                            ORDER BY i.nota DESC, d.id""", (self.cfg.get("nota_minima", 75), int(self.cfg.get("publicar_com_divergencia", False))))
        for p in pend:
            ok, motivo = self._pode_publicar_agora()
            if not ok:
                self.ag["publicador"].acao = "aguardando"
                self.ag["publicador"].log(motivo); return
            r = self._trabalhar("publicador", f"publicar #{p['iid']} em {p['nome']}",
                                lambda: self.publicar(p["iid"], p["did"]), p["iid"])
            if r and r.get("parar"):
                return
        self.ollama.descarregar()

    def publicar(self, iid, destino_id):
        from .operador import Operador, publicar_em_grupo, FalhaOperacao
        if self.db.ja_publicado(iid, destino_id):
            raise ValueError("já publicado neste destino (bloqueado pelo Guardião)")
        im = self.db.q("SELECT * FROM imoveis WHERE id=? AND status IN ('conferido','publicado')", (iid,))
        if not im:
            raise ValueError("imóvel não está conferido")
        im = im[0]
        dest = self.db.q("SELECT * FROM destinos WHERE id=?", (destino_id,))[0]
        fotos = [r["caminho_local"] for r in self.db.q(  # só aprovadas, a melhor primeiro (vira a capa)
            "SELECT caminho_local FROM fotos WHERE imovel_id=? AND caminho_local IS NOT NULL AND aprovada=1 "
            "ORDER BY qualidade DESC", (iid,))]
        if len(fotos) < self.cfg.get("min_fotos", 3):
            raise ValueError(f"só {len(fotos)} fotos boas; mínimo {self.cfg.get('min_fotos', 3)}")
        fotos = fotos[: self.cfg.get("max_fotos", 10)]
        agora = time.time()
        self.db.x("INSERT INTO publicacoes(imovel_id,destino_id,status,criado_em) VALUES(?,?,'executando',?) "
                  "ON CONFLICT(imovel_id,destino_id) DO UPDATE SET status='executando', criado_em=?",
                  (iid, destino_id, agora, agora))
        pub = lambda st, ev=None: self.db.x(
            "UPDATE publicacoes SET status=?, evidencia=?, confirmado_em=? WHERE imovel_id=? AND destino_id=?",
            (st, ev, time.time() if st == "confirmado" else None, iid, destino_id))
        log = lambda m, n="info": self.ag["publicador"].log(m, n, iid)
        op = Operador(self.adb, self.ollama, log, tuple(self.cfg.get("pausa_humana_s", (0.8, 2.0))))
        teclado = self.adb.teclado_automacao() if hasattr(self.adb, "teclado_automacao") else __import__("contextlib").nullcontext()
        try:
          with teclado:
            self.adb.limpar_fotos(); self.adb.enviar_fotos(fotos)
            if dest["tipo"] == "marketplace":
                from .operador import publicar_marketplace
                grupos = [g["nome"] for g in self.db.q("SELECT nome FROM destinos WHERE tipo='grupo' AND ativo=1")]
                r = publicar_marketplace(op, self._dados_marketplace(im), len(fotos), grupos, log=log)
                if r.get("grupos"):
                    log(f"compartilhado em {len(r['grupos'])} grupo(s): {', '.join(r['grupos'])}")
            else:
                r = publicar_em_grupo(op, dest["nome"], self._texto(im), len(fotos))
        except FalhaOperacao as e:
            bloqueio = "Meta" in str(e)
            pub("bloqueado" if bloqueio else "falhou")
            self._evidencia(iid, destino_id, "falha")
            if bloqueio:  # para TUDO e espera humano; nada de insistir
                self.kill.pausar()
                self.ag["guardiao"].log(str(e), "erro", iid)
                return {"parar": True}
            raise
        ev = self._evidencia(iid, destino_id, "ok")
        if not r["confirmado"] and self.cfg.get("verificacao_visual", True):
            try:
                v = self.ollama.ver(Path(ev).read_bytes(), "Esta tela mostra uma publicação já publicada num grupo do "
                                    f"Facebook (não formulário) com o título {im['titulo']!r}? JSON "
                                    '{"publicado": true|false, "motivo": "..."}')
                r["confirmado"], r["metodo"] = v.get("publicado") is True, "visao"
            except Exception as e:
                log(f"verificação visual indisponível: {e}", "aviso")
        if r["confirmado"]:
            pub("confirmado", ev); self.db.set_status(iid, "publicado")
            self.ag["guardiao"].log(f"publicação em {dest['nome']} confirmada ({r['metodo']})", imovel_id=iid)
        else:
            pub("falhou", ev)
            self.ag["guardiao"].log(f"publicação em {dest['nome']} NÃO confirmada", "aviso", iid)
        return r

    def _dados_marketplace(self, im):
        """Campos do formulário do Marketplace, todos vindos do portal; o que faltar fica em branco."""
        from .curador import num
        extra = json.loads(im.get("bruto_json") or "{}")
        inteiro = lambda v: str(int(num(v))) if num(v) else None
        area = im.get("area_construida") or extra.get("area_util") or im.get("area_total")
        local = f"{im['cidade']}, SP" if im.get("cidade") else None  # o app sugere "CEP Cidade, SP"
        return {"tipo": im.get("tipo"), "finalidade": extra.get("finalidade"), "quartos": inteiro(im.get("dormitorios")), "banheiros": inteiro(im.get("banheiros")),
                "preco": inteiro(im.get("preco")), "local": local, "descricao": self._texto(im),
                "m2": inteiro(area), "iptu": inteiro(extra.get("iptu")), "condominio": inteiro(extra.get("condominio")),
                "vagas": inteiro(im.get("vagas"))}

    def _evidencia(self, iid, did, tag):
        try:
            png = self.adb.screenshot()
        except Exception:
            return None
        ev = Path(self.cfg["dados"]) / "evidencias" / f"{iid}_{did}_{tag}_{int(time.time())}.png"
        ev.parent.mkdir(parents=True, exist_ok=True); ev.write_bytes(png)
        return str(ev)
