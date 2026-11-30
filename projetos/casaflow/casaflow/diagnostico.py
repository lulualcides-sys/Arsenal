"""Diagnóstico do ambiente: python -m casaflow.diagnostico
Verifica tudo que o CasaFlow precisa no PC e no celular e diz como corrigir cada falha. Só leitura: não toca na tela."""
import sys, shutil, subprocess, time, json, urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
OK, FALHA, AVISO = "✓", "✗", "!"
resultado = []


def item(estado, nome, detalhe="", correcao=""):
    resultado.append((estado, nome))
    print(f" {estado} {nome}" + (f" — {detalhe}" if detalhe else ""))
    if correcao and estado != OK:
        print(f"     → {correcao}")


def achar_adb():
    local = RAIZ / "ferramentas" / "platform-tools" / ("adb.exe" if sys.platform == "win32" else "adb")
    return str(local) if local.exists() else shutil.which("adb")


def sh(adb, *a, timeout=20):
    r = subprocess.run([adb, *a], capture_output=True, timeout=timeout)
    return r.returncode, r.stdout.decode(errors="replace").strip(), r.stderr.decode(errors="replace").strip()


def main():
    cfg = {"ollama_url": "http://127.0.0.1:11434", "modelo": "qwen2.5vl:7b",
           "portal": "https://realizacoesimoveismongagua.com.br/"}
    if (RAIZ / "config.json").exists():
        cfg.update(json.loads((RAIZ / "config.json").read_text(encoding="utf-8")))

    print("\n== PC ==")
    v = sys.version_info
    item(OK if v >= (3, 10) else FALHA, "Python", f"{v.major}.{v.minor}.{v.micro}", "instale Python 3.11+ em python.org")
    try:
        import PIL
        item(OK, "Pillow (avaliação de fotos)", PIL.__version__)
    except ImportError:
        item(FALHA, "Pillow (avaliação de fotos)", "não instalado", "pip install pillow")
    try:
        urllib.request.urlopen(urllib.request.Request(cfg["portal"], headers={"User-Agent": "Mozilla/5.0"}), timeout=15)
        item(OK, "Portal da imobiliária", "acessível")
    except Exception as e:
        item(FALHA, "Portal da imobiliária", str(e)[:80], "verifique a internet")
    gpu = shutil.which("nvidia-smi")
    if gpu:
        _, out, _ = sh(gpu, "--query-gpu=name,memory.total,memory.used", "--format=csv,noheader")
        item(OK, "GPU", out)
    else:
        item(AVISO, "GPU", "nvidia-smi não encontrado", "o Ollama rodará na CPU (lento); atualize o driver NVIDIA")

    print("\n== Ollama ==")
    try:
        with urllib.request.urlopen(cfg["ollama_url"] + "/api/tags", timeout=4) as r:
            modelos = [m["name"] for m in json.load(r).get("models", [])]
        item(OK, "Ollama", f"online, {len(modelos)} modelo(s)")
        item(OK if cfg["modelo"] in modelos else FALHA, f"Modelo {cfg['modelo']}",
             "baixado" if cfg["modelo"] in modelos else "não baixado", f"ollama pull {cfg['modelo']}")
    except Exception:
        item(FALHA, "Ollama", "offline", "instale em ollama.com e abra o app (ou: ollama serve)")

    print("\n== Celular ==")
    adb = achar_adb()
    if not adb:
        item(FALHA, "adb", "não encontrado", "rode instalar.bat (baixa o platform-tools oficial do Google)")
        return fim()
    item(OK, "adb", adb)
    _, out, _ = sh(adb, "devices")
    devs = [l.split("\t") for l in out.splitlines()[1:] if "\t" in l]
    if not devs:
        item(FALHA, "Conexão USB", "nenhum celular",
             "Configurações > Sobre o telefone > toque 7x em 'Número da versão'; depois Opções do desenvolvedor > Depuração USB")
        return fim()
    serial, estado = devs[0]
    if estado != "device":
        item(FALHA, "Conexão USB", estado, "desbloqueie o celular e aceite 'Permitir depuração USB' (marque 'sempre')")
        return fim()
    a = lambda *x, **k: sh(adb, "-s", serial, *x, **k)
    _, modelo, _ = a("shell", "getprop", "ro.product.model")
    _, versao, _ = a("shell", "getprop", "ro.build.version.release")
    item(OK, "Conexão USB", f"{modelo} · Android {versao}")
    _, tam, _ = a("shell", "wm", "size")
    item(OK, "Tela", tam.split(":")[-1].strip())
    _, pk, _ = a("shell", "pm", "list", "packages", "com.facebook.katana")
    item(OK if "com.facebook.katana" in pk else FALHA, "App do Facebook", "instalado" if pk else "não instalado",
         "instale o Facebook pela Play Store e faça login")
    _, pk, _ = a("shell", "pm", "list", "packages", "com.android.adbkeyboard")
    _, ime, _ = a("shell", "settings", "get", "secure", "default_input_method")
    if "adbkeyboard" not in pk:
        item(FALHA, "ADBKeyboard (acentos)", "não instalado", "rode instalar.bat com o celular conectado")
    else:
        _, lista, _ = a("shell", "ime", "list", "-a", "-s")
        if "adbkeyboard" not in lista.lower():
            item(FALHA, "ADBKeyboard (acentos)", "instalado, mas desabilitado",
                 "adb shell ime enable com.android.adbkeyboard/.AdbIME")
        else:
            item(OK, "ADBKeyboard (acentos)", f"pronto (liga só durante a publicação; teclado atual: {ime.split('/')[0]})")
    t = time.time()
    rc, _, err = a("shell", "uiautomator", "dump", "/sdcard/casaflow_ui.xml", timeout=40)
    _, xml, _ = a("exec-out", "cat", "/sdcard/casaflow_ui.xml")
    n = xml.count("<node")
    item(OK if n else FALHA, "Leitura da tela (uiautomator)", f"{n} elementos em {time.time() - t:.1f}s" if n else err[:80],
         "desbloqueie a tela; em Xiaomi ative 'Depuração USB (configurações de segurança)'")
    rc = subprocess.run([adb, "-s", serial, "exec-out", "screencap", "-p"], capture_output=True, timeout=20)
    ok = rc.stdout[:4] == b"\x89PNG"
    item(OK if ok else FALHA, "Captura de tela", f"{len(rc.stdout) // 1024} KB" if ok else "falhou",
         "desbloqueie a tela do celular")
    return fim()


def fim():
    falhas = [n for e, n in resultado if e == FALHA]
    print("\n" + ("Tudo pronto. Rode: python -m casaflow.server" if not falhas else
                  f"{len(falhas)} pendência(s): " + ", ".join(falhas)))
    return 1 if falhas else 0


if __name__ == "__main__":
    sys.exit(main())
