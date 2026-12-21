"""Run after handoff.mjs TOPIC --verify --sources DIR. Requires PyMuPDF 1.26.6."""
import re
import sys
from pathlib import Path

import fitz

import mechanics_extract_check as pages

# Reuse the existing visual and search checks with Decision source ranges.
# Tuples give the working alias, original chapter key and inclusive PDF positions.
RANGES = {'DA': [('AS', 'AS', 21, 21),
        ('C', 'C', 1, 19),
        ('C1', 'C1', 1, 27),
        ('Cm', 'Cm', 1, 24),
        ('H1', 'H1', 1, 21),
        ('L1', 'L1', 1, 37),
        ('L1m', 'L1m', 1, 59),
        ('O12', 'O12', 1, 15),
        ('O28', 'O28', 1, 9),
        ('spec', 'spec', 26, 27)],
 'DB': [('AS', 'AS', 21, 22),
        ('C', 'C', 1, 22),
        ('C2', 'C2', 1, 28),
        ('Cm', 'Cm', 1, 24),
        ('H2a', 'H2', 1, 18),
        ('H2b', 'H2', 19, 21),
        ('L1', 'L1', 1, 60),
        ('L1m', 'L1m', 1, 96),
        ('L2', 'L2', 1, 50),
        ('L2m', 'L2m', 1, 68),
        ('O12', 'O12', 1, 32),
        ('spec', 'spec', 27, 27)],
 'DC': [('AS', 'AS', 22, 22),
        ('C', 'C', 1, 21),
        ('C3', 'C3', 1, 21),
        ('Cm', 'Cm', 1, 18),
        ('H5', 'H5', 1, 15),
        ('L1', 'L1', 1, 63),
        ('L1m', 'L1m', 1, 73),
        ('O12', 'O12', 1, 7),
        ('O28', 'O28', 1, 14),
        ('spec', 'spec', 28, 28)],
 'DD': [('AS', 'AS', 22, 22),
        ('C', 'C', 1, 22),
        ('C4', 'C4', 1, 29),
        ('Cm', 'Cm', 1, 24),
        ('H3', 'H3', 1, 15),
        ('L1', 'L1', 1, 62),
        ('L1m', 'L1m', 1, 125),
        ('L2', 'L2', 1, 37),
        ('L2m', 'L2m', 1, 66),
        ('O14', 'O14', 1, 36),
        ('O30', 'O30', 1, 16),
        ('spec', 'spec', 28, 28)],
 'DE': [('AS', 'AS', 22, 23),
        ('C', 'C', 1, 24),
        ('C5', 'C5', 1, 21),
        ('Cm', 'Cm', 1, 21),
        ('H4', 'H4', 1, 17),
        ('L1', 'L1', 1, 49),
        ('L1m', 'L1m', 1, 69),
        ('O13', 'O13', 1, 22),
        ('O29', 'O29', 1, 20),
        ('spec', 'spec', 29, 29)],
 'DF': [('AS', 'AS', 23, 23),
        ('C', 'C', 1, 16),
        ('C6', 'C6', 1, 29),
        ('Cm', 'Cm', 1, 24),
        ('H6', 'H6', 1, 16),
        ('L1', 'L1', 1, 18),
        ('L1m', 'L1m', 1, 65),
        ('O14', 'O14', 1, 18),
        ('O30', 'O30', 1, 11),
        ('spec', 'spec', 29, 30)],
 'DG': [('AS', 'AS', 23, 24),
        ('C', 'C', 1, 17),
        ('C7', 'C7', 1, 12),
        ('C8', 'C8', 1, 16),
        ('Cm', 'Cm', 1, 28),
        ('H7', 'H7', 1, 16),
        ('O15', 'O15', 1, 16),
        ('O31', 'O31', 1, 22),
        ('spec', 'spec', 30, 31)]}
COUNTS = {'DA': [31, 59], 'DB': [23, 60, 58], 'DC': [17, 36], 'DD': [18, 60, 39], 'DE': [17, 33], 'DF': [19, 27], 'DG': [26]}


