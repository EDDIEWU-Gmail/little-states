"""Verify the static gallery and the offline release bundle."""
import csv
import io
import json
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET
from zipfile import BadZipFile, ZipFile

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
ASSETS = DIST / "assets"
FORMATS = {
    "svg": "svg",
    "png": "png",
    "animated-svg": "svg",
    "animated-webp": "webp",
    "animated-gif": "gif",
}
NOTICE_FILES = {
    "LICENSE-CODE.txt": ROOT / "LICENSE",
    "LICENSE.txt": ASSETS / "LICENSE.txt",
    "ATTRIBUTION.md": ASSETS / "ATTRIBUTION.md",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_svg(path):
    source = path.read_text(encoding="utf-8")
    svg = ET.fromstring(source)
    require(svg.get("viewBox") == "0 0 192 108", f"Unexpected viewBox: {path.name}")
    allowed = {"svg", "title", "desc", "g", "style", "animate", "path", "circle", "rect",
               "line", "polygon", "polyline", "ellipse"}
    for node in svg.iter():
        require(node.tag.split("}")[-1] in allowed, f"Unexpected SVG element in {path.name}")
        for attribute in node.attrib:
            key = attribute.split("}")[-1].lower()
            require(key != "href" and not key.startswith("on"), f"Unexpected attribute in {path.name}")
    require(not re.search(r"@import|url\s*\(", source, re.I), f"External reference in {path.name}")
    if path.parent.name == "animated-svg":
        require("prefers-reduced-motion" in source, f"Missing still fallback in {path.name}")
    return source


def verify(bundle_path=ASSETS / 'little-states-complete.zip'):
    catalog = json.loads((DIST / "catalog.json").read_text(encoding="utf-8"))
    states = catalog["states"]
    ids = [state["id"] for state in states]
    require(ids and len(ids) == len(set(ids)), "Catalog must have distinct scene IDs.")
    require(all(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", scene) for scene in ids),
            "Catalog IDs must be lowercase ASCII names with hyphens.")
    require([state["number"] for state in states] == [f"{i:02d}" for i in range(1, len(states) + 1)],
            "Scene numbers must be consecutive in catalog order.")

    require({"no-documents", "no-search-results", "today-complete", "timer-paused"} <= set(ids),
            "Missing artwork used in examples or covers.")
    for item in states:
        require(all(isinstance(item.get(k), str) and item[k].strip()
                    for k in ("name", "scenario", "category", "product", "en", "descriptionEn")),
                f"Missing catalog text for {item['id']}")
    with ZipFile(bundle_path) as bundle:
        members = bundle.namelist()
        roots = {member.split("/", 1)[0] for member in members if "/" in member}
        require(len(roots) == 1 and len(set(members)) == len(members),
                "Bundle must have one root directory and no duplicate entries.")
        prefix = roots.pop() + "/"
        require(bundle.testzip() is None, "Bundle has a corrupt ZIP member.")
        require(json.loads(bundle.read(prefix + "catalog.json")) == catalog,
                "Catalog in the ZIP differs from the gallery catalog.")
        for filename, source in NOTICE_FILES.items():
            require(bundle.read(prefix + filename) == source.read_bytes(),
                    f"Bundle notice is out of date: {filename}")

        for name, local in (("README.md", "docs/offline.md"), ("cover.gif", "docs/cover.gif")):
            require(bundle.read(prefix + name) == (ROOT / local).read_bytes(), f"Outdated file: {name}")
        rows = csv.DictReader(io.StringIO(bundle.read(prefix + "index.csv").decode("utf-8-sig")))
        fields = ["number", "id", "en", "descriptionEn", "name", "category", "product", "scenario", "action"]
        require([list(row.values()) for row in rows] == [[item[k] for k in fields] for item in states],
                "Bundle CSV differs from the catalog.")
        offline = bundle.read(prefix + "index.html").decode("utf-8")
        web = (DIST / "index.html").read_text(encoding="utf-8")
        for page in (web, offline):
            require('<html lang="en"' in page and 'id="language"' in page and '>中文</button>' in page,
                    "Expected an English gallery with a Chinese language switch.")
        require('data-t="downloadIndex">Download index' in offline and 'data-t="downloadAll"' not in offline,
                "Offline download button must point to the CSV index.")
        listing = re.search(r'<script id="catalog-data" type="application/json">(.*?)</script>', offline)
        require(listing is not None, "Offline gallery is missing its embedded catalog.")
        require(json.loads(listing[1]) == catalog, "Offline gallery catalog differs from the web gallery.")
        svg_data = re.search(r'<script id="svg-data" type="application/json">(.*?)</script>', offline)
        require(svg_data is not None, "Offline SVG data missing.")
        svgs = json.loads(svg_data[1])
        require('data-asset-root="."' in offline and 'href="index.csv"' in offline,
                "Offline paths missing.")
        require(len(svgs) == 4 * len(states), "Unexpected offline SVG count.")
        for name in ("contact-sheet-dark.png", "contact-sheet-light.png", "cover.gif", "cover.webp"):
            require(bundle.getinfo(prefix + name).file_size > 0, f"Missing preview: {name}")
        for filename in ("app.js", "style.css", "favicon.svg", "social.png"):
            require(bundle.read(prefix + filename) == (DIST / filename).read_bytes(),
                    f"Offline gallery file differs from the web gallery: {filename}")

        for theme in ("light", "dark"):
            for folder, extension in FORMATS.items():
                relative_folder = f"{theme}/{folder}/"
                expected = {f"{scene}.{extension}" for scene in ids}
                actual = {file.name for file in (ASSETS / relative_folder).glob(f"*.{extension}")}
                require(actual == expected,
                        f"{relative_folder} missing {sorted(expected - actual)}, extra {sorted(actual - expected)}")
                for filename in sorted(expected):
                    relative = relative_folder + filename
                    if extension == "svg":
                        require(svgs.get("./" + relative) == check_svg(ASSETS / relative),
                                f"Offline copy source differs: {relative}")
                    require((ASSETS / relative).read_bytes() == bundle.read(prefix + relative),
                            f"Bundle asset differs from the gallery: {relative}")

    print(f"Verified {len(states)} scenarios, {len(states) * len(FORMATS) * 2} assets, and all bundled notices.")


if __name__ == "__main__":
    try:
        verify()
    except (BadZipFile, KeyError, OSError, ValueError, ET.ParseError) as error:
        sys.exit(f"Release check failed: {error}")
