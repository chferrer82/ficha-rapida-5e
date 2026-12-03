"""Gera um HTML autocontido em JS, com as artes referenciadas no checkout."""
import argparse
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
MARKER = '<script type="module" src="./app.mjs"></script>'
MODULES = ("rules.mjs", "class-stories.mjs", "class-art.mjs", "origin-lore.mjs", "app.mjs")
IMPORT = re.compile(r"""^import\s*\{[^}]+\}\s*from\s*['"]\./([^'"]+)['"]\s*;[ \t]*$""", re.M)
EXPORT = re.compile(r"^export\s+(?=const |function )", re.M)


def bundle(project=ROOT):
    html = (project / "index.html").read_text(encoding="utf-8-sig")
    if html.count(MARKER) != 1:
        raise ValueError("Módulo principal não encontrado no HTML.")
    modules = []
    resolved = set()
    for name in MODULES:
        js = (project / name).read_text(encoding="utf-8-sig")
        for dependency in IMPORT.findall(js):
            if dependency not in resolved:
                raise ValueError(f"Dependência fora de ordem: {name} → {dependency}.")
        js = EXPORT.sub("", IMPORT.sub("", js))
        if re.search(r"^\s*(import|export)\b", js, re.M) or "</script" in js.lower():
            raise ValueError(f"Sintaxe de módulo não compatível com o atalho: {name}.")
        modules.append(js)
        resolved.add(name)
    js = "\n".join(modules)
    html = html.replace("<head>", f'<head><base href="{project.as_uri()}/">', 1)
    return html.replace(MARKER, '<script type="module">\n' + js + "\n</script>"), js


def write_bundle(out, project=ROOT):
    html, js = bundle(project)
    if not out.exists() or out.read_text(encoding="utf-8") != html:
        tmp = out.with_suffix(".tmp")
        tmp.write_text(html, encoding="utf-8")
        tmp.replace(out)
    return js


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="arquivo HTML de saída")
    write_bundle(parser.parse_args().output)
