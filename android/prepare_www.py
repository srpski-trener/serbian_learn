# Копирует страницы сайта в assets/www и делает шрифты Alegreya локальными (работает без интернета).
import sys, os, re, shutil, glob, urllib.request
repo, out, cache = sys.argv[1], sys.argv[2], sys.argv[3]
shutil.rmtree(out, ignore_errors=True); os.makedirs(out + "/fonts")
FONT_URL = "https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;500;700&family=Alegreya:wght@600;700&family=JetBrains+Mono:wght@500&display=swap"
os.makedirs(cache, exist_ok=True)
css_cache = os.path.join(cache, "fonts.css")
UA = {"User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36"}
if not os.path.exists(css_cache):
    css = urllib.request.urlopen(urllib.request.Request(FONT_URL, headers=UA)).read().decode()
    def dl(m):
        url = m.group(1); fn = re.sub(r"[^A-Za-z0-9._-]", "_", url.split("/s/")[-1])
        p = os.path.join(cache, fn)
        if not os.path.exists(p):
            open(p, "wb").write(urllib.request.urlopen(urllib.request.Request(url, headers=UA)).read())
        return "url(" + fn + ")"
    css = re.sub(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", dl, css)
    open(css_cache, "w").write(css)
for f in glob.glob(cache + "/*"):
    shutil.copy(f, out + "/fonts/")
pages = sorted(glob.glob(repo + "/*.html")) + sorted(glob.glob(repo + "/*.js"))  # все страницы и скрипты из корня сайта
for p in pages:
    s = open(p, encoding="utf-8").read()
    s = re.sub(r'<link rel="preconnect" href="https://fonts\.(googleapis|gstatic)\.com"[^>]*>\s*', "", s)
    s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?[^"]*">', '<link rel="stylesheet" href="fonts/fonts.css">', s)
    open(os.path.join(out, os.path.basename(p)), "w", encoding="utf-8").write(s)
left = [os.path.basename(p) for p in pages if "fonts.googleapis.com/css2" in open(os.path.join(out, os.path.basename(p)), encoding="utf-8").read()]
print("pages:", len(pages), "fonts:", len(os.listdir(out + "/fonts")), "left online font links:", left)
