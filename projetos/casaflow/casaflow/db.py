"""Persistência SQLite do CasaFlow. Toda afirmação de sucesso precisa de evidência registrada."""
import sqlite3, threading, json, time
from pathlib import Path

SCHEMA = """
CREATE TABLE IF NOT EXISTS imoveis (
  id INTEGER PRIMARY KEY,
  url TEXT NOT NULL UNIQUE,
  codigo TEXT,
  titulo TEXT, descricao TEXT, preco TEXT, cidade TEXT, bairro TEXT, endereco TEXT,
  tipo TEXT, dormitorios TEXT, suites TEXT, banheiros TEXT, vagas TEXT,
  area_construida TEXT, area_total TEXT,
  bruto_json TEXT,              -- informação original capturada, sem edição
  hash_conteudo TEXT,
  status TEXT NOT NULL DEFAULT 'encontrado', -- encontrado|captado|fotografado|conferido|reprovado|publicado
  motivo_reprovacao TEXT,
  criado_em REAL, atualizado_em REAL
);
CREATE UNIQUE INDEX IF NOT EXISTS ux_imovel_codigo ON imoveis(codigo) WHERE codigo IS NOT NULL;
CREATE TABLE IF NOT EXISTS fotos (
  id INTEGER PRIMARY KEY, imovel_id INTEGER NOT NULL REFERENCES imoveis(id),
  url_original TEXT NOT NULL, caminho_local TEXT, sha256 TEXT, bytes INTEGER,
  UNIQUE(imovel_id, url_original)
);
CREATE TABLE IF NOT EXISTS destinos (
  id INTEGER PRIMARY KEY, nome TEXT NOT NULL UNIQUE, tipo TEXT NOT NULL, ativo INTEGER DEFAULT 1
);
CREATE TABLE IF NOT EXISTS publicacoes (
  id INTEGER PRIMARY KEY, imovel_id INTEGER NOT NULL REFERENCES imoveis(id),
  destino_id INTEGER NOT NULL REFERENCES destinos(id),
  status TEXT NOT NULL,          -- preparado|aguardando_humano|confirmado|falhou
  evidencia TEXT,                -- caminho do screenshot de confirmação
  criado_em REAL, confirmado_em REAL,
  UNIQUE(imovel_id, destino_id)
);
CREATE TABLE IF NOT EXISTS tarefas (
  id INTEGER PRIMARY KEY, agente TEXT NOT NULL, tipo TEXT NOT NULL, imovel_id INTEGER,
  status TEXT NOT NULL DEFAULT 'pendente', -- pendente|executando|ok|erro
  tentativas INTEGER DEFAULT 0, criado_em REAL, iniciado_em REAL, finalizado_em REAL, detalhe TEXT
);
CREATE TABLE IF NOT EXISTS historico (
  id INTEGER PRIMARY KEY, ts REAL, agente TEXT, nivel TEXT, mensagem TEXT, imovel_id INTEGER
);
CREATE TABLE IF NOT EXISTS execucoes (
  id INTEGER PRIMARY KEY, iniciado_em REAL, finalizado_em REAL, resumo TEXT
);
"""

CAMPOS = ["codigo", "titulo", "descricao", "preco", "cidade", "bairro", "endereco", "tipo",
          "dormitorios", "suites", "banheiros", "vagas", "area_construida", "area_total"]


