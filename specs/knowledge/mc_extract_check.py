"""Compare the private MC page files with the source PDFs. Requires PyMuPDF."""
import base64
import html
import re
import sys
from pathlib import Path

import fitz

folder = Path(sys.argv[1])
ranges = {
    "AS": (17, 18), "spec": (20, 21), "C1": (1, 23), "C5": (1, 28),
    "H5": (1, 29), "H8": (1, 26), "O": (1, 20),
    "C": (1, 25), "Cm": (1, 48), "L1": (1, 21), "L1m": (1, 70),
    "L2": (1, 20), "L2m": (1, 67),
}
visual = re.compile(
    r'<section id="p(\d+)"><h2>(\w+) · PDF (\d+) · <a href="([^"]+)">'
    r'Working page (\d+)</a></h2><img src="data:image/png;base64,([^"]+)">'
    r'<details><summary>[^<]*</summary><pre>(.*?)</pre></details></section>', re.S
)
search = re.compile(
    r"^## (\w+) · source PDF (\d+) · \[working PDF page (\d+)\]\(([^)]+)\)"
    r"\n\n~~~text\n(.*?)\n~~~", re.S | re.M
)


def check(key, first, last):
    expected = list(range(first, last + 1))
    markdown, = folder.rglob(f"MC {key} - *.md")
    blocks = search.findall(markdown.read_text(encoding="utf-8"))
    if [int(row[1]) for row in blocks] != expected:
        raise ValueError(f"{key} search headings")
    seen = []
    with fitz.open(folder / f"{key}.pdf") as source:
        if first == 1 and len(source) != last:
            raise ValueError(f"{key} source length")
        for file in sorted(folder.rglob(f"MC {key} pp *.html")):
            if file.stat().st_size >= 10_000_000:
                raise ValueError(file.name)
            body = file.read_text(encoding="utf-8")
            rows = visual.findall(body)
            if not rows or len(rows) != body.count("<img"):
                raise ValueError(file.name)
            if file.name != f"MC {key} pp {int(rows[0][0]):02}–{int(rows[-1][0]):02}.html":
                raise ValueError(f"{key} file range")
            for anchor, title, number, url, local, image, text in rows:
                page = int(number)
                seen.append(page)
                original = source[page - 1]
                scale = 1500 / original.rect.height
                pix = original.get_pixmap(matrix=fitz.Matrix(scale, scale))
                copy = fitz.Pixmap(base64.b64decode(image, validate=True))
                split = {"H5": 16, "H8": 17}.get(key, last)
                local_page = page if page <= split else page - split
                if (anchor != number or title != key or int(local) != local_page
                        or not url.endswith("#page=" + local)
                        or blocks[page - first] != (key, number, local, url, html.unescape(text))
                        or (pix.width, pix.height, pix.samples) != (copy.width, copy.height, copy.samples)):
                    raise ValueError(f"{key} page {page}")
    if seen != expected:
        raise ValueError(f"{key} visual page order or coverage")
    return len(seen)


print(sum(check(key, *bounds) for key, bounds in ranges.items()),
      "page renders and search blocks matched. OCR accuracy requires a reader.")
