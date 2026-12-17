#!/usr/bin/env python3
"""Собрать Android-приложение (APK) из сайта: WebView, весь сайт внутри, работает без интернета.

    python3 tools/build_apk.py                      # -> dist/srpski-trener-<версия>.apk
    python3 tools/build_apk.py --test               # + проверка страниц из APK в Chromium (нужен Playwright)

Нужно: Python 3 + Pillow, JDK 17+ и инструменты Android — ИЛИ Android SDK (ANDROID_HOME: build-tools + platforms/android-34),
ИЛИ пакеты Ubuntu/Debian: `sudo apt install aapt dalvik-exchange zipalign apksigner` (aapt даёт aapt2).
Gradle и Android Studio не нужны. Подробно: skills/serbian-android-apk/SKILL.md.

Версия берётся из android/AndroidManifest.xml (versionName / versionCode); перед новой раздачей увеличь обе.
Ключ подписи: переменная SRPSKI_KEYSTORE или android/.cache/srpski-trener.keystore. В git не коммитится.
Подписывать ВСЕ версии одним и тем же ключом, иначе телефон не обновит приложение поверх старого.
"""
import argparse, glob, os, re, shutil, subprocess, sys, urllib.request, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AND = ROOT / "android"
CACHE = AND / ".cache"
W = CACHE / "work"
API = 34
ANDROID_JAR_URL = f"https://raw.githubusercontent.com/Sable/android-platforms/master/android-{API}/android.jar"
KS_PASS, KS_ALIAS = "srpski-trener", "srpski"


def run(cmd, **kw):
    print("  $", " ".join(str(c) for c in cmd))
    subprocess.run([str(c) for c in cmd], check=True, **kw)


def sdk_dirs():
    for v in ("ANDROID_HOME", "ANDROID_SDK_ROOT"):
        if os.environ.get(v):
            yield Path(os.environ[v])
    yield Path.home() / "Android" / "Sdk"
    yield Path.home() / "Library" / "Android" / "sdk"
    if os.environ.get("LOCALAPPDATA"):
        yield Path(os.environ["LOCALAPPDATA"]) / "Android" / "Sdk"


def find_tool(*names):
    """Сначала build-tools из Android SDK (самая новая версия), потом PATH."""
    for sdk in sdk_dirs():
        for bt in sorted(glob.glob(str(sdk / "build-tools" / "*")), reverse=True):
            for n in names:
                for ext in ("", ".bat", ".exe"):
                    p = Path(bt) / (n + ext)
                    if p.exists():
                        return str(p)
    for n in names:
        if shutil.which(n):
            return shutil.which(n)
    return None


