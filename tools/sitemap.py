"""Генерує sitemap.xml з assets/catalog.js і assets/practicum.js.

Запуск із кореня репозиторію:  py tools/sitemap.py
Запускати після кожного додавання застосунку.
"""
import re, pathlib
from xml.sax.saxutils import escape

BASE = "https://simcraftlabs.github.io/"
root = pathlib.Path(__file__).resolve().parent.parent

def entries(js):
    """(id, open, added) для кожного запису у файлі даних."""
    text = (root / js).read_text(encoding="utf-8")
    out = []
    for block in re.split(r"\n    \{\n", text)[1:]:
        g = lambda k: (re.search(r'\n\s*%s: "([^"]+)"' % k, "\n" + block) or [None, None])[1]
        if g("id") and g("open"):
            out.append((g("id"), g("open"), g("added")))
    return out

catalog, works = entries("assets/catalog.js"), entries("assets/practicum.js")
latest = max(a for _, _, a in catalog + works if a)

urls = [("", latest, "1.0"), ("practicum.html", latest, "0.9"), ("teachers.html", None, "0.5")]
for id_, open_, added in catalog:
    urls += [("material.html?id=" + id_, added, "0.8"), (open_, added, "0.7")]
for id_, open_, added in works:
    urls += [("practicum.html?id=" + id_, added, "0.8"), (open_, added, "0.7")]

seen, lines = set(), ['<?xml version="1.0" encoding="UTF-8"?>',
                      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for path, lastmod, prio in urls:
    if path in seen:
        continue
    seen.add(path)
    assert path == "" or (root / path.split("?")[0]).exists(), path
    lines.append("  <url><loc>%s</loc>%s<priority>%s</priority></url>" % (
        escape(BASE + path), "<lastmod>%s</lastmod>" % lastmod if lastmod else "", prio))
lines.append("</urlset>\n")
(root / "sitemap.xml").write_text("\n".join(lines), encoding="utf-8", newline="\n")
print("sitemap.xml:", len(seen), "адрес; каталог", len(catalog), "+ практикум", len(works))
