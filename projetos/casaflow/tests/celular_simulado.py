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
        elif a[:2] == ("shell", "am") and "ADB_INPUT_B64" in a: c.digitar(base64.b64decode(a[-1]).decode())
        elif a[:2] == ("shell", "monkey"): c.tela = "feed"
        elif a[:2] == ("shell", "uiautomator"): pass
        elif a[:2] == ("exec-out", "cat"): return c.dump()
        elif a[:2] == ("exec-out", "screencap"): return b"\x89PNG-simulado-" + c.tela.encode()
        elif a[0] == "push": c.galeria += 1
        elif a[:3] == ("shell", "rm", "-rf"): c.galeria = 0
        elif a == ("shell", "wm", "size"): return f"Physical size: {W}x{H}"
        elif a == ("devices",): return "List of devices attached\nSIMULADO\tdevice\n"
        return b"" if binary else ""
