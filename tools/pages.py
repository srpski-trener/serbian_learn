"""Site registry: which pages exist, which are hand-written and which are generated.

Every new page must be registered here, otherwise tools/build.py and tools/check.py
do not know about it (check.py reports any *.html in the repo root that is missing here).
"""

# key -> quiz page. key is the localStorage prefix ("<key>-progress") and the id used in
# index.html TOPICS (k:), pravila.html sections (#<key>) and build-ucebnik.js (Q map).
QUIZZES = {
    "biti": "biti-quiz.html",
    "glagoli": "glagoli-quiz.html",
    "se": "se-quiz.html",
    "padezi": "padezi-quiz.html",
    "imenice": "imenice-quiz.html",
    "rod": "rod-quiz.html",
    "obrasci": "obrasci-quiz.html",
    "red": "red-quiz.html",
    "pisanje": "pisanje-quiz.html",
    "brojevi": "brojevi-quiz.html",
    "futur": "futur-quiz.html",
    "perfekat": "perfekat-quiz.html",
}
MIX = "mix-quiz.html"  # all quizzes mixed, generated

# Edited by hand directly in the repo root (they are the source of truth).
# biti-quiz.html is also the ENGINE TEMPLATE for every generated quiz.
HANDWRITTEN = [
    "index.html",
    "biti-quiz.html",
    "glagoli-quiz.html",
    "recnik.html",
    "padezi.html",
    "padezi-tablica.html",
    "ai.html",  # settings for «Спросить ИИ» (Gemini key + model, connection test)
    "sync.html",  # settings for Firebase cloud sync (progress, dictionary, theme, AI prefs)
]

# Written by the builders in tools/src. Never edit these by hand: the next build overwrites them.
GENERATED = {
    "se-quiz.html": "build-quizzes.js",
    "padezi-quiz.html": "build-quizzes.js",
    "imenice-quiz.html": "build-quizzes.js",
    "rod-quiz.html": "build-quizzes.js",
    "obrasci-quiz.html": "build-quizzes.js",
    "red-quiz.html": "build-quizzes.js",
    "pisanje-quiz.html": "build-quizzes.js",
    "brojevi-quiz.html": "build-quizzes.js",
    "futur-quiz.html": "build-quizzes.js",
    "perfekat-quiz.html": "build-quizzes.js",
    "mix-quiz.html": "build-quizzes.js",
    "pravila.html": "build-pravila.js",
    "ucebnik.html": "build-ucebnik.js",
    "gramatika.html": "build-gramatika.js",
}

# Builders run in this order (pravila reads the quiz pages that build-quizzes writes).
BUILDERS = ["build-quizzes.js", "build-pravila.js", "build-ucebnik.js", "build-gramatika.js"]

# Pages that carry a copy of the shared word list LEX and the STRESS map (must stay identical).
LEX_PAGES = ["biti-quiz.html", "glagoli-quiz.html", "recnik.html"] + sorted(
    p for p, b in GENERATED.items() if b == "build-quizzes.js")

# Pages the builders and the bundle work with in "unwrapped" form (see build.py).
WRAPPED = [p for p in HANDWRITTEN + list(GENERATED) if p not in ("index.html", "padezi.html", "padezi-tablica.html", "ai.html", "sync.html")]

ALL_PAGES = HANDWRITTEN + list(GENERATED)
