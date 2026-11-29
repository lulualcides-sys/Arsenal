"""Fase 4 — operador do Android: enxerga a tela, encontra elementos, toca, digita, rola, verifica e se recupera.

Estratégia (do mais confiável ao menos confiável):
 1. Árvore de interface do Android (uiautomator dump): texto/descrição + coordenadas exatas.
 2. Modelo de visão no Ollama localizando o elemento na captura de tela (plano B).
Cada passo é verificado; se falhar, tenta recuperar (voltar, rolar) antes de desistir.
"""
import re, time, random
import xml.etree.ElementTree as ET
from dataclasses import dataclass


@dataclass
class No:
    texto: str
    desc: str
    rid: str
    classe: str
    clicavel: bool
    x1: int
    y1: int
    x2: int
    y2: int
    marcavel: bool = False
    marcado: bool = False

    @property
    def centro(self):
        return (self.x1 + self.x2) // 2, (self.y1 + self.y2) // 2

    def rotulo(self):
        return f"{self.texto} {self.desc} {self.rid}".strip()


def ler_arvore(xml):
    nos = []
    raiz = ET.fromstring(xml)
    for n in raiz.iter("node"):
        m = re.match(r"\[(\d+),(\d+)\]\[(\d+),(\d+)\]", n.get("bounds", ""))
        if not m:
            continue
        nos.append(No(n.get("text", ""), n.get("content-desc", ""), n.get("resource-id", ""), n.get("class", ""),
                      n.get("clickable") == "true", *map(int, m.groups()),
                      n.get("checkable") == "true", n.get("checked") == "true"))
    return nos


class FalhaOperacao(Exception):
    pass


