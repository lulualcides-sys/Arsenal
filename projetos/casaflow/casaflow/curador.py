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
        p, a = num(im.get("preco")), area(im)
        if p and a and (im.get("tipo") and im.get("cidade")):
            grupos.setdefault((im["tipo"].lower(), im["cidade"].lower(), finalidade(im)), []).append(p / a)
    return {k: (statistics.median(v), len(v)) for k, v in grupos.items() if len(v) >= MIN_COMPARAVEIS}


def nota_imovel(im, fotos, medianas):
    """fotos: lista de (nota, aprovada). Retorna (nota 0-100, motivos, alerta)."""
    motivos, alerta, nota = [], None, 0.0
    p, a = num(im.get("preco")), area(im)
    chave = ((im.get("tipo") or "").lower(), (im.get("cidade") or "").lower(), finalidade(im))
    if not p:
        motivos.append("preço não informado (sob consulta)")
    elif not a:
        nota += 20; motivos.append("sem área: preço não comparável (neutro)")
    elif chave not in medianas:
        nota += 20; motivos.append(f"menos de {MIN_COMPARAVEIS} comparáveis de {chave[0]} em {chave[1]} (neutro)")
    else:
        med, n = medianas[chave]
        rel = (p / a) / med
        dif = (1 - rel) * 100
        motivos.append(f"R$/m² {p / a:,.0f} vs mediana {med:,.0f} ({n} {chave[0]}s p/ {chave[2]} em {chave[1]}): "
                       f"{abs(dif):.0f}% {'abaixo' if dif >= 0 else 'acima'}".replace(",", "."))
        if rel < 0.5:  # bom demais para ser verdade: não premia, alerta
            alerta = "preço/m² menos da metade da mediana: conferir se não é erro de cadastro"
            nota += 20
        else:
            nota += max(0.0, min(50.0, 25 + dif))  # 25 = na média; +1 ponto por % abaixo
    boas = sorted([n for n, ok in fotos if ok], reverse=True)
    nota += min(len(boas), 8) / 8 * 15
    nota += (statistics.mean(boas[:6]) / 100 * 20) if boas else 0
    motivos.append(f"{len(boas)} fotos aprovadas de {len(fotos)}")
    completos = sum(bool(im.get(c)) for c in ("dormitorios", "banheiros", "vagas", "bairro", "descricao"))
    nota += completos / 5 * 15
    if completos < 5:
        motivos.append(f"ficha com {5 - completos} campo(s) faltando")
    return round(nota, 1), motivos, alerta
