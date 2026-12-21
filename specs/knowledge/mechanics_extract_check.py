"""Check the private Mechanics page copies. Run after handoff.mjs TOPIC --verify --sources DIR."""
import base64
import html
import re
import sys
from pathlib import Path

import fitz

# Working PDF alias, chapter key, first source page, last source page.
RANGES = {
    "MB": [
        ('AS', 'AS', 16, 17),
        ('spec', 'spec', 20, 20),
        ('C3a', 'C3', 1, 31),
        ('C3b', 'C3', 32, 37),
        ('C6', 'C6', 1, 18),
        ('H6a', 'H6', 1, 17),
        ('H6b', 'H6', 18, 34),
        ('H6c', 'H6', 35, 35),
        ('O', 'O', 1, 25),
        ('C', 'C', 1, 18),
        ('Cm', 'Cm', 1, 36),
        ('L1', 'L1', 1, 15),
        ('L1m', 'L1m', 1, 47),
        ('L2', 'L2', 1, 18),
        ('L2m', 'L2m', 1, 47),
    ],
    "MA": [
        ('AS', 'AS', 16, 16),
        ('C', 'C', 1, 7),
        ('C2', 'C2', 1, 25),
        ('Cm', 'Cm', 1, 14),
        ('H9', 'H9', 1, 13),
        ('L1', 'L1', 1, 4),
        ('L1m', 'L1m', 1, 13),
        ('O7', 'O7', 1, 4),
        ('spec', 'spec', 19, 19),
    ],
    "MD": [
        ('AS', 'AS', 18, 18),
        ('C', 'C', 1, 16),
        ('C4', 'C4', 1, 28),
        ('C7', 'C7', 1, 29),
        ('Cm', 'Cm', 1, 24),
        ('H12', 'H12', 1, 19),
        ('H7a', 'H7', 1, 17),
        ('H7b', 'H7', 18, 20),
        ('L1', 'L1', 1, 21),
        ('L1m', 'L1m', 1, 43),
        ('L2', 'L2', 1, 22),
        ('L2m', 'L2m', 1, 49),
        ('O24', 'O24', 1, 26),
        ('O9', 'O9', 1, 14),
        ('spec', 'spec', 21, 21),
    ],
    "ME": [
        ('C', 'C', 1, 9),
        ('C8a', 'C8', 1, 32),
        ('C8b', 'C8', 33, 57),
        ('C9', 'C9', 1, 32),
        ('Cm', 'Cm', 1, 15),
        ('H10a', 'H10', 1, 21),
        ('H10b', 'H10', 22, 28),
        ('H11a', 'H11', 1, 22),
        ('H11b', 'H11', 23, 44),
        ('L1', 'L1', 1, 41),
        ('L1m', 'L1m', 1, 108),
        ('L2', 'L2', 1, 18),
        ('L2m', 'L2m', 1, 46),
        ('O25', 'O25', 1, 34),
        ('spec', 'spec', 21, 22),
    ],
}
VISUAL = re.compile(
    r'<section id="p(\d+)"><h2>(\w+) · PDF (\d+) · <a href="([^"]+)">'
    r'Working page (\d+)</a></h2><img alt="Page (\d+)" src="data:image/png;base64,([^"]+)">'
    r'<details><summary>Search text</summary><pre>(.*?)</pre></details></section>', re.S
)
SEARCH = re.compile(
    r'^## (\w+) · source PDF (\d+) · \[working PDF page (\d+)\]\(([^)]+)\)'
    r'\n\n~~~text\n(.*?)\n~~~', re.M | re.S
)


