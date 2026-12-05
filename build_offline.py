"""Gera um HTML autocontido em JS, com as artes referenciadas no checkout."""
import argparse
from hashlib import sha256
from pathlib import Path
import re
from tempfile import NamedTemporaryFile

ROOT = Path(__file__).resolve().parent
MARKER = '<script type="module" src="./app.mjs"></script>'
MODULES = ("subclass-catalog.mjs", "class-progression.mjs", "rules.mjs", "class-stories.mjs", "warlock-patron-stories.mjs", "class-art.mjs", "origin-lore.mjs", "character-pdf.mjs", "app.mjs")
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


def write_html(out, html):
    if out.exists() and out.read_text(encoding="utf-8") == html:
        return

    tmp = NamedTemporaryFile(dir=out.parent, suffix=".tmp", delete=False)
    temp_path = Path(tmp.name)
    try:
        with tmp:
            tmp.write(html.encode("utf-8"))
        temp_path.replace(out)
    finally:
        temp_path.unlink(missing_ok=True)


def write_bundle(out, project=ROOT):
    html, js = bundle(project)
    write_html(out, html)
    return js


def write_versioned_bundle(directory, project=ROOT):
    html, _ = bundle(project)
    version = sha256(html.encode("utf-8")).hexdigest()[:16]
    directory.mkdir(parents=True, exist_ok=True)
    out = directory / f"Ficha Rapida 5e - {version}.html"
    write_html(out, html)
    return out


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="arquivo HTML de saída")
    write_bundle(parser.parse_args().output)
