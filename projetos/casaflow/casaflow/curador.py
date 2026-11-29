"""Curador: escolhe as melhores oportunidades e as melhores fotos. Notas explicáveis (cada ponto tem motivo).

Oportunidade = preço por m² comparado à mediana de imóveis do MESMO tipo e cidade no catálogo do portal.
Nada é inventado: sem área ou sem comparáveis suficientes, o critério fica neutro e isso é dito no motivo.
"""
import re, statistics, json

try:
    from PIL import Image, ImageFilter, ImageStat
except ImportError:  # sem Pillow: nota de foto só por tamanho do arquivo
    Image = None

MIN_COMPARAVEIS = 5


def num(s):
    """'R$ 300.000,00' -> 300000.0 ; '80 m²' -> 80.0 ; '63.55 m²' -> 63.55 ; 'Consulte' -> None"""
    if not s:
        return None
    m = re.search(r"\d[\d.,]*", str(s))
    if not m:
        return None
    t = m.group(0).rstrip(".,")
    if "," in t:                              # formato BR: 1.250.000,50
        t = t.replace(".", "").replace(",", ".")
    elif re.fullmatch(r"\d{1,3}(\.\d{3})+", t):  # 300.000 = milhar
        t = t.replace(".", "")
    v = float(t)                              # 63.55 = decimal
    return v or None


TIPOS_TERRENO = re.compile(r"terreno|lote|ch[áa]cara|s[íi]tio|fazenda|[áa]rea", re.I)


def _extra(im, campo):
    try:
        return json.loads(im.get("bruto_json") or "{}").get(campo)
    except ValueError:
        return None


def area(im):
    """Compara igual com igual: construída/útil para edificações; total só para terrenos/chácaras.
    Nunca usa a área do terreno como se fosse área da casa."""
    if TIPOS_TERRENO.search(im.get("tipo") or ""):
        campos = [im.get("area_total")]
    else:
        campos = [im.get("area_construida"), _extra(im, "area_util")]
    for c in campos:
        v = num(c)
        if v and v > 10:
            return v
    return None


def finalidade(im):
    return (_extra(im, "finalidade") or "venda").lower()


# ---------- fotos ----------
def avaliar_foto(caminho):
    """Retorna (nota 0-100, aprovada, motivos)."""
    motivos = []
    if Image is None:
        return 50.0, True, ["Pillow ausente: sem análise visual"]
    try:
        with Image.open(caminho) as img:
            img.load()
            w, h = img.size
            cinza = img.convert("L")
    except Exception as e:
        return 0.0, False, [f"arquivo inválido: {e}"]
    pix = w * h
    pequena = cinza.copy(); pequena.thumbnail((512, 512))
    brilho = ImageStat.Stat(pequena).mean[0]
    contraste = ImageStat.Stat(pequena).stddev[0]
    # nitidez medida na resolução real (até 1200px): miniaturas escondem o desfoque
    media = cinza.copy(); media.thumbnail((1200, 1200))
    bordas = media.filter(ImageFilter.FIND_EDGES)
    mw, mh = bordas.size
    nitidez = ImageStat.Stat(bordas.crop((4, 4, mw - 4, mh - 4))).var[0]  # sem a moldura artificial do filtro

    n_res = min(pix / (1280 * 720), 1.0) * 35           # resolução
    n_luz = max(0.0, 1 - abs(brilho - 130) / 110) * 20  # nem escura nem estourada
    n_con = min(contraste / 55, 1.0) * 15
    n_nit = min(nitidez / 400, 1.0) * 30
    nota = round(n_res + n_luz + n_con + n_nit, 1)

    aprovada = True
    if min(w, h) < 300:
        aprovada = False; motivos.append(f"resolução muito baixa ({w}x{h})")
    if brilho < 45:
        aprovada = False; motivos.append("muito escura")
    if brilho > 235:
        aprovada = False; motivos.append("estourada/branca")
    if nitidez < 90:  # calibrado: fotos reais do portal >= 155; borradas <= 53
        aprovada = False; motivos.append("desfocada")
    if contraste < 18:
        aprovada = False; motivos.append("sem contraste (pode ser imagem chapada/logo)")
    if aprovada:
        motivos.append(f"{w}x{h}, brilho {brilho:.0f}, nitidez {nitidez:.0f}")
    return nota, aprovada, motivos