def check(folder, topic, key):
    search = SEARCH.findall((folder / f"{topic} {key}.md").read_text(encoding="utf-8"))
    index = (folder / f"{topic} index.md").read_text(encoding="utf-8")
    rows = []
    parts = folder.glob(f"{topic} {key} pp *.html")
    for path in sorted(parts, key=lambda p: int(p.stem.split(" pp ")[1].split("–")[0])):
        body = path.read_text(encoding="utf-8")
        group = VISUAL.findall(body)
        if not group or len(group) != body.count("<img") or path.stat().st_size >= 10_000_000:
            raise ValueError(path.name)
        if path.name != f"{topic} {key} pp {int(group[0][0]):02}–{int(group[-1][0]):02}.html":
            raise ValueError("Incorrect range in " + path.name)
        rows.extend(group)
    pos = 0
    for alias, source, first, last in RANGES[topic]:
        if source != key:
            continue
        with fitz.open(folder / (alias + ".pdf")) as doc:
            if len(doc) != last - first + 1:
                raise ValueError(alias + " length")
            for local, page in enumerate(doc, 1):
                number = str(first + local - 1)
                anchor, title, label, url, offset, alt, png, text = rows[pos]
                if (anchor, title, label, offset, alt) != (number, key, number, str(local), number):
                    raise ValueError(f"{key} {number} page order")
                link = url.split("#")[0]
                if url != f"{link}#page={local}" or f"[{alias}.pdf]({link})" not in index:
                    raise ValueError(f"{key} {number} link")
                if search[pos] != (key, number, str(local), url, html.unescape(text)):
                    raise ValueError(f"{key} {number} search block")
                scale = 1500 / page.rect.height
                original = page.get_pixmap(matrix=fitz.Matrix(scale, scale))
                copy = fitz.Pixmap(base64.b64decode(png, validate=True))
                if (original.width, original.height, original.samples) != (copy.width, copy.height, copy.samples):
                    raise ValueError(f"{key} {number} image")
                pos += 1
    if pos != len(rows) or pos != len(search):
        raise ValueError(key + " unexpected pages")
    return pos


def printed_rows(folder, pack, scheme):
    """Read export positions directly from the numbered left margin and total lines."""
    alias = pack + ("m" if scheme else "")
    starts, totals, reports = [], [], {}
    report_section = False
    pattern = r"\[(\d+)\]" if scheme and pack != "C" else r"Total\s+(\d+)\s+mark"
    with fitz.open(folder / (alias + ".pdf")) as doc:
        for number, page in enumerate(doc, 1):
            body = page.get_text()
            report_section |= "Examiner reports" in body
            for x, _, _, _, word, *_ in page.get_text("words"):
                if x >= 80 or not re.fullmatch(r"\d+\.", word):
                    continue
                item = int(word[:-1])
                if report_section:
                    if item in reports:
                        raise ValueError(f"{alias} duplicate report {item}")
                    reports[item] = str(number)
                else:
                    starts.append((item, number))
            if not report_section:
                totals.extend((number, total) for total in re.findall(pattern, body))

    if len(starts) != len(totals) or any(i < 1 or i > len(starts) for i in reports):
        raise ValueError(alias + " numbering or totals")
    result = {}
    for index, ((n, first), (last, marks)) in enumerate(zip(starts, totals), 1):
        if n != index or last < first:
            raise ValueError(f"{alias} {n} order")
        pages = str(first) if first == last else f"{first}–{last}"
        result[f"{pack}-{n}"] = (pages, marks, reports.get(n, "—"))
    return result


def table(path):
    return [[s.strip() for s in line.strip("|").split("|")]
            for line in path.read_text(encoding="utf-8").splitlines()
            if re.match(r"^\| (?:C|L[12])-\d+ ", line)]


def exams(folder, topic):
    counts = {"MA": [20, 13], "MB": [34, 40, 37], "MD": [28, 32, 30], "ME": [16, 60, 32]}
    questions, schemes = {}, {}
    for key, size in zip(("C", "L1", "L2"), counts[topic]):
        for scheme, results in [(False, questions), (True, schemes)]:
            printed = printed_rows(folder, key, scheme)
            if len(printed) != size:
                raise ValueError(key + " entry count")
            results.update(printed)
    rows = table(folder / f"{topic} exam inventory.md")
    if [row[0] for row in rows] != list(questions):
        raise ValueError("Exam coverage")
    for item, q, _, marks, total, ms, score, report in rows:
        if questions[item][:2] != (q, total) or schemes[item] != (ms, score, report):
            raise ValueError(item + " locator or printed total")
        if marks != "—" and sum(map(int, marks.split("+"))) != int(total):
            raise ValueError(item + " allocations")
        expected = ("9", "6") if (topic, item) == ("MD", "C-16") else (total, total)
        if (total, score) != expected:
            raise ValueError(item + " printed totals")
    return rows