def scheme_rows(folder, pack):
    # Report prose starts at x=75.6 and includes apparent labels such as 0., 19. and 107.
    # DD L1 scheme 41 also contains [2] and [3] in its body. Use only right-margin totals.
    starts, totals, reports = [], [], {}
    reporting = False
    with fitz.open(folder / (pack + "m.pdf")) as doc:
        for number, page in enumerate(doc, 1):
            reporting |= "Examiner reports" in page.get_text()
            for x, _, _, _, word, *_ in page.get_text("words"):
                if x < 60 and re.fullmatch(r"\d+\.", word):
                    item = int(word[:-1])
                    if reporting:
                        if item in reports:
                            raise ValueError("Duplicate report")
                        reports[item] = str(number)
                    else:
                        starts.append((item, number))
                if not reporting and pack != "C" and x > 400 and re.fullmatch(r"\[\d+\]", word):
                    totals.append((number, word[1:-1]))
            if not reporting and pack == "C":
                totals.extend((number, v) for v in re.findall(r"Total\s+(\d+)\s+mark", page.get_text()))
    if not set(reports) <= set(range(1, len(starts)+1)):
        raise ValueError("Unexpected report")
    result = {}
    for i, ((n, first), (last, marks)) in enumerate(zip(starts, totals, strict=True), 1):
        if n != i or last < first:
            raise ValueError("Scheme order")
        result[f"{pack}-{i}"] = (str(first) if first == last else f"{first}–{last}", marks, reports.get(i, "—"))
    return result


def exams(folder, topic):
    questions, schemes = {}, {}
    for pack, count in zip(("C", "L1", "L2"), COUNTS[topic]):
        q = pages.printed_rows(folder, pack, False)
        ms = scheme_rows(folder, pack)
        if list(q) != list(ms) or len(q) != count:
            raise ValueError(pack + " positions")
        questions.update(q)
        schemes.update(ms)
    rows = pages.table(folder / f"{topic} exam inventory.md")
    if [row[0] for row in rows] != list(questions):
        raise ValueError("Exam coverage")
    for item, q, _, marks, total, ms, score, report in rows:
        if questions[item][:2] != (q, total) or schemes[item] != (ms, score, report):
            raise ValueError(item + " locator or printed total")
        expected = {("DE", "C-6"): ("3", "8"), ("DE", "C-7"): ("8", "4")}.get((topic, item))
        if (total, score) != (expected or (total, total)):
            raise ValueError(item + " printed totals")
        if (topic, item) == ("DC", "C-17"):
            if (marks, total) != ("1+1+1+2+1+1+2", "11"):
                raise ValueError("DC 17 printed discrepancy")
        elif marks != "—" and sum(map(int, marks.split("+"))) != int(total):
            raise ValueError(item + " allocations")
    return rows


def check_lookup(topic, rows):
    """Verify draft references separately from the Layer 1b checks."""
    directory, = (Path(__file__).parent / "decision").glob(topic + "-*")
    lookup = pages.table(directory / "exam-lookup.md")
    for row, entry in zip(rows, lookup, strict=True):
        item, q, _, marks, total, ms, score, report = row
        key, task, q_ref, ms_ref, allocation, report_ref, _ = entry
        expected = total if marks == "—" else marks
        if (topic, item) == ("DC", "C-17"):
            expected += " (prints 11)"
        if score != total:
            expected += f" (scheme {score}, pairing disputed)"
        if not task or (key, q_ref, ms_ref, allocation, report_ref) != (item, q, ms, expected, report):
            raise ValueError(item + " lookup")
    print(topic, "draft references matched. Task descriptions need independent review.")


def verify(folder, topic, lookup=False):
    rows = exams(folder, topic)
    if lookup:
        check_lookup(topic, rows)
    pages.RANGES[topic] = RANGES[topic]
    count = sum(pages.check(folder, topic, k) for k in dict.fromkeys(v[1] for v in RANGES[topic]))
    print(topic, len(rows), "export positions,", count, "page copies. Meaning requires visual review.")


if __name__ == "__main__":
    if len(sys.argv) not in (3, 4) or sys.argv[3:] not in ([], ["--lookup"]):
        raise SystemExit("Supply TOPIC DIR [--lookup]")
    verify(Path(sys.argv[2]), sys.argv[1], bool(sys.argv[3:]))
