"""Assemble index.html à partir des fichiers de src/. Usage : python3 build.py"""
import json
from pathlib import Path

SRC = Path(__file__).parent / "src"
lire = lambda nom: (SRC / nom).read_text(encoding="utf-8")

villes = json.dumps(json.loads(lire("villes.json")), ensure_ascii=False, separators=(",", ":"))
calcul = lire("calcul.js").replace("@@VILLES@@", villes)
page = lire("page.html").replace("@@CALC@@", calcul).replace("@@RULES@@", lire("regles.html"))
(SRC.parent / "index.html").write_text(page, encoding="utf-8")