# ---------- oportunidade ----------
def comparaveis(imoveis):
    """Mediana de R$/m² por (tipo, cidade) a partir de todos os imóveis captados."""
    grupos = {}
    for im in imoveis:
        p, a = interpretar(im.get("descricao"), im.get("preco"))["preco_efetivo"], area(im)
        if p and a and (im.get("tipo") and im.get("cidade")):
            grupos.setdefault((im["tipo"].lower(), im["cidade"].lower(), finalidade(im)), []).append(p / a)
    return {k: (statistics.median(v), len(v)) for k, v in grupos.items() if len(v) >= MIN_COMPARAVEIS}


def nota_imovel(im, fotos, medianas, interp=None):
    """fotos: lista de (nota, aprovada). Retorna (nota 0-100, motivos, alerta).
    Usa o custo real interpretado da descrição (entrada + parcelas, saldo devedor...)."""
    motivos, alerta, nota = [], None, 0.0
    interp = interp or interpretar(im.get("descricao"), im.get("preco"))
    motivos += interp["observacoes"]
    p, a = interp["preco_efetivo"], area(im)
    chave = ((im.get("tipo") or "").lower(), (im.get("cidade") or "").lower(), finalidade(im))
    if not p:
        motivos.append("custo total não informado: preço não comparável")
    elif not a:
        nota += 20; motivos.append("sem área: preço não comparável (neutro)")
    elif chave not in medianas:
        nota += 20; motivos.append(f"menos de {MIN_COMPARAVEIS} comparáveis de {chave[0]} em {chave[1]} (neutro)")
    else:
        med, n = medianas[chave]
        rel = (p / a) / med
        dif = (1 - rel) * 100
        motivos.insert(0, f"R$/m² {brl(p / a)[3:]} vs mediana {brl(med)[3:]} ({n} {chave[0]}s p/ {chave[2]} em "
                          f"{chave[1]}): {abs(dif):.0f}% {'abaixo' if dif >= 0 else 'acima'}")
        nota += max(0.0, min(50.0, 25 + dif))  # 25 = na média; +1 ponto por % abaixo
        if rel < 0.5:  # informativo: o portal é a fonte oficial e foi confirmado correto
            alerta = "preço/m² menos da metade da mediana (bom demais): publicado mesmo assim"
    if interp["aceita"]:
        motivos.append("aceita: " + ", ".join(interp["aceita"]))
    if interp["documentacao"]:
        motivos.append(interp["documentacao"])
    boas = sorted([n for n, ok in fotos if ok], reverse=True)
    nota += min(len(boas), 8) / 8 * 15
    nota += (statistics.mean(boas[:6]) / 100 * 20) if boas else 0
    motivos.append(f"{len(boas)} fotos aprovadas de {len(fotos)}")
    completos = sum(bool(im.get(c)) for c in ("dormitorios", "banheiros", "vagas", "bairro", "descricao"))
    nota += completos / 5 * 15
    if completos < 5:
        motivos.append(f"ficha com {5 - completos} campo(s) faltando")
    return round(nota, 1), motivos, alerta


# ---------- interpretação da descrição ----------
_RS = r"R?\$?\s*([\d.]+(?:,\d{2})?)\s*(mil)?"


def _valor(m_num, m_mil=None):
    v = num(m_num)
    if v is not None and (m_mil or v < 1000) and re.search(r"mil", m_mil or "", re.I):
        v *= 1000
    return v


def brl(v):
    return "R$ " + f"{v:,.0f}".replace(",", ".")


def _achar(rx, texto):
    """Primeiro valor monetário plausível (>= R$ 1.000) — descarta '100%' e afins."""
    for m in re.finditer(rx, texto, re.I):
        v = _valor(m.group(1), m.group(2) if m.lastindex and m.lastindex >= 2 else None)
        if v and v >= 1000:
            return v
    return None


