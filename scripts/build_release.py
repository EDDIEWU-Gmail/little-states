"""Build the offline gallery and an allowlisted GitHub source archive."""
import csv
import io
import json
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from check_release import ASSETS, DIST, FORMATS, NOTICE_FILES, ROOT, verify

OUTPUT = ROOT / ".release"
BUNDLE = ASSETS / "little-states-complete.zip"


def offline_html(catalog, svgs):
    html = (DIST / "index.html").read_text(encoding="utf-8")
    html = html.replace('data-theme="light"', 'data-theme="light" data-asset-root="."', 1)
    html = html.replace('href="assets/little-states-complete.zip"', 'href="index.csv"')
    html = html.replace('data-t="downloadAll">Download all', 'data-t="downloadIndex">Download index')
    html = html.replace('src="assets/', 'src="').replace('href="assets/', 'href="')
    html = re.sub(r'((?:href|src)="(?:style\.css|app\.js))\?[^"]+(")', r"\1\2", html)
    html = html.replace('<!-- offline-links -->', '''<a class="text-link" href="catalog.json" data-t="catalogJson">Catalog JSON</a>
        <a class="text-link" href="README.md" data-t="instructions">Usage notes</a>''')
    for key, value in [('catalog', catalog), ('svg', svgs)]:
        data = json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
        html = html.replace("</body>", f'  <script id="{key}-data" type="application/json">{data}</script>\n</body>')
    return html.encode()


def index_csv(states):
    text = io.StringIO(newline="")
    writer = csv.writer(text, quoting=csv.QUOTE_ALL)
    writer.writerow(["Number", "ID", "Title", "Description", "Title (zh)", "Category (zh)",
                     "Product (zh)", "Scenario (zh)", "Action (zh)"])
    for item in states:
        writer.writerow([item[key] for key in ("number", "id", "en", "descriptionEn", "name", "category", "product", "scenario", "action")])
    return text.getvalue().encode("utf-8-sig")


def archive(target, folder, files, check=None):
    with NamedTemporaryFile(dir=target.parent, suffix=".zip", delete=False) as temp:
        staged = Path(temp.name)
    try:
        with ZipFile(staged, "w") as output:
            for name, source in sorted(files.items()):
                data = source.read_bytes() if isinstance(source, Path) else source
                entry = ZipInfo(folder + "/" + name)
                entry.external_attr = 0o100644 << 16
                output.writestr(entry, data, ZIP_DEFLATED, compresslevel=6)
        if check:
            check(staged)
        staged.chmod(0o644)
        staged.replace(target)
    finally:
        staged.unlink(missing_ok=True)


def build():
    OUTPUT.mkdir(exist_ok=True)
    catalog = json.loads((DIST / "catalog.json").read_bytes())
    states = catalog["states"]
    previews = OUTPUT / "previews"
    files = {name: DIST / name for name in ("style.css", "app.js", "favicon.svg", "catalog.json", "social.png")}
    files.update(NOTICE_FILES)
    files.update({
        "README.md": ROOT / "docs/offline.md",
        "index.csv": index_csv(states),
        "cover.gif": ROOT / "docs/cover.gif",
        "cover.webp": previews / "cover.webp",
    })
    svgs = {}
    for theme in ("light", "dark"):
        files[f"contact-sheet-{theme}.png"] = previews / f"{theme}.png"
        for item in states:
            for folder, ext in FORMATS.items():
                name = f"{theme}/{folder}/{item['id']}.{ext}"
                files[name] = ASSETS / name
                if ext == "svg":
                    svgs["./" + name] = files[name].read_text(encoding="utf-8")
    files["index.html"] = offline_html(catalog, svgs)
    archive(BUNDLE, f"little-states-{len(states)}", files, verify)
    sources = {name: ROOT / name for name in (
        ".gitignore", "LICENSE", "README.md", "README.en.md", "README.zh-CN.md", "PUBLISHING.md",
        "DESIGN_GUIDELINES.md", "CONTRIBUTING.md", "ROADMAP.md", "CHANGELOG.md",
        "package.json", "package-lock.json",
    )}
    for pattern in (".github/**/*.md", ".github/**/*.yml", "docs/**/*.md", "docs/*.png",
                    "docs/*.gif", "scripts/*.py", "scripts/*.mjs"):
        sources.update({path.relative_to(ROOT).as_posix(): path for path in ROOT.glob(pattern)})
    for name in ("index.html", "app.js", "style.css", "favicon.svg", "catalog.json", "social.png"):
        sources["dist/" + name] = DIST / name
    for path in [BUNDLE, *files.values()]:
        if isinstance(path, Path) and ASSETS in path.parents:
            sources[path.relative_to(ROOT).as_posix()] = path
    archive(OUTPUT / "little-states-github-source.zip", "little-states", sources)


if __name__ == "__main__":
    build()
