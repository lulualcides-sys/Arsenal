"""Controle Android via ADB + visão via Ollama. Toda ação passa por KillSwitch.check()."""
import subprocess, shutil, threading, base64, json, urllib.request, time, re


class Interrompido(Exception):
    pass


class KillSwitch:
    """INTERROMPER IMEDIATAMENTE: bloqueia qualquer nova ação no celular até reset explícito."""
    def __init__(self):
        self._stop = threading.Event()
        self._pausa = threading.Event()

    def interromper(self): self._stop.set()
    def resetar(self): self._stop.clear(); self._pausa.clear()
    def pausar(self): self._pausa.set()
    def continuar(self): self._pausa.clear()
    @property
    def parado(self): return self._stop.is_set()
    @property
    def pausado(self): return self._pausa.is_set()

    def check(self):
        while self._pausa.is_set() and not self._stop.is_set():
            time.sleep(0.2)
        if self._stop.is_set():
            raise Interrompido("interrupção imediata acionada")


class ADB:
    def __init__(self, kill: KillSwitch, serial=None, on_acao=None):
        self.kill, self.serial, self.on_acao = kill, serial, on_acao or (lambda *a: None)
        from pathlib import Path
        import sys
        local = Path(__file__).resolve().parent.parent / "ferramentas" / "platform-tools" / ("adb.exe" if sys.platform == "win32" else "adb")
        self.bin = str(local) if local.exists() else shutil.which("adb")  # o instalar.bat baixa em ferramentas/

    def _cmd(self, *args, binary=False, timeout=20):
        if not self.bin:
            raise RuntimeError("adb não encontrado no PATH")
        base = [self.bin] + (["-s", self.serial] if self.serial else [])
        r = subprocess.run(base + list(args), capture_output=True, timeout=timeout)
        if r.returncode != 0:
            raise RuntimeError(r.stderr.decode(errors="replace").strip() or "adb falhou")
        return r.stdout if binary else r.stdout.decode(errors="replace")

    def status(self):
        if not self.bin:
            return {"adb": False, "dispositivo": None, "estado": "adb ausente"}
        try:
            linhas = self._cmd("devices").strip().splitlines()[1:]
            devs = [l.split("\t") for l in linhas if "\t" in l]
            ok = [d for d in devs if d[1] == "device"]
            if ok:
                return {"adb": True, "dispositivo": ok[0][0], "estado": "conectado"}
            if devs:
                return {"adb": True, "dispositivo": devs[0][0], "estado": devs[0][1]}  # unauthorized/offline
            return {"adb": True, "dispositivo": None, "estado": "sem dispositivo USB"}
        except Exception as e:
            return {"adb": True, "dispositivo": None, "estado": f"erro: {e}"}

    # --- ações (cada uma checa o kill switch ANTES de executar) ---
    def screenshot(self):
        self.kill.check(); self.on_acao("observando")
        return self._cmd("exec-out", "screencap", "-p", binary=True)

    def tap(self, x, y):
        self.kill.check(); self.on_acao("tocando")
        self._cmd("shell", "input", "tap", str(int(x)), str(int(y)))

    def swipe(self, x1, y1, x2, y2, ms=300):
        self.kill.check(); self.on_acao("rolando")
        self._cmd("shell", "input", "swipe", *map(str, map(int, (x1, y1, x2, y2, ms))))

    def texto(self, s):
        """`input text` não aceita acentos/emoji; para texto original fiel usamos o clipboard via ADBKeyboard
        se instalado, senão escapamos ASCII e avisamos."""
        self.kill.check(); self.on_acao("digitando")
        if re.search(r"[^\x20-\x7e]", s):
            try:
                self._cmd("shell", "am", "broadcast", "-a", "ADB_INPUT_B64", "--es", "msg",
                          base64.b64encode(s.encode()).decode())
                return
            except RuntimeError:
                raise RuntimeError("Texto com acentos exige o app ADBKeyboard (open source) ativo como teclado")
        self._cmd("shell", "input", "text", s.replace(" ", "%s").replace("'", "\\'"))

    ADB_IME = "com.android.adbkeyboard/.AdbIME"

    from contextlib import contextmanager

    @contextmanager
    def teclado_automacao(self):
        """Liga o ADBKeyboard só durante a publicação e SEMPRE devolve o teclado original do usuário
        (inclusive em erro ou INTERROMPER): um teclado vê o que é digitado, então não fica ativo à toa."""
        anterior = None
        try:
            anterior = self._cmd("shell", "settings", "get", "secure", "default_input_method").strip()
            if anterior != self.ADB_IME:
                self._cmd("shell", "ime", "enable", self.ADB_IME)
                self._cmd("shell", "ime", "set", self.ADB_IME)
            yield
        finally:
            if anterior and anterior != self.ADB_IME and anterior != "null":
                try:
                    self._cmd("shell", "ime", "set", anterior)  # sem kill.check: restaurar é obrigatório
                except Exception:
                    pass

    def limpar_campo(self, n):
        self.kill.check(); self.on_acao("digitando")
        self._cmd("shell", "input", "keyevent", "123", *(["67"] * min(int(n) + 5, 500)))  # fim + apagar

    def tecla(self, code):
        self.kill.check(); self._cmd("shell", "input", "keyevent", str(code))

    def dump_ui(self):
        """Árvore de interface com texto e coordenadas de cada elemento (leitura, sem agir)."""
        self.kill.check(); self.on_acao("observando")
        self._cmd("shell", "uiautomator", "dump", "/sdcard/casaflow_ui.xml", timeout=30)
        return self._cmd("exec-out", "cat", "/sdcard/casaflow_ui.xml")

    def tamanho_tela(self, padrao=(1080, 2400)):
        try:
            out = self._cmd("shell", "wm", "size")
            m = re.findall(r"(\d+)x(\d+)", out)
            return tuple(map(int, m[-1])) if m else padrao  # último = override, se houver
        except Exception:
            return padrao

    def abrir_app(self, pacote):
        self.kill.check(); self.on_acao("abrindo app")
        self._cmd("shell", "monkey", "-p", pacote, "-c", "android.intent.category.LAUNCHER", "1")

    def limpar_fotos(self, destino="/sdcard/Pictures/CasaFlow"):
        self.kill.check()
        self._cmd("shell", "rm", "-rf", destino)

    def enviar_fotos(self, caminhos, destino="/sdcard/Pictures/CasaFlow"):
        self.kill.check(); self.on_acao("carregando imagens")
        self._cmd("shell", "mkdir", "-p", destino)
        for c in caminhos:
            self.kill.check()
            self._cmd("push", str(c), destino + "/", timeout=120)
        self._cmd("shell", "am", "broadcast", "-a", "android.intent.action.MEDIA_SCANNER_SCAN_FILE",
                  "-d", f"file://{destino}")


