// ═══════════════════════════════════════════════════════════════════════════
// What a printed element IS, and how each kind is set on the page. A generator says what an element is (a kind); this one table says how that kind sits (its alignment),
// so no tool decides alignment and a change here changes every paper and worksheet. Two things are not the same just because both are "not text": the problem statement
// of a linear programme (Minimise … subject to …) is maths that belongs to the question's text, left in the text's column; a network or a tableau is a figure, centred.
// The renderers that centre themselves read two CSS variables (`--fig-justify`, `--fig-margin`), set from the kind, and centre when there are none (the screen).
// ═══════════════════════════════════════════════════════════════════════════

export type PrintKind = "text" | "statement" | "table" | "diagram" | "tableau" | "graph";
export type PrintAlign = "left" | "centre";

interface KindStyle {
  /** the name shown in the elements page */
  label: string;
  /** what it is, in a line */
  about: string;
  align: PrintAlign;
}

export const PRINT_KINDS: Record<PrintKind, KindStyle> = {
  text: { label: "Text", about: "The stem, the parts and their prompts", align: "left" },
  statement: { label: "Problem statement", about: "Displayed maths that states the question: Minimise … subject to …, a set of equations", align: "left" },
  table: { label: "Table of data", about: "A table the question gives: distances, costs, a table of values", align: "centre" },
  diagram: { label: "Network or diagram", about: "A network, a scene, any picture drawn from the question", align: "centre" },
  tableau: { label: "Tableau", about: "A simplex tableau, given, blank for the student, or worked", align: "centre" },
  graph: { label: "Graph", about: "Axes and what is drawn on them", align: "centre" },
};

export const PRINT_KIND_ORDER: PrintKind[] = ["text", "statement", "table", "diagram", "tableau", "graph"];

const STORE = "maths-tools:print-kind-alignment";

/** the alignments chosen on the Elements page, kept on this device; an unknown kind or value is ignored, so a stale value never breaks a print */
export function kindOverrides(): Partial<Record<PrintKind, PrintAlign>> {
  try {
    const raw = JSON.parse(window.localStorage.getItem(STORE) ?? "{}") as Record<string, unknown>;
    const out: Partial<Record<PrintKind, PrintAlign>> = {};
    for (const k of PRINT_KIND_ORDER) if (raw[k] === "left" || raw[k] === "centre") out[k] = raw[k] as PrintAlign;
    return out;
  } catch { return {}; }
}

/** keep one kind's alignment (or, with null, go back to the default) */
export function setKindOverride(kind: PrintKind, align: PrintAlign | null): void {
  try {
    const now = kindOverrides();
    if (align) now[kind] = align; else delete now[kind];
    window.localStorage.setItem(STORE, JSON.stringify(now));
  } catch { /* storage unavailable: the choice lasts only for this page */ }
}

/** the styles in force: the table, with this device's choices laid over it */
export function kindStyles(over: Partial<Record<PrintKind, PrintAlign>> = kindOverrides()): Record<PrintKind, KindStyle> {
  const out = { ...PRINT_KINDS };
  for (const k of PRINT_KIND_ORDER) if (over[k]) out[k] = { ...out[k], align: over[k] as PrintAlign };
  return out;
}

/** the class a printed element of this kind carries */
export const kindClass = (kind: PrintKind): string => `k-${kind}`;

/** the stylesheet for the kinds: each sets the two variables the self-centring renderers read, and the text-align of what has none */
export function kindCss(styles: Record<PrintKind, KindStyle> = kindStyles()): string {
  return PRINT_KIND_ORDER.map((k) => {
    const left = styles[k].align === "left";
    return `  .${kindClass(k)} { --fig-justify: ${left ? "flex-start" : "center"}; --fig-margin: ${left ? "0" : "0 auto"}; text-align: ${left ? "left" : "center"}; }`;
  }).join("\n");
}
