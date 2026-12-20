"""Rebuild the MC locator from private PDFs. Requires Poppler and Python 3."""
import re
import subprocess
import sys
from pathlib import Path


def pages(stem):
    pdf = Path(sys.argv[1]) / (stem + ".pdf")
    return subprocess.check_output(["pdftotext", "-layout", str(pdf), "-"]).decode().split("\f")


def inventory(series):
    qp = pages(series)
    ms = pages(series + "m")
    pattern = r"Total\s+(\d+)\s+marks?" if series == "C" else r"\[(\d+)\]"
    totals = [(str(p), n) for p, page in enumerate(ms, 1)
              for n in re.findall(pattern, page, re.I)]
    if series == "L2":
        # The second Q21 is followed by Q22. Page 36 has no valid Q24 total.
        if totals[20:22] != [("30", "12"), ("32", "12")] or "equatio" not in ms[35]:
            raise ValueError("Review the L2 scheme alignment again")
        del totals[21]
        totals.insert(23, ("36*", None))
    text = "\f".join(qp)
    start = 0
    questions = list(re.finditer(r"\(Total\s+(\d+)\s+marks?\)", text, re.I))
    if not questions or len(questions) != len(totals):
        raise ValueError((series, len(questions), len(totals)))
    for i, question in enumerate(questions, 1):
        qpage = 1 + text.count("\f", 0, question.start())
        parts = re.findall(r"\((\d+)\)", text[start:question.start()]) or [question[1]]
        start = question.end()
        mpage, marks = totals[i-1]
        if (marks and marks != question[1]) or sum(map(int, parts)) != int(question[1]):
            raise ValueError((series, i, marks, parts))
        yield f"| {series}-{i} | {qpage} | {mpage} | {'+'.join(parts)} |"


print("""# MC question locator

Generated from [private extracts](evidence.md) with the [inventory script](../../mc_inventory.py). Pages locate printed totals. The star marks the defective page with question-only allocations. IDs count entries, including repeats. See [chains](chains.md) for reasoning and [scope](specification.md) for shared ownership.

| Entry | Q page | MS page | Printed split |
|---|---|---|---|""")
for key in ("C", "L1", "L2"):
    for row in inventory(key):
        print(row)
