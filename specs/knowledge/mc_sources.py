"""Read private Poppler extracts and emit only checksums. See MC review.md."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

root = Path(__file__).resolve().parent
mc = root / "mechanics/MC-work-energy-and-power"
private = Path(sys.argv[1])
locator = subprocess.check_output([sys.executable, root / "mc_inventory.py", private])
if locator != (mc / "index.md").read_bytes():
    raise ValueError("Regenerated MC locator differs from index.md")


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()


def scheme(key):
    return subprocess.check_output(
        ["pdftotext", "-layout", private / (key + "m.pdf"), "-"]
    ).decode()


schemes = {name: scheme(name) for name in ("C", "L1", "L2")}
credits = []
start = 0
for total in re.finditer(r"Total\s+(\d+)\s+marks?", schemes["C"]):
    block = schemes["C"][start:total.start()]
    start = total.end()
    # Do not count commentary such as "provided both M1 marks ...".
    codes = re.findall(r"\b([MABRE])1(F?)\b(?! marks)", block)
    if len(codes) != int(total[1]):
        raise ValueError(f"Inspect C-{len(credits)+1} credit columns")
    credits.append(" ".join(kind + ft for kind, ft in codes))

# Validate the printed numbering independently of total marks. Some reports
# are absent and several paragraphs continue on the following page.
report_starts = {}
pages = {}
for series, count, first in (("C", 54, 40), ("L1", 44, 63), ("L2", 40, 61)):
    marker = re.compile(r"^[ \t]*(\d+)\.\s", re.M)
    questions = subprocess.check_output(
        ["pdftotext", "-layout", private / (series + ".pdf"), "-"]
    ).decode()
    expected = list(range(1, count + 1))
    if list(map(int, marker.findall(questions.replace("\f", "\n")))) != expected:
        raise ValueError(f"Check question numbering for {series}")
    found = []
    for page, raw in enumerate(schemes[series].split("\f"), 1):
        if page < first or not raw.strip():
            continue
        pages[f"{series}:{page}"] = digest(" ".join(raw.split()))
        for number in marker.findall(raw):
            found.append(int(number))
            report_starts[f"{series}-{number}"] = page
    if series == "C":
        expected = list(range(1, 26)) + list(range(40, 49))
    if found != expected:
        raise ValueError(f"Check examiner report coverage for {series}")


for line in (mc / "reports.md").read_text().splitlines():
    if not re.match(r"^\| (C|L1|L2)-", line):
        continue
    key, location, _ = [c.strip() for c in line.split("|")[1:-1]]
    series = key.split("-")[0]
    ends = list(map(int, location.split("–")))
    if report_starts.get(key) != ends[0] or ends[-1] < ends[0]:
        raise ValueError(f"Check examiner report location for {key}")
    if f"{series}:{ends[-1]}" not in pages:
        raise ValueError(f"Invalid last page for {key}")

print(json.dumps({"credits": digest("\n".join(credits)), "pages": pages}))
