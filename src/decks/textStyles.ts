import type { DeckElement } from "./types";

export type TextBox = Extract<DeckElement, { kind: "text" }>;
export type Mark = "bold" | "italic" | "underline";
export type TextStyle = Partial<Record<Mark, boolean>> & { colour?: string; size?: number };
export type TextRun = TextStyle & { start: number; end: number };
export type Span = { start: number; end: number };

export function styleAt(box: TextBox, index: number): TextStyle {
  const run = box.runs?.find(r => index >= r.start && index < r.end);
  return { size: run?.size ?? box.size, bold: run?.bold ?? box.bold, italic: run?.italic ?? box.italic,
    underline: run?.underline ?? box.underline, colour: run?.colour ?? box.colour };
}

export function cssFor(style: TextStyle, base: number) {
  return { fontSize: style.size && base ? `${style.size / base}em` : "inherit", fontWeight: style.bold ? 600 : 400, fontStyle: style.italic ? "italic" : "normal",
    textDecoration: style.underline ? "underline" : "none", color: style.colour };
}

// Offsets are UTF-16, the units used by DOM selections. Store only differences from the box.
function pack(box: TextBox, styles: TextStyle[]) {
  const runs: TextRun[] = [];
  styles.forEach((style, i) => {
    const diff: TextStyle = {};
    for (const key of ["bold", "italic", "underline"] as const) {
      if (!!style[key] !== !!box[key]) diff[key] = !!style[key];
    }
    if (style.size && style.size !== box.size) diff.size = style.size;
    if (style.colour && style.colour !== box.colour) diff.colour = style.colour;
    if (!Object.keys(diff).length) return;
    const last = runs[runs.length - 1];
    if (last?.end === i && last.bold === diff.bold && last.italic === diff.italic &&
        last.size === diff.size && last.underline === diff.underline && last.colour === diff.colour) last.end++;
    else runs.push({ start: i, end: i + 1, ...diff });
  });
  return runs.length ? runs : undefined;
}

export function formatText(box: TextBox, span: Span, change: TextStyle) {
  const whole = span.start === span.end || (span.start === 0 && span.end === box.text.length);
  const base = whole ? { ...box, ...change } : box;
  const styles = Array.from({ length: box.text.length }, (_, i) => {
    const style = styleAt(box, i);
    return whole || (i >= span.start && i < span.end) ? { ...style, ...change } : style;
  });
  return { ...(whole ? change : {}), runs: pack(base, styles) };
}

export function changeText(box: TextBox, text: string, caret = text.length) {
  if (!box.runs?.length) return { text };
  let start = 0, end = text.length;
  const delta = text.length - box.text.length;
  while (start < caret && text[start] === box.text[start]) start++;
  while (end > start && end - delta > start && text[end - 1] === box.text[end - delta - 1]) end--;
  // A replacement takes the first selected character's style. Typing at a
  // boundary continues the preceding character instead.
  const inherit = end - delta > start ? start : Math.max(0, start - 1);
  const styles = Array.from({ length: text.length }, (_, i) =>
    styleAt(box, i < start ? i : i >= end ? i - delta : inherit));
  return { text, runs: pack(box, styles) };
}

// Keep each inline equation intact even if a selection ends inside its source.
export function styledLines(box: TextBox) {
  let offset = 0;
  return box.text.split("\n").map(line => {
    const from = offset;
    offset += line.length + 1;
    const parts = line.split(/([(\[]?\$[^$]+\$[)\].,:;!?]*)/g);
    let pos = from;
    return parts.flatMap((part, index) => {
      const first = pos;
      pos += part.length;
      if (!part) return [];
      const cuts = index % 2 ? [] : (box.runs ?? []).flatMap(r => [r.start, r.end]).filter(i => i > first && i < pos);
      const points = [...new Set([first, ...cuts, pos])];
      return points.slice(1).map((end, i) => ({ text: box.text.slice(points[i], end), style: cssFor(styleAt(box, points[i]), box.size) }));
    });
  });
}

// Bullets are ordinary characters so they survive plain-text copy, export and search.
export function toggleBullets(box: TextBox, range: Span) {
  const first = range.start === range.end ? 0 : box.text.lastIndexOf("\n", Math.max(0, range.start - 1)) + 1;
  const last = range.start === range.end ? box.text.length : range.end;
  const starts: number[] = [];
  for (let at = first; at < last;) {
    const next = box.text.indexOf("\n", at);
    if (at !== next) starts.push(at);
    if (next < 0) break;
    at = next + 1;
  }
  const remove = starts.every(i => box.text.startsWith("• ", i));
  let result = box;
  for (const i of starts.reverse()) {
    const before = result.text;
    if (remove || !before.startsWith("• ", i)) {
      const text = before.slice(0, i) + (remove ? before.slice(i + 2) : "• " + before.slice(i));
      result = { ...result, ...changeText(result, text, remove ? i : i + 2) };
    }
  }
  return { text: result.text, runs: result.runs };
}