def android_jar():
    for sdk in sdk_dirs():
        p = sdk / "platforms" / f"android-{API}" / "android.jar"
        if p.exists():
            return p
    p = CACHE / f"android-{API}.jar"
    if not p.exists():
        print(f"== android.jar (API {API}) нет в Android SDK, скачиваю копию из SDK: {ANDROID_JAR_URL}")
        CACHE.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(ANDROID_JAR_URL, p)
    return p


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", help="куда положить apk (по умолчанию dist/srpski-trener-<версия>.apk)")
    ap.add_argument("--test", action="store_true", help="после сборки открыть страницы из APK в Chromium (Playwright)")
    a = ap.parse_args()

    manifest = (AND / "AndroidManifest.xml").read_text(encoding="utf-8")
    vname = re.search(r'android:versionName="([^"]+)"', manifest).group(1)
    vcode = re.search(r'android:versionCode="(\d+)"', manifest).group(1)
    out = Path(a.out) if a.out else ROOT / "dist" / f"srpski-trener-{vname}.apk"

    tools = {
        "aapt2": find_tool("aapt2"),
        "dex": find_tool("d8") or find_tool("dalvik-exchange", "dx"),
        "zipalign": find_tool("zipalign"),
        "apksigner": find_tool("apksigner"),
        "javac": shutil.which("javac"),
        "keytool": shutil.which("keytool"),
    }
    missing = [k for k, v in tools.items() if not v]
    if missing:
        sys.exit("Не найдены: " + ", ".join(missing) + ".\nПоставь Android SDK build-tools или "
                 "`sudo apt install aapt dalvik-exchange zipalign apksigner openjdk-17-jdk-headless`.")
    try:
        import PIL  # noqa: F401
    except ImportError:
        sys.exit("Нужен Pillow для иконки: pip install pillow (или apt install python3-pil)")
    jar = android_jar()

    print(f"== Srpski trener {vname} (versionCode {vcode})")
    shutil.rmtree(W, ignore_errors=True)
    for d in ("res", "compiled", "classes", "dex"):
        (W / d).mkdir(parents=True)

    print("== 1. Сайт -> assets/www (шрифты локально)")
    run([sys.executable, AND / "prepare_www.py", ROOT, W / "assets" / "www", CACHE / "fonts"])

    print("== 2. Ресурсы, иконка, манифест")
    shutil.copytree(AND / "res", W / "res", dirs_exist_ok=True)
    run([sys.executable, AND / "make_icons.py", W / "res"])
    run([tools["aapt2"], "compile", "--dir", W / "res", "-o", W / "compiled" / "res.zip"])
    run([tools["aapt2"], "link", "-o", W / "base.apk", "-I", jar, "--manifest", AND / "AndroidManifest.xml",
         "--min-sdk-version", "24", "--target-sdk-version", str(API), "-A", W / "assets", W / "compiled" / "res.zip"])

    print("== 3. Java -> classes.dex")
    srcs = [str(p) for p in (AND / "src").rglob("*.java")]
    run([tools["javac"], "-nowarn", "--release", "8", "-cp", jar, "-d", W / "classes"] + srcs)
    classes = [str(p) for p in (W / "classes").rglob("*.class")]
    if Path(tools["dex"]).name.startswith("d8"):
        run([tools["dex"], "--release", "--min-api", "24", "--lib", jar, "--output", W / "dex"] + classes)
    else:
        run([tools["dex"], "--dex", "--min-sdk-version=24", f"--output={W / 'dex' / 'classes.dex'}", W / "classes"])
    with zipfile.ZipFile(W / "base.apk", "a") as z:
        z.write(W / "dex" / "classes.dex", "classes.dex")

    print("== 4. Выравнивание и подпись")
    ks = Path(os.environ.get("SRPSKI_KEYSTORE", CACHE / "srpski-trener.keystore"))
    if not ks.exists():
        print(f"!! Ключа подписи нет, создаю новый: {ks}\n"
              "!! Телефон с уже установленным приложением НЕ обновит его этим ключом (придётся удалять, прогресс пропадёт).\n"
              "!! Если старый ключ есть у владельца — положи его по этому пути или задай SRPSKI_KEYSTORE.")
        ks.parent.mkdir(parents=True, exist_ok=True)
        run([tools["keytool"], "-genkeypair", "-keystore", ks, "-storepass", KS_PASS, "-keypass", KS_PASS,
             "-alias", KS_ALIAS, "-keyalg", "RSA", "-keysize", "2048", "-validity", "10000", "-dname", "CN=Srpski trener"],
            stdout=subprocess.DEVNULL)
    out.parent.mkdir(parents=True, exist_ok=True)
    run([tools["zipalign"], "-f", "-p", "4", W / "base.apk", W / "aligned.apk"])
    run([tools["apksigner"], "sign", "--ks", ks, "--ks-pass", f"pass:{KS_PASS}", "--key-pass", f"pass:{KS_PASS}",
         "--ks-key-alias", KS_ALIAS, "--min-sdk-version", "24", "--out", out, W / "aligned.apk"])
    run([tools["apksigner"], "verify", out])
    print(f"== Готово: {out} ({out.stat().st_size // 1024} КБ)")

    if a.test:
        print("== 5. Проверка страниц из APK (Chromium, без интернета)")
        run(["node", AND / "smoke_test.js", W / "assets" / "www", CACHE / "shots"])
        print(f"   скриншоты: {CACHE / 'shots'}")


if __name__ == "__main__":
    main()
