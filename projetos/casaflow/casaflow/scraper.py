"""Captura do portal. Só stdlib. Não inventa campos: o que não for encontrado fica None.

ATENÇÃO: a estrutura HTML do portal ainda NÃO foi inspecionada (o container de desenvolvimento
não tinha acesso ao site). Os extratores abaixo são heurísticos (JSON-LD, meta og:, rótulos em
português). Rodar `python -m casaflow.cli inspecionar <url>` no seu PC e ajustar PADROES_* se preciso.
"""
import re, json, hashlib, html, urllib.request, urllib.parse
from html.parser import HTMLParser

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) CasaFlow/0.1"
PADRAO_LINK_IMOVEL = re.compile(r"/(imovel|imoveis|detalhe|propriedade)[/-]|/\d{6,}-[a-z0-9-]+\.html$", re.I)


def baixar(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


class _Coletor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.imgs, self.meta, self.jsonld, self.texto = [], [], {}, [], []
        self._in_ld = self._skip = False
        self._buf = []

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        elif tag == "img":
            for k in ("data-src", "data-lazy", "src"):
                if a.get(k):
                    self.imgs.append(a[k]); break
        elif tag == "meta":
            k = a.get("property") or a.get("name")
            if k and a.get("content"):
                self.meta.setdefault(k.lower(), a["content"])
        elif tag == "script" and "ld+json" in (a.get("type") or ""):
            self._in_ld, self._buf = True, []
        elif tag in ("script", "style"):
            self._skip = True

    def handle_endtag(self, tag):
        if tag == "script" and self._in_ld:
            self._in_ld = False
            try:
                self.jsonld.append(json.loads("".join(self._buf)))
            except ValueError:
                pass
        if tag in ("script", "style"):
            self._skip = False

    def handle_data(self, d):
        if self._in_ld:
            self._buf.append(d)
        elif not self._skip and d.strip():
            self.texto.append(d.strip())


def parse(html_bytes):
    p = _Coletor()
    p.feed(html_bytes.decode("utf-8", "replace"))
    return p


def listar_imoveis(base_url, html_bytes):
    p = parse(html_bytes)
    host = urllib.parse.urlparse(base_url).netloc
    out = []
    for h in p.links:
        u = urllib.parse.urljoin(base_url, h).split("#")[0]
        if urllib.parse.urlparse(u).netloc == host and PADRAO_LINK_IMOVEL.search(u) and u not in out:
            out.append(u)
    return out


def _rotulo(texto, *nomes):
    """Primeiro tenta 'Rótulo: 12'; depois '12 rótulo' (evita capturar o número do rótulo anterior)."""
    for n in nomes:
        m = re.search(rf"{n}\s*:\s*(\d+[.,]?\d*)", texto, re.I) or re.search(rf"(\d+[.,]?\d*)\s*(?:m²|m2)?\s*{n}", texto, re.I)
        if m:
            return m.group(1)
    return None


def extrair_imovel(url, html_bytes):
    p = parse(html_bytes)
    if any(t.startswith("Detalhes do imóvel") for t in p.texto):
        return _extrair_microsistec(url, p)
    return _extrair_generico(url, p)


# ---------- adaptador do portal (plataforma Microsistec/imob.online), validado em 29/11/2026 ----------
_ROTULOS = {"dormitório(s)": "dormitorios", "sendo suíte(s)": "suites", "suíte(s)": "suites",
            "banheiro(s)": "banheiros", "vaga(s)": "vagas", "área (const.)": "area_construida",
            "área (total)": "area_total", "área (útil)": "area_util", "iptu": "iptu", "dimensões": "dimensoes",
            "sala(s)": "salas", "cozinha(s)": "cozinhas", "condomínio": "condominio"}
_FIM_DETALHES = ("Proximidades", "Características", "Valores podem", "Eu quero mais")
_CONTATO = re.compile(r"im[óo]vel:\s*(?P<tipo>[^,]+),\s*(?P<fin>[^,]+?)\s+em\s+(?P<cidade>.+?)"
                      r"(?:\s+no bairro\s+(?P<bairro>.+?))?\s+valor:\s*(?P<preco>.+?)\s+Ref\.\s*(?P<ref>[\w.\-]+)", re.I)


def _foto_original(u):
    u = u.replace("/resized/", "/")
    return re.sub(r"(\.(?:jpe?g|png|webp))/[a-z]+\.(?:jpe?g|png|webp)$", r"\1", u, flags=re.I)


def _extrair_microsistec(url, p):
    d = {k: None for k in ["codigo", "titulo", "descricao", "preco", "cidade", "bairro", "endereco", "tipo",
                           "dormitorios", "suites", "banheiros", "vagas", "area_construida", "area_total"]}
    d["url"] = url
    t = p.texto
    i = next(k for k, x in enumerate(t) if x.startswith("Detalhes do imóvel"))
    m = re.search(r"C[óo]d\.\s*(\S+)", t[i])
    d["codigo"] = m.group(1) if m else None
    k = i + 1
    while k + 1 < len(t) and not t[k].startswith(_FIM_DETALHES):
        campo = _ROTULOS.get(t[k].strip().lower())
        if campo:
            v = t[k + 1].strip()
            if v.lower() in ("m²", "m2"):  # valor vazio no portal: só a unidade
                d[campo] = None; k += 2
            elif _ROTULOS.get(v.lower()) or v.startswith(_FIM_DETALHES):
                d[campo] = None; k += 1  # rótulo sem valor
            else:
                d[campo] = v; k += 2
        else:
            k += 1
    for ld in p.jsonld:
        for item in (ld if isinstance(ld, list) else [ld]):
            if isinstance(item, dict) and item.get("@type") == "IndividualProduct":
                d["titulo"] = item.get("name")
                d["descricao"] = item.get("description")  # descrição original completa
    for x in t:
        m = _CONTATO.search(x)
        if m:
            d["tipo"], d["finalidade"] = m["tipo"].strip(), m["fin"].strip()
            d["cidade"], d["bairro"] = m["cidade"].strip(), (m["bairro"] or "").strip() or None
            d["preco"] = m["preco"].strip()  # exatamente como o portal exibe
            d["codigo"] = d["codigo"] or m["ref"].strip(" .")
            break
    capa = p.meta.get("og:image", "")
    m = re.search(r"/properties/photos/(\d+)/", capa)
    fotos = []
    if m:
        pasta = f"/properties/photos/{m.group(1)}/"
        for src in [capa] + p.imgs + re.findall(r"https://vault\.imob\.online/[^\"' )]+", " ".join(p.imgs + list(p.meta.values()))):
            if pasta in src:
                u = _foto_original(src)
                if u not in fotos:
                    fotos.append(u)
    d["fotos"] = fotos
    h = hashlib.sha256(json.dumps({k: v for k, v in d.items()}, sort_keys=True, ensure_ascii=False).encode()).hexdigest()
    return d, h


def _extrair_generico(url, p):
    texto = html.unescape(" ".join(p.texto))
    d = {k: None for k in ["codigo", "titulo", "descricao", "preco", "cidade", "bairro", "endereco", "tipo",
                           "dormitorios", "suites", "banheiros", "vagas", "area_construida", "area_total"]}
    d["url"] = url
    for ld in p.jsonld:
        for item in (ld if isinstance(ld, list) else [ld]):
            if not isinstance(item, dict):
                continue
            d["titulo"] = d["titulo"] or item.get("name")
            d["descricao"] = d["descricao"] or item.get("description")
            off = item.get("offers") or {}
            if isinstance(off, dict) and off.get("price"):
                d["preco"] = d["preco"] or f"R$ {off['price']}"
            addr = item.get("address") or {}
            if isinstance(addr, dict):
                d["cidade"] = d["cidade"] or addr.get("addressLocality")
                d["endereco"] = d["endereco"] or addr.get("streetAddress")
    d["titulo"] = d["titulo"] or p.meta.get("og:title")
    d["descricao"] = d["descricao"] or p.meta.get("og:description") or p.meta.get("description")
    m = re.search(r"R\$\s?[\d.]+(?:,\d{2})?", texto)
    d["preco"] = d["preco"] or (m.group(0) if m else None)
    m = re.search(r"(?:c[óo]d(?:igo)?|ref(?:er[êe]ncia)?)\.?\s*:?\s*([A-Z0-9-]{2,})", texto, re.I)
    d["codigo"] = m.group(1) if m else None
    d["dormitorios"] = _rotulo(texto, r"dormit[óo]rios?", r"quartos?")
    d["suites"] = _rotulo(texto, r"su[íi]tes?")
    d["banheiros"] = _rotulo(texto, r"banheiros?")
    d["vagas"] = _rotulo(texto, r"vagas?")
    d["area_construida"] = _rotulo(texto, r"[áa]rea\s+constru[íi]da", r"[áa]rea\s+[úu]til")
    d["area_total"] = _rotulo(texto, r"[áa]rea\s+total", r"terreno")
    m = re.search(r"\b(casa|apartamento|terreno|sobrado|ch[áa]cara|kitnet|sala comercial)\b", d["titulo"] or texto, re.I)
    d["tipo"] = m.group(1).lower() if m else None
    fotos = []
    for src in ([p.meta["og:image"]] if "og:image" in p.meta else []) + p.imgs:
        u = urllib.parse.urljoin(url, src)
        if re.search(r"\.(jpe?g|png|webp)(\?|$)", u, re.I) and not re.search(r"logo|icon|banner|whats", u, re.I) and u not in fotos:
            fotos.append(u)
    d["fotos"] = fotos
    h = hashlib.sha256(json.dumps({k: v for k, v in d.items()}, sort_keys=True, ensure_ascii=False).encode()).hexdigest()
    return d, h
