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

pages = {}
for line in (mc / "reports.md").read_text().splitlines():
    if not re.match(r"^\| (C|L1|L2)-", line):
        continue
    key, location, _ = [c.strip() for c in line.split("|")[1:-1]]
    series = key.split("-")[0]
    ends = list(map(int, location.split("–")))
    for p in range(ends[0], ends[-1] + 1):
        raw = schemes[series].split("\f")[p-1]
        pages[f"{series}:{p}"] = digest(" ".join(raw.split()))

print(json.dumps({"credits": digest("\n".join(credits)), "pages": pages}))