class Ollama:
    def __init__(self, url="http://127.0.0.1:11434", modelo="qwen2.5vl:7b"):
        self.url, self.modelo = url.rstrip("/"), modelo

    def status(self):
        try:
            with urllib.request.urlopen(self.url + "/api/tags", timeout=3) as r:
                modelos = [m["name"] for m in json.load(r).get("models", [])]
            try:
                with urllib.request.urlopen(self.url + "/api/ps", timeout=3) as r:
                    carregados = [m["name"] for m in json.load(r).get("models", [])]
            except Exception:
                carregados = []
            return {"online": True, "modelos": modelos, "carregado": carregados,
                    "modelo_configurado": self.modelo, "modelo_disponivel": self.modelo in modelos}
        except Exception as e:
            return {"online": False, "erro": str(e), "modelo_configurado": self.modelo}

    def _post(self, rota, corpo, timeout=180):
        req = urllib.request.Request(self.url + rota, json.dumps(corpo).encode(), {"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read()

    def garantir_modelo(self, log=print):
        """Baixa o modelo se faltar (fase 3). Retorna True se disponível."""
        st = self.status()
        if not st.get("online"):
            log(f"Ollama offline: {st.get('erro')}"); return False
        if st["modelo_disponivel"]:
            return True
        log(f"baixando {self.modelo} (pode levar minutos)…")
        self._post("/api/pull", {"model": self.modelo, "stream": False}, timeout=7200)
        return self.status().get("modelo_disponivel", False)

    def descarregar(self):
        """Libera a VRAM (a RTX 2060 tem 6 GB) quando não há publicação em andamento."""
        try:
            self._post("/api/generate", {"model": self.modelo, "keep_alive": 0}, timeout=30)
        except Exception:
            pass

    def ver(self, png_bytes, pergunta):
        """Pergunta ao modelo multimodal. Pede JSON estrito; quem chama valida."""
        body = json.dumps({"model": self.modelo, "prompt": pergunta, "stream": False, "format": "json",
                           "images": [base64.b64encode(png_bytes).decode()],
                           "options": {"temperature": 0}, "keep_alive": "5m"}).encode()
        req = urllib.request.Request(self.url + "/api/generate", body, {"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=180) as r:
            return json.loads(json.load(r)["response"])