def scheme_screen(folder, topic, pack, rows):
    """Compare mark-column codes with search text. This cannot decide alternative routes."""
    alias = pack + "m"
    observed = {}
    current = None
    with fitz.open(folder / (alias + ".pdf")) as doc:
        for page in doc:
            if "Examiner reports" in page.get_text():
                break
            words = sorted(page.get_text("words"), key=lambda w: (round(w[1]/4), w[0]))
            heads = [(y, int(w[:-1])) for x, y, _, _, w, *_ in words
                     if x < 80 and re.fullmatch(r"\d+\.", w)]
            for x, y, _, _, word, *_ in words:
                if y > page.rect.height - 43:
                    continue
                in_column = 290 <= round(x) <= 420 if pack == "C" else round(x) > 417
                if not in_column:
                    continue
                item = next((n for h, n in reversed(heads) if y >= h-11), current)
                if item:
                    observed.setdefault(item, []).append(word)
            if heads:
                current = heads[-1][1]
    source = (folder / f"{topic} {alias}.md").read_text(encoding="utf-8")
    text = "\n".join(group[-1] for group in SEARCH.findall(source)).split("Examiner reports")[0]
    pattern = r"Total\s+\d+\s+mark" if pack == "C" else r"\[\d+\]"
    blocks = re.split(pattern, text)[:-1]
    if len(blocks) != len(rows):
        raise ValueError(alias + " search totals")
    code = re.compile(r"\*?d?[MBARPEbm]([1-5])(?:,[0-2](?:,0)?)?(?:f\.t\.|ft|F)?")

    def tokens(words):
        return [(match[0], "(" in w, int(match[1])) for w in words for match in code.finditer(w)]

    different, unresolved = [], []
    for n, (block, row) in enumerate(zip(blocks, rows), 1):
        pdf = tokens(observed.get(n, []))
        md = tokens(word for line in block.splitlines()
                    for word in (line[54:78] if pack == "C" else line[62:]).split())
        if not pdf or md != pdf:
            different.append(n)
        if sum(value for _, bracket, value in pdf if not bracket) != int(row[6]):
            unresolved.append(n)
    print(alias, len(rows), "entries. Check code extraction", different,
          "and unbracketed sums", unresolved)


def lookup(topic, rows):
    directory, = (Path(__file__).parent / "mechanics").glob(topic + "-*")
    draft = (directory / "draft.md").read_text(encoding="utf-8")
    mapped = table(directory / "exam-lookup.md")
    if len(mapped) != len(rows):
        raise ValueError("Mapping coverage")
    for original, entry in zip(rows, mapped):
        item, q, _, parts, total, ms, score, report = original
        allocation = total if parts == "—" else parts
        if score != total:
            allocation += f" (scheme prints {score})"
        key, reasoning, demand, *fields = entry
        if key != item or fields != [q, ms, allocation, report]:
            raise ValueError(item + " lookup")
        if not demand or f"**{reasoning} ·" not in draft:
            raise ValueError(item + " reasoning reference")


if __name__ == "__main__":
    topic, directory, *options = sys.argv[1:]
    if options not in ([], ["--lookup"]):
        raise SystemExit("Supply TOPIC DIR [--lookup]")
    folder = Path(directory)
    keys = dict.fromkeys(part[1] for part in RANGES[topic])
    inventory = exams(folder, topic)
    print(len(inventory), "exam rows checked")
    for pack in dict.fromkeys(row[0].split("-")[0] for row in inventory):
        scheme_screen(folder, topic, pack, [r for r in inventory if r[0].startswith(pack + "-")])
    if options:
        lookup(topic, inventory)
        print("Lookup references matched. Task meaning needs a reader.")
    print(sum(check(folder, topic, k) for k in keys),
          "page images, links and search blocks matched. Search text accuracy requires a reader.")
