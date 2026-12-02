"""Atualiza o índice de cenas que existem no checkout; nunca cria arte."""
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "assets/portraits/classes"
keys = [p.relative_to(ART).with_suffix("").as_posix() for p in ART.glob("*/*.webp")]
for key in keys:
    if not re.fullmatch(r"[a-zA-Z0-9-]+/[a-zA-Z0-9-]+-(masculino|feminino)", key):
        raise ValueError(f"Nome de cena inválido: {key}")
source = ("// Gerado por tools/index_class_art.py. A ausência de uma cena é explícita na interface.\n"
          f"export const classArtKeys=Object.freeze({json.dumps(sorted(keys), indent=2)});\n")
(ROOT / "class-art.mjs").write_text(source, encoding="utf-8", newline="\n")
print(f"{len(keys)} cenas indexadas.")