class DB:
    def __init__(self, path):
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        self.conn = sqlite3.connect(str(path), check_same_thread=False)
        self.conn.row_factory = sqlite3.Row
        self.conn.execute("PRAGMA journal_mode=WAL")
        self.conn.executescript(SCHEMA)
        for tabela, col in (("fotos", "qualidade REAL"), ("fotos", "aprovada INTEGER"), ("fotos", "motivos TEXT"),
                            ("imoveis", "nota REAL"), ("imoveis", "nota_motivos TEXT"), ("imoveis", "alerta TEXT"), ("imoveis", "interpretacao TEXT"), ("imoveis", "divergencia TEXT")):
            try:
                self.conn.execute(f"ALTER TABLE {tabela} ADD COLUMN {col}")
            except sqlite3.OperationalError:
                pass  # já existe
        self.conn.commit()
        self.lock = threading.RLock()

    def q(self, sql, args=()):
        with self.lock:
            return [dict(r) for r in self.conn.execute(sql, args).fetchall()]

    def x(self, sql, args=()):
        with self.lock:
            cur = self.conn.execute(sql, args)
            self.conn.commit()
            return cur.lastrowid

    def log(self, agente, mensagem, nivel="info", imovel_id=None):
        self.x("INSERT INTO historico(ts,agente,nivel,mensagem,imovel_id) VALUES(?,?,?,?,?)",
               (time.time(), agente, nivel, mensagem, imovel_id))

    # --- imóveis ---
    def registrar_url(self, url):
        """Retorna (id, novo?). Identidade = URL original (e código quando captado)."""
        r = self.q("SELECT id FROM imoveis WHERE url=?", (url,))
        if r:
            return r[0]["id"], False
        now = time.time()
        return self.x("INSERT INTO imoveis(url,criado_em,atualizado_em) VALUES(?,?,?)", (url, now, now)), True

    def salvar_captura(self, imovel_id, dados, hash_conteudo):
        dup = None
        if dados.get("codigo"):
            d = self.q("SELECT id FROM imoveis WHERE codigo=? AND id<>?", (dados["codigo"], imovel_id))
            dup = d[0]["id"] if d else None
        if dup:
            self.x("UPDATE imoveis SET status='reprovado', motivo_reprovacao=? WHERE id=?",
                   (f"código duplicado do imóvel {dup}", imovel_id))
            return False
        sets = ", ".join(f"{c}=?" for c in CAMPOS)
        self.x(f"UPDATE imoveis SET {sets}, bruto_json=?, hash_conteudo=?, status='captado', atualizado_em=? WHERE id=?",
               [dados.get(c) for c in CAMPOS] + [json.dumps(dados, ensure_ascii=False), hash_conteudo, time.time(), imovel_id])
        return True

    def set_status(self, imovel_id, status, motivo=None):
        self.x("UPDATE imoveis SET status=?, motivo_reprovacao=?, atualizado_em=? WHERE id=?",
               (status, motivo, time.time(), imovel_id))

    def ja_publicado(self, imovel_id, destino_id):
        return bool(self.q("SELECT 1 FROM publicacoes WHERE imovel_id=? AND destino_id=? AND status='confirmado'",
                           (imovel_id, destino_id)))

    def contadores(self, nota_minima=75):
        one = lambda s: self.q(s)[0]["n"]
        return {
            "imoveis": one("SELECT COUNT(*) n FROM imoveis"),
            "captados": one("SELECT COUNT(*) n FROM imoveis WHERE status NOT IN ('encontrado')"),
            "fotos": one("SELECT COUNT(*) n FROM fotos WHERE caminho_local IS NOT NULL"),
            "conferidos": one("SELECT COUNT(*) n FROM imoveis WHERE status IN ('conferido','publicado')"),
            "oportunidades": self.q("SELECT COUNT(*) n FROM imoveis WHERE status IN ('conferido','publicado') AND nota >= ? AND divergencia IS NULL", (nota_minima,))[0]["n"],
            "reprovados": one("SELECT COUNT(*) n FROM imoveis WHERE status='reprovado'"),
            "publicacoes_confirmadas": one("SELECT COUNT(*) n FROM publicacoes WHERE status='confirmado'"),
            "destinos_processados": one("SELECT COUNT(DISTINCT destino_id) n FROM publicacoes WHERE status='confirmado'"),
            "erros": one("SELECT COUNT(*) n FROM historico WHERE nivel='erro'"),
        }
