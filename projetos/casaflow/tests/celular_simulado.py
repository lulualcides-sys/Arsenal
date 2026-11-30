"""Celular Android simulado no nível dos comandos adb. Só para testes — não é usado em produção.

Interface genérica de rede social com os mesmos rótulos pt-BR que o operador procura.
Cenários: 'normal', 'bloqueio' (tela de verificação de segurança), 'falha_publicar'
(o botão Publicar não faz nada), 'grupo_abaixo' (grupo só aparece após rolar)."""
import base64, html
from casaflow.android import ADB

W, H = 1080, 2400


class CelularSimulado:
    def __init__(self, cenario="normal", fotos_galeria=0):
        self.cenario, self.tela, self.foco = cenario, "home", None
        self.campos = {"busca": "", "post": ""}
        self.galeria = fotos_galeria
        self.selecionadas = set()
        self.publicados = []  # (grupo, texto, n_fotos)
        self.grupo = None
        self.rolagem = 0
        self.cmds = []
        self.ime = "com.samsung.android.honeyboard/.service.HoneyBoardService"  # teclado do usuário
        self.trocas_ime = []

    # ----- elementos de cada tela: (texto, desc, classe, clicável, bounds, ação) -----
    def elementos(self):
        E = lambda t, b, a=None, cls="android.widget.Button", d="": (t, d, cls, a is not None, b, a)
        if self.cenario == "bloqueio" and self.tela != "home":
            return [E("Confirme que você é humano", (60, 800, 1020, 900))]
        t = self.tela
        if t == "home":
            return [E("", (0, 0, W, H), None, "android.widget.FrameLayout")]
        if t == "feed":
            return [E("", (40, 80, 160, 200), "abrir_busca", d="Pesquisar"), E("Grupos", (200, 80, 400, 200), None)]
        if t == "busca":
            r = [E(self.campos["busca"] or "Pesquisar no Facebook", (40, 80, 1040, 200), "foco_busca", "android.widget.EditText")]
            if self.campos["busca"].endswith("\n"):
                y = 300 + (2300 if self.cenario == "grupo_abaixo" and self.rolagem == 0 else 0)
                nome = self.campos["busca"].strip()
                if y < H:
                    r.append(E(nome, (40, y, 1040, y + 150), "abrir_grupo"))
                r.append(E("Outro grupo qualquer", (40, 500, 1040, 650), None))
            return r
        if t == "grupo":
            r = [E(self.grupo, (40, 80, 1040, 200), None, "android.widget.TextView"),
                 E("Escreva algo...", (40, 300, 1040, 420), "abrir_editor")]
            for i, (g, tx, n) in enumerate(reversed([p for p in self.publicados if p[0] == self.grupo])):
                r.append(E(tx.splitlines()[0], (40, 500 + i * 300, 1040, 700 + i * 300), None, "android.widget.TextView"))
            return r
        if t == "editor":
            return [E(self.campos["post"] or "Escreva algo...", (40, 200, 1040, 900), "foco_post", "android.widget.EditText"),
                    E("Foto/vídeo", (40, 1000, 500, 1100), "abrir_galeria"),
                    E("Publicar", (800, 60, 1040, 160), "publicar")]
        if t == "galeria":
            r = [E("Concluído", (800, 60, 1040, 160), "fechar_galeria")]
            for i in range(self.galeria):
                x, y = 40 + (i % 3) * 340, 300 + (i // 3) * 340
                r.append(E("", (x, y, x + 320, y + 320), f"foto:{i}", "android.widget.ImageView", d=f"Foto {i + 1}"))
            return r
        return []

    def dump(self):
        nos = []
        for t, d, cls, cl, (x1, y1, x2, y2), _ in self.elementos():
            nos.append(f'<node text="{html.escape(t)}" content-desc="{html.escape(d)}" resource-id="" class="{cls}" '
                       f'clickable="{str(cl).lower()}" bounds="[{x1},{y1}][{x2},{y2}]" />')
        return f'<?xml version="1.0"?><hierarchy rotation="0">{"".join(nos)}</hierarchy>'

    def tap(self, x, y):
        for *_, (x1, y1, x2, y2), acao in reversed(self.elementos()):
            if acao and x1 <= x <= x2 and y1 <= y <= y2:
                return self._agir(acao)

    def _agir(self, a):
        if a == "abrir_busca": self.tela, self.foco = "busca", "busca"
        elif a == "foco_busca": self.foco = "busca"
        elif a == "abrir_grupo": self.grupo, self.tela = self.campos["busca"].strip(), "grupo"
        elif a == "abrir_editor": self.tela, self.foco, self.campos["post"], self.selecionadas = "editor", "post", "", set()
        elif a == "foco_post": self.foco = "post"
        elif a == "abrir_galeria": self.tela = "galeria"
        elif a.startswith("foto:"): self.selecionadas ^= {int(a[5:])}
        elif a == "fechar_galeria": self.tela = "editor"
        elif a == "publicar":
            if self.cenario == "falha_publicar":
                return
            self.publicados.append((self.grupo, self.campos["post"], len(self.selecionadas)))
            self.tela = "grupo"

    def digitar(self, s):
        if self.foco:
            self.campos[self.foco] += s

    def tecla(self, k):
        if k == "67" and self.foco:
            self.campos[self.foco] = self.campos[self.foco][:-1]
        elif k == "66":
            self.digitar("\n")
        elif k == "4":
            self.tela = {"editor": "grupo", "galeria": "editor", "grupo": "busca", "busca": "feed"}.get(self.tela, "home")


class ADBSimulado(ADB):
    """ADB real (mesmos métodos de produção) com o binário trocado pelo celular simulado."""
    def __init__(self, kill, cel):
        super().__init__(kill)
        self.cel, self.bin = cel, "adb-simulado"

    def _cmd(self, *a, binary=False, timeout=20):
        c = self.cel
        c.cmds.append(a)
        if a[:3] == ("shell", "input", "tap"): c.tap(int(a[3]), int(a[4]))
        elif a[:3] == ("shell", "input", "text"): c.digitar(a[3].replace("%s", " "))
        elif a[:3] == ("shell", "input", "keyevent"):
            for k in a[3:]: c.tecla(k)
        elif a[:3] == ("shell", "input", "swipe"): c.rolagem += 1
        elif a[:2] == ("shell", "am") and "ADB_INPUT_B64" in a:
            if c.ime == "com.android.adbkeyboard/.AdbIME":  # como no real: sem o teclado ativo, nada é digitado
                c.digitar(base64.b64decode(a[-1]).decode())
        elif a[:4] == ("shell", "settings", "get", "secure"): return c.ime
        elif a[:3] == ("shell", "ime", "set"): c.ime = a[3]; c.trocas_ime.append(a[3])
        elif a[:3] == ("shell", "ime", "enable"): pass
        elif a[:2] == ("shell", "monkey"): c.tela = "feed"
        elif a[:2] == ("shell", "uiautomator"): pass
        elif a[:2] == ("exec-out", "cat"): return c.dump()
        elif a[:2] == ("exec-out", "screencap"): return b"\x89PNG-simulado-" + c.tela.encode()
        elif a[0] == "push": c.galeria += 1
        elif a[:3] == ("shell", "rm", "-rf"): c.galeria = 0
        elif a == ("shell", "wm", "size"): return f"Physical size: {W}x{H}"
        elif a == ("devices",): return "List of devices attached\nSIMULADO\tdevice\n"
        return b"" if binary else ""


class MarketplaceSimulado(CelularSimulado):
    """Fluxo real (prints do usuário, 29/11/2026): Marketplace > Vender > Criar classificado > Imóvel residencial >
    formulário longo com rolagem > Avançar > tela com Marketplace + grupos (checkbox) > Publicar.
    Cenários extras: 'sem_preco' (formulário sem campo Preço), 'grupo_inexistente'."""
    CAMPOS = ["Imóveis residenciais para venda ou locação", "Tipo de propriedade", "Quartos", "Banheiros", "Preço", "Endereço da propriedade",
              "Descrição da propriedade", "Metros quadrados", "Imposto Predial e Territorial Urbano",
              "Condomínio", "Vagas de estacionamento"]
    LISTAS = {"Imóveis residenciais para venda ou locação": ["Para venda", "Para alugar"],
              "Tipo de propriedade": ["Apartamento", "Casa", "Casa geminada", "Quarto"],
              "Vagas de estacionamento": ["0", "1", "2", "3", "4+"]}

    def __init__(self, cenario="normal", fotos_galeria=0, grupos=("Imóveis Mongaguá e Região", "Casas Litoral Sul"),
                 ja_marcados=()):
        super().__init__(cenario, fotos_galeria)
        self.valores, self.lista_aberta, self.grupos_tela = {}, None, list(grupos)
        # como no app real: Marketplace já vem marcado e o app lembra os grupos da última vez
        self.marcados = {"Marketplace": True, **{g: g in ja_marcados for g in grupos}}
        self.anuncios = []
        self.rol = 0  # deslocamento vertical do formulário

    def lista_campos(self):
        return [c for c in self.CAMPOS if not (c == "Preço" and self.cenario == "sem_preco")]

    def elementos(self):
        E = lambda t, b, a=None, cls="android.widget.Button", d="", ck=None: (t, d, cls, a is not None, b, a, ck)
        t = self.tela
        if self.cenario == "bloqueio" and t not in ("home", "feed"):
            return [E("Confirme que você é humano", (60, 800, 1020, 900))]
        if t == "feed":
            return [E("", (480, 100, 580, 180), "mkt", d="Marketplace")]
        if t == "mkt":
            return [E("Vender", (20, 290, 140, 370), "vender"), E("Para você", (200, 290, 400, 370), None)]
        if t == "venda":
            return [E("+ Criar classificado", (130, 320, 870, 400), "criar")]
        if t == "sheet":
            return [E("Um item", (130, 1530, 900, 1600), None), E("Veículo", (130, 1650, 900, 1730), None),
                    E("Imóvel residencial para venda ou locação", (130, 1780, 900, 1860), "form")]
        if t == "galeria":
            r = [E("Concluído", (800, 60, 1040, 160), "fechar_galeria")]
            for i in range(self.galeria):
                x, y = 40 + (i % 3) * 340, 300 + (i // 3) * 340
                r.append(E("", (x, y, x + 320, y + 320), f"foto:{i}", "android.widget.ImageView", d=f"Foto {i + 1}"))
            return r
        if t == "lista":
            return [E(o, (40, 400 + i * 150, 1040, 530 + i * 150), f"opcao:{o}") for i, o in enumerate(self.LISTAS[self.lista_aberta])]
        if t == "endereco":
            r = [E(self.campos_txt("end") or "Digite o endereço", (40, 200, 1040, 320), "foco_end", "android.widget.EditText")]
            if len(self.campos_txt("end")) > 3:
                r.append(E("11740-000 " + self.campos_txt("end"), (40, 400, 1040, 520), "escolhe_end"))
            return r
        if t == "form":
            r = [E("Avançar", (750, 90, 1040, 180), "avancar"), E("Adicionar fotos", (350, 430 - self.rol, 550, 580 - self.rol), "abrir_galeria")]
            for i, c in enumerate(self.lista_campos()):
                y = 850 + i * 220 - self.rol
                if 190 < y < H - 150:
                    lista = c in self.LISTAS or c.startswith("Endereço")
                    r.append(E(self.valores.get(c) or c, (30, y, 1050, y + 140), f"campo:{c}",
                               "android.widget.Button" if lista else "android.widget.EditText"))
            return r
        if t == "publicar":
            r = [E("Postar", (750, 90, 1040, 180), "publicar_mkt"), E("Anunciar em mais locais", (100, 90, 700, 180), None, "android.widget.TextView")]
            for i, g in enumerate(["Marketplace"] + self.grupos_tela):
                y = 300 + i * 160
                r.append(E(g, (40, y, 900, y + 80), f"marca:{g}", "android.widget.TextView"))
                r.append(E("Grupo Público • 9,8 mil membros", (40, y + 80, 900, y + 120), None, "android.widget.TextView"))
                r.append(E("", (920, y, 1040, y + 120), f"marca:{g}", "android.widget.CheckBox", ck=self.marcados[g]))
            return r
        if t == "sucesso":
            return [E("Seus classificados", (40, 200, 1040, 300), None, "android.widget.TextView")]
        return super().elementos()

    def campos_txt(self, k):
        return self.campos.get(k, "") if isinstance(self.campos, dict) else ""

    def dump(self):
        nos = []
        for el in self.elementos():
            t, d, cls, cl, (x1, y1, x2, y2), _ = el[:6]
            ck = el[6] if len(el) > 6 else None
            extra = f' checkable="true" checked="{str(bool(ck)).lower()}"' if ck is not None else ""
            nos.append(f'<node text="{html.escape(t)}" content-desc="{html.escape(d)}" resource-id="" class="{cls}" '
                       f'clickable="{str(cl).lower()}"{extra} bounds="[{x1},{y1}][{x2},{y2}]" />')
        return f'<?xml version="1.0"?><hierarchy rotation="0">{"".join(nos)}</hierarchy>'

    def tap(self, x, y):
        for el in reversed(self.elementos()):
            (x1, y1, x2, y2), acao = el[4], el[5]
            if acao and x1 <= x <= x2 and y1 <= y <= y2:
                return self._agir(acao)

    def _agir(self, a):
        if a == "mkt": self.tela = "mkt"
        elif a == "vender": self.tela = "venda"
        elif a == "criar": self.tela = "sheet"
        elif a == "form": self.tela, self.valores, self.rol, self.selecionadas = "form", {}, 0, set()
        elif a == "abrir_galeria": self.tela = "galeria"
        elif a.startswith("foto:"): self.selecionadas ^= {int(a[5:])}
        elif a == "fechar_galeria": self.tela = "form"
        elif a.startswith("campo:"):
            c = a[6:]
            if c in self.LISTAS: self.lista_aberta, self.tela = c, "lista"
            elif c.startswith("Endereço"): self.tela, self.foco = "endereco", "end"; self.campos["end"] = ""
            else: self.foco = c; self.valores[c] = ""
        elif a.startswith("opcao:"): self.valores[self.lista_aberta] = a[6:]; self.tela = "form"
        elif a == "foco_end": self.foco = "end"
        elif a == "escolhe_end": self.valores["Endereço da propriedade"] = "11740-000 " + self.campos["end"]; self.tela = "form"
        elif a == "avancar":
            if self.valores.get("Descrição da propriedade"): self.tela = "publicar"
        elif a.startswith("marca:"): g = a[6:]; self.marcados[g] = not self.marcados[g]
        elif a == "publicar_mkt":
            self.anuncios.append(dict(self.valores, fotos=len(self.selecionadas),
                                      destinos=[g for g, v in self.marcados.items() if v]))
            self.tela = "sucesso"

    def digitar(self, s):
        if self.foco == "end": self.campos["end"] += s
        elif self.foco: self.valores[self.foco] = self.valores.get(self.foco, "") + s

    def tecla(self, k):
        if k == "4" and self.tela in ("lista", "endereco"): self.tela = "form"
        else: super().tecla(k)


class ADBMarketplace(ADBSimulado):
    def _cmd(self, *a, binary=False, timeout=20):
        c = self.cel
        if a[:3] == ("shell", "input", "swipe") and c.tela in ("form", "publicar"):
            c.cmds.append(a)
            y1, y2 = int(a[4]), int(a[6])
            c.rol = max(0, min(1400, c.rol + (y1 - y2)))
            return ""
        if a[:2] == ("shell", "monkey"):
            c.cmds.append(a); c.tela = "feed"; return ""
        return super()._cmd(*a, binary=binary, timeout=timeout)