class Operador:
    def __init__(self, adb, ollama=None, log=lambda m, n="info": None, pausa=(0.8, 2.0)):
        self.adb, self.ollama, self.log, self.pausa = adb, ollama, log, pausa
        self.tela = adb.tamanho_tela() if hasattr(adb, "tamanho_tela") else (1080, 2400)

    def _respirar(self):
        a, b = self.pausa
        if b > 0:
            time.sleep(random.uniform(a, b))  # ritmo humano; evita rajadas

    # ---------- percepção ----------
    def observar(self):
        return ler_arvore(self.adb.dump_ui())

    def achar(self, padrao, nos=None, editavel=False, sem_campos=False):
        """editavel: prefere campos de texto. sem_campos: ignora campos de texto (o que o usuário digitou
        não é prova de nada). Por padrão, botões vêm antes de campos com o mesmo texto."""
        rx = re.compile(padrao, re.I)
        nos = nos if nos is not None else self.observar()
        cands = [n for n in nos if rx.search(n.rotulo()) and n.x2 > n.x1 and n.y2 > n.y1 and 0 <= n.y1 < self.tela[1]]
        campo = lambda n: "EditText" in n.classe
        if sem_campos:
            cands = [n for n in cands if not campo(n)]
        cands.sort(key=lambda n: ((not campo(n)) if editavel else campo(n), not n.clicavel, n.y1))
        return cands[0] if cands else None

    def localizar_visual(self, descricao):
        if not self.ollama:
            return None
        png = self.adb.screenshot()
        r = self.ollama.ver(png, f"Na captura de tela de um celular, onde está: {descricao}? Responda JSON "
                                 '{"achou": true|false, "x": 0..1, "y": 0..1} com coordenadas normalizadas do centro.')
        if r.get("achou") and 0 <= float(r.get("x", -1)) <= 1 and 0 <= float(r.get("y", -1)) <= 1:
            return int(float(r["x"]) * self.tela[0]), int(float(r["y"]) * self.tela[1])
        return None

    # ---------- ações verificadas ----------
    def esperar(self, padrao, timeout=15, editavel=False, sem_campos=False):
        fim = time.time() + timeout
        while True:
            self.adb.kill.check()
            n = self.achar(padrao, editavel=editavel, sem_campos=sem_campos)
            if n or time.time() > fim:
                return n
            time.sleep(0.5)

    def esperar_sumir(self, padrao, timeout=10):
        fim = time.time() + timeout
        while time.time() < fim:
            self.adb.kill.check()
            if not self.achar(padrao):
                return True
            time.sleep(0.5)
        return False

    def tocar(self, padrao, descricao_visual=None, timeout=10, rolar=True):
        n = self.esperar(padrao, timeout)
        if not n and rolar:
            for _ in range(4):
                self.rolar()
                n = self.achar(padrao)
                if n:
                    break
        if n:
            self.adb.tap(*n.centro)
            self.log(f"toque em '{n.rotulo()[:40]}'")
        else:
            xy = self.localizar_visual(descricao_visual or padrao)
            if not xy:
                if self.achar(FB["bloqueio"]):  # a tela mudou para verificação/limite da Meta
                    raise FalhaOperacao("A Meta exibiu verificação/limite: parado para intervenção humana (não contornamos)")
                raise FalhaOperacao(f"elemento não encontrado: {padrao}")
            self.adb.tap(*xy)
            self.log(f"toque visual em {descricao_visual or padrao} {xy}", "aviso")
        self._respirar()

    def digitar_em(self, padrao, texto):
        n = self.esperar(padrao, 10, editavel=True)
        if not n or "EditText" not in n.classe:
            campos = [c for c in self.observar() if "EditText" in c.classe]
            n = campos[0] if len(campos) == 1 else n  # o campo pode estar com texto antigo
        if not n:
            raise FalhaOperacao(f"campo não encontrado: {padrao}")
        self.adb.tap(*n.centro)
        if "EditText" in n.classe and n.texto and not re.search(padrao, n.texto, re.I):
            self.adb.limpar_campo(len(n.texto))
        self.adb.texto(texto)
        self._respirar()

    def rolar(self, para_baixo=True):
        w, h = self.tela
        y1, y2 = (int(h * .75), int(h * .3)) if para_baixo else (int(h * .3), int(h * .75))
        self.adb.swipe(w // 2, y1, w // 2, y2, 400)
        time.sleep(0.4)

    def voltar(self):
        self.adb.tecla(4)
        time.sleep(0.5)


# Textos da interface (pt-BR). O app muda com versões; ajuste aqui, sem tocar na lógica.
FB = {
    "pacote": "com.facebook.katana",
    "busca": r"^Pesquisar|Search",
    "campo_busca": r"Pesquisar|Search",
    "aba_grupos": r"^Grupos$|^Groups$",
    "escrever": r"Escreva algo|Write something|Crie uma publica",
    "campo_post": r"Escreva algo|Write something|Crie uma publica|O que você",
    "foto": r"Foto/v[íi]deo|Photo/video|^Foto$",
    "galeria_item": r"Foto|Imagem|Photo|Image",
    "avancar_galeria": r"^Conclu[íi]do$|^Avançar$|^Done$|^Next$",
    "publicar": r"^Publicar$|^Post$",
    "bloqueio": r"captcha|verifica[çc][ãa]o de seguran|confirme que você|temporariamente bloquead|we limit how often",
}


def publicar_em_grupo(op: Operador, grupo, texto, n_fotos, ui=FB):
    """Executa a publicação. Retorna dict com resultado; nunca declara sucesso sem verificação."""
    def checar_bloqueio():
        if op.achar(ui["bloqueio"]):
            raise FalhaOperacao("A Meta exibiu verificação/limite: parado para intervenção humana (não contornamos)")

    op.adb.abrir_app(ui["pacote"])
    if not op.esperar(f"{ui['busca']}|{ui['bloqueio']}", 20):
        raise FalhaOperacao("Facebook não abriu")
    checar_bloqueio()
    op.tocar(ui["busca"], "ícone de lupa de pesquisa")
    op.digitar_em(ui["campo_busca"], grupo)
    op.adb.tecla(66)  # ENTER
    n = None
    for _ in range(5):  # resultado pode estar abaixo da dobra
        n = op.esperar(rf"^{re.escape(grupo)}$", 4, sem_campos=True)
        if n:
            break
        op.rolar()
    if not n:
        raise FalhaOperacao(f"grupo '{grupo}' não encontrado na busca")
    op.adb.tap(*n.centro); op._respirar()
    checar_bloqueio()
    op.tocar(ui["escrever"], "caixa 'Escreva algo' do grupo")
    op.digitar_em(ui["campo_post"], texto)
    if n_fotos:
        op.tocar(ui["foto"], "botão Foto/vídeo")
        nos = [n for n in op.observar() if re.search(ui["galeria_item"], n.rotulo(), re.I) and n.clicavel]
        if len(nos) < n_fotos:
            raise FalhaOperacao(f"galeria mostra {len(nos)} fotos, esperado {n_fotos}")
        for n in nos[:n_fotos]:  # as mais recentes = enviadas agora pelo Fotógrafo
            op.adb.kill.check(); op.adb.tap(*n.centro); time.sleep(0.3)
        op.tocar(ui["avancar_galeria"])
    checar_bloqueio()
    op.tocar(ui["publicar"], "botão Publicar")
    # verificação: o editor precisa fechar e o texto aparecer no feed (fora de campos de edição)
    if not op.esperar_sumir(ui["publicar"], 15):
        raise FalhaOperacao("o editor continua aberto após tocar em Publicar")
    trecho = re.escape(texto.strip().splitlines()[0][:30])
    confirmado = op.esperar(trecho, 20, sem_campos=True) is not None
    checar_bloqueio()
    return {"confirmado": confirmado, "metodo": "arvore_ui" if confirmado else None}


# ======================= MARKETPLACE: classificado de imóvel =======================
# Rótulos vistos no app (pt-BR) em 29/11/2026, a partir dos prints do usuário.
MKT = {
    "aba": r"^Marketplace$",
    "vender": r"^Vender$|^Sell$",
    "criar": r"Criar classificado|Create listing",
    "imovel": r"Im[óo]vel residencial para venda|Property for sale or rent",
    "fotos": r"Adicionar fotos|Add photos",
    "galeria_item": r"Foto|Imagem|Photo|Image",
    "galeria_ok": r"^Conclu[íi]do$|^Avançar$|^Próximo$|^Adicionar$|^Done$|^Next$",
    "categoria": r"^Im[óo]veis residenciais para venda",
    "venda": r"^Para venda$", "locacao": r"^Para (?:alugar|loca[çc][ãa]o)$",
    "tipo": r"^Tipo de propriedade",
    "quartos": r"^Quartos",
    "banheiros": r"^Banheiros",
    "preco": r"^Pre[çc]o",
    "endereco": r"^Endere[çc]o da propriedade",
    "endereco_busca": r"Endere[çc]o|Pesquis|Digite",
    "descricao": r"Descri[çc][ãa]o da propriedade",
    "m2": r"^Metros quadrados",
    "iptu": r"^Imposto Predial",
    "condominio": r"^Condom[íi]nio",
    "vagas": r"^Vagas de estacionamento",
    "avancar": r"^Avançar$|^Next$",
    "publicar": r"^Postar$|^Publicar$|^Publish$|^Post$",  # tela "Anunciar em mais locais"
    "sucesso": r"Seus classificados|classificado (?:foi )?publicado|em an[áa]lise|Ver classificado|Your listings",
}
TIPOS_FB = {  # tipo do portal -> opção do Facebook (regex); a primeira que existir é usada
    "apartamento": r"^Apartamento", "cobertura": r"^Apartamento", "flat": r"^Apartamento", "kitnet": r"^Apartamento",
    "sobrado": r"^Casa geminada|^Sobrado|^Casa$", "casa": r"^Casa$", "chácara": r"^Casa$", "chacara": r"^Casa$",
}


def _rolar_ate(op, padrao, voltas=8, editavel=False):
    """Procura descendo e, se não achar, subindo (o formulário é longo)."""
    n = op.achar(padrao, editavel=editavel)
    for sentido in (True, False):
        for _ in range(voltas):
            if n:
                return n
            op.rolar(para_baixo=sentido)
            n = op.achar(padrao, editavel=editavel)
    return n


def _preencher(op, padrao, valor, log):
    if valor in (None, ""):
        return False
    n = _rolar_ate(op, padrao)
    if not n:
        log(f"campo opcional não encontrado: {padrao}", "aviso"); return False
    op.adb.tap(*n.centro); op._respirar()
    op.adb.texto(str(valor)); op._respirar()
    return True


def _escolher(op, padrao_campo, padrao_opcao, log):
    n = _rolar_ate(op, padrao_campo)
    if not n:
        log(f"lista não encontrada: {padrao_campo}", "aviso"); return False
    op.adb.tap(*n.centro); op._respirar()
    o = op.esperar(padrao_opcao, 6, sem_campos=True)
    if not o:
        op.voltar(); log(f"opção '{padrao_opcao}' não existe em {padrao_campo}", "aviso"); return False
    op.adb.tap(*o.centro); op._respirar()
    return True


def publicar_marketplace(op: Operador, d, n_fotos, grupos=(), ui=MKT, log=lambda m, n="info": None):
    """d: tipo, quartos, banheiros, preco, local, descricao, m2, iptu, condominio, vagas (strings; None = pula).
    Só preenche com dados do portal. Retorna {'confirmado': bool, 'metodo': str|None}."""
    def checar_bloqueio():
        if op.achar(FB["bloqueio"]):
            raise FalhaOperacao("A Meta exibiu verificação/limite: parado para intervenção humana (não contornamos)")

    op.adb.abrir_app(FB["pacote"])
    if not op.esperar(f"{ui['aba']}|{FB['bloqueio']}", 20):
        raise FalhaOperacao("Facebook não abriu")
    checar_bloqueio()
    op.tocar(ui["aba"], "ícone da loja (Marketplace) na barra superior")
    op.tocar(ui["vender"], "botão Vender")
    op.tocar(ui["criar"], "botão azul Criar classificado")
    op.tocar(ui["imovel"], "opção Imóvel residencial para venda ou locação")
    checar_bloqueio()

    # fotos primeiro (topo do formulário)
    if n_fotos:
        op.tocar(ui["fotos"], "botão Adicionar fotos")
        nos = [n for n in op.observar() if re.search(ui["galeria_item"], n.rotulo(), re.I) and n.clicavel]
        if len(nos) < n_fotos:
            raise FalhaOperacao(f"galeria mostra {len(nos)} fotos, esperado {n_fotos}")
        for n in nos[:n_fotos]:  # mais recentes = as enviadas agora, na ordem da curadoria
            op.adb.kill.check(); op.adb.tap(*n.centro); time.sleep(0.3)
        op.tocar(ui["galeria_ok"])
        if not op.esperar(ui["tipo"], 15):
            raise FalhaOperacao("formulário não voltou após escolher as fotos")

    # campos na ordem da tela, de cima para baixo
    fin = ui["locacao"] if "loca" in (d.get("finalidade") or "").lower() else ui["venda"]
    if not _escolher(op, ui["categoria"], fin, log):
        raise FalhaOperacao("não consegui escolher 'Para venda/locação'")
    tipo_rx = TIPOS_FB.get((d.get("tipo") or "").lower(), r"^Casa$")
    _escolher(op, ui["tipo"], tipo_rx, log)
    _preencher(op, ui["quartos"], d.get("quartos"), log)
    _preencher(op, ui["banheiros"], d.get("banheiros"), log)
    if d.get("preco") and not _preencher(op, ui["preco"], d["preco"], log):
        log("sem campo de preço neste formulário: o preço segue na descrição", "aviso")
    if d.get("local"):
        n = _rolar_ate(op, ui["endereco"])
        if n:
            op.adb.tap(*n.centro); op._respirar()
            campo = op.esperar(ui["endereco_busca"], 8, editavel=True)
            if campo and "EditText" in campo.classe:
                op.adb.tap(*campo.centro)
            op.adb.texto(d["local"]); time.sleep(2)
            cidade = d["local"].split(",")[0].strip()
            nos = [x for x in op.observar() if x.clicavel and "EditText" not in x.classe
                   and re.search(re.escape(cidade), x.rotulo(), re.I)]
            if nos:
                op.adb.tap(*nos[0].centro); op._respirar()
            else:
                op.voltar(); log(f"endereço '{d['local']}' sem sugestão; seguiu sem endereço", "aviso")
    if not _preencher(op, ui["descricao"], d.get("descricao"), log):
        raise FalhaOperacao("campo de descrição não encontrado")
    _preencher(op, ui["m2"], d.get("m2"), log)
    _preencher(op, ui["iptu"], d.get("iptu"), log)
    _preencher(op, ui["condominio"], d.get("condominio"), log)
    if d.get("vagas"):
        _escolher(op, ui["vagas"], rf"^{re.escape(str(d['vagas']))}\b", log)
    checar_bloqueio()

    op.tocar(ui["avancar"], "botão Avançar no canto superior direito", rolar=False)
    if not op.esperar(ui["publicar"], 15, sem_campos=True):
        faltando = [n.rotulo() for n in op.observar() if re.search(r"obrigat|required|insira|informe", n.rotulo(), re.I)]
        raise FalhaOperacao("não chegou na tela de publicar" + (f": {faltando[:2]}" if faltando else ""))
    checar_bloqueio()

    # tela final: marcar Marketplace + grupos (só toca no que ainda não está marcado)
    marcados, nao_achados = [], []
    for nome in ["Marketplace"] + list(grupos):
        rx = "^" + r"\s+".join(map(re.escape, nome.split())) + "$"  # o app às vezes tem espaços duplos no nome
        n = _rolar_ate(op, rx)
        if not n:
            nao_achados.append(nome); continue
        if not _marcado(op.observar(), n):
            op.adb.tap(*n.centro); op._respirar()
        n2 = op.achar(rx)
        if n2 and _marcado(op.observar(), n2):
            marcados.append(nome)
        else:
            nao_achados.append(nome)
    if "Marketplace" not in marcados:
        raise FalhaOperacao("não consegui marcar o Marketplace na tela de publicar")
    if nao_achados:
        log(f"grupos não encontrados/marcados: {', '.join(nao_achados)}", "aviso")
    pub = _rolar_ate(op, ui["publicar"])
    op.adb.tap(*pub.centro); op._respirar()
    if not op.esperar_sumir(ui["publicar"], 20):
        raise FalhaOperacao("a tela de publicar continua aberta")
    checar_bloqueio()
    ok = op.esperar(ui["sucesso"], 20, sem_campos=True) is not None
    return {"confirmado": ok, "metodo": "arvore_ui" if ok else None, "grupos": [m for m in marcados if m != "Marketplace"],
            "grupos_faltando": nao_achados}


def _marcado(nos, alvo):
    """Caixa de seleção na mesma linha do rótulo (o app separa texto e checkbox)."""
    cy = alvo.centro[1]
    linha = [n for n in nos if n.marcavel and n.y1 <= cy <= n.y2]
    return any(n.marcado for n in linha) or alvo.marcado
