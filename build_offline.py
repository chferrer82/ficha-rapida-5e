"""Gera um HTML autocontido em JS, com as artes referenciadas no checkout."""
import argparse
from base64 import b64encode
from hashlib import sha256
import json
from pathlib import Path
import re
from tempfile import NamedTemporaryFile

ROOT = Path(__file__).resolve().parent
MARKER = '<script type="module" src="./app.mjs"></script>'
MODULES = ("subclass-catalog.mjs", "class-progression.mjs", "rules.mjs", "class-stories.mjs", "warlock-patron-stories.mjs", "class-art.mjs", "origin-lore.mjs", "character-pdf.mjs", "pdf-preview.mjs", "sheet-public-key.mjs", "sheet-code.mjs", "app.mjs")
IMPORT = re.compile(r"""^import\s*\{[^}]+\}\s*from\s*['"]\./([^'"]+)['"]\s*;[ \t]*$""", re.M)
EXPORT = re.compile(r"^export\s+(?=const |(?:async )?function )", re.M)


def bundle(project=ROOT, portrait_cache=None):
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
    head = f'<head><base href="{project.as_uri()}/">'
    if portrait_cache is not None:
        head += f'<meta name="pdf-portrait-cache" content="{portrait_cache.as_uri()}/">'
    html = html.replace("<head>", head, 1)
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


def cache_pdf_portraits(project, directory):
    portraits = project / "assets" / "portraits"
    sources = (
        ("image/webp", (portraits / "classes").glob("*/*.webp")),
        ("image/webp", (portraits / "races-hd").glob("*.webp")),
        ("image/webp", (portraits / "subraces").glob("*.webp")),
        ("image/webp", (portraits / "subclasses").glob("*/*/*.webp")),
        ("image/png", (portraits / "races").glob("*.png")),
    )
    for mime, images in sources:
        for source in images:
            relative = source.relative_to(project).as_posix()
            target = directory / (relative + ".js")
            if target.is_file() and target.stat().st_mtime_ns >= source.stat().st_mtime_ns:
                continue
            data = b64encode(source.read_bytes()).decode("ascii")
            target.parent.mkdir(parents=True, exist_ok=True)
            script = (
                "globalThis.fichaPdfPortraits ??= {};\n"
                f"globalThis.fichaPdfPortraits[{json.dumps(relative)}] = "
                f'"data:{mime};base64,{data}";\n'
            )
            write_html(target, script)


def write_bundle(out, project=ROOT):
    portraits = out.resolve().parent / "retratos-pdf"
    html, js = bundle(project, portraits)
    cache_pdf_portraits(project, portraits)
    write_html(out, html)
    return js


def write_versioned_bundle(directory, project=ROOT):
    portraits = directory.resolve().parent / "retratos-pdf"
    html, _ = bundle(project, portraits)
    cache_pdf_portraits(project, portraits)
    version = sha256(html.encode("utf-8")).hexdigest()[:16]
    directory.mkdir(parents=True, exist_ok=True)
    out = directory / f"Ficha Rapida 5e - {version}.html"
    write_html(out, html)
    return out


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="arquivo HTML de saída")
    write_bundle(parser.parse_args().output)