def interpretar(descricao, preco_site):
    """Lê a descrição original e extrai condições de pagamento e o custo real.
    Regras determinísticas (testáveis); nada é inventado: sem número explícito, o campo fica None."""
    d = descricao or ""
    t = re.sub(r"\s+", " ", d)
    r = {"aceita": [], "documentacao": None, "valor_total_desc": None, "valor_avista": None,
         "valor_financiado": None, "valor_permuta": None, "entrada": None, "parcelas": None,
         "saldo_devedor": None, "consulte_valor": False, "preco_efetivo": None, "observacoes": []}
    p = num(preco_site)

    r["valor_total_desc"] = _achar(r"valor total(?: do im[óo]vel)?(?: de)?:?\s*" + _RS, t)
    r["valor_avista"] = _achar(r"(?:[àa] vista|pagamento [àa] vista)[^\d]{0,25}?" + _RS, t)
    r["valor_financiado"] = _achar(r"financ\w*(?: banc[áa]rio)?[^\d]{0,15}?" + _RS, t)
    r["valor_permuta"] = _achar(r"negocia[çc][ãa]o com permuta:?\s*" + _RS, t)
    r["entrada"] = _achar(_RS.replace(r"R?\$?\s*", r"R?\$?\s*-?") + r"\s*(?:de\s+)?entrada", t) \
        or _achar(r"entrada (?:de\s+)?" + _RS, t)
    m = re.search(r"(\d{1,3})\s*(?:x|vezes)?\s*parcelas?\s*(?:mensais\s*)?de\s*R?\$?\s*([\d.]+(?:,\d{2})?)", t, re.I)
    if m:
        r["parcelas"] = (int(m.group(1)), num(m.group(2)))
    m = re.search(r"faltam\s*R?\$?\s*([\d.]+(?:,\d{2})?)\s*(mil)?\s*para quita", t, re.I)
    if m:
        r["saldo_devedor"] = _valor(m.group(1), m.group(2))
    elif re.search(r"saldo (?:de quita|devedor)", t, re.I) and r["parcelas"]:
        r["saldo_devedor"] = r["parcelas"][0] * r["parcelas"][1]
    r["consulte_valor"] = bool(re.search(r"consulte o valor", t, re.I))

    for rx, nome in ((r"financiamento banc", "financiamento bancário"), (r"\bfgts\b", "FGTS"),
                     (r"entrada \+ parcel|parcelamento direto|entrada e parcel", "entrada + parcelas direto"),
                     (r"permuta", "permuta"), (r"carro (?:como|sob|na)|aceita carro|estuda carro", "carro na negociação"),
                     (r"carta de cr[ée]dito", "carta de crédito")):
        if re.search(rx, t, re.I):
            r["aceita"].append(nome)
    for rx, nome in ((r"escritura definitiva", "escritura definitiva"), (r"contrato de compra e venda", "contrato de compra e venda"),
                     (r"cess[ãa]o de direitos", "cessão de direitos"), (r"sem escritura|n[ãa]o escriturad", "sem escritura")):
        if re.search(rx, t, re.I):
            r["documentacao"] = nome; break

    # custo real
    total_parcelado = None
    if r["entrada"] and r["parcelas"] and not r["saldo_devedor"]:
        total_parcelado = r["entrada"] + r["parcelas"][0] * r["parcelas"][1]
        n, v = r["parcelas"]
        r["observacoes"].append(f"entrada {brl(r['entrada'])} + {n}x de {brl(v)} = {brl(total_parcelado)}")
    if p and r["entrada"] and abs(r["entrada"] - p) / p < 0.02:
        r["observacoes"].append("preço do site é o valor da ENTRADA, não o total")
        r["preco_efetivo"] = total_parcelado  # None se o total não for informado
    elif total_parcelado:
        r["preco_efetivo"] = max(p or 0, total_parcelado)
    elif r["saldo_devedor"] and p:
        r["preco_efetivo"] = p + r["saldo_devedor"]
        r["observacoes"].append(f"+ saldo devedor de {brl(r['saldo_devedor'])} para quitar")
    else:
        r["preco_efetivo"] = p
    if p and r["valor_total_desc"] and abs(r["valor_total_desc"] - p) / p > 0.02:
        r["divergencia"] = f"site diz {brl(p)}, descrição diz {brl(r['valor_total_desc'])}"
    else:
        r["divergencia"] = None
    if r["consulte_valor"]:
        r["observacoes"].append("descrição pede para consultar o valor atualizado")
    return r
