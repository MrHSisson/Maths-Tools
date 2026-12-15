import type { DeckElement } from "./types";

// Group ids are local to one slide. Keep members as independent elements so the
// player, reveal order, question editors and existing lessons need no migration.
export function selectionIds(els: DeckElement[], ids: string[]) {
  const selected = new Set(ids);
  const groups = new Set(els.filter(el => el.groupId && selected.has(el.id)).map(el => el.groupId));
  return els.filter(el => selected.has(el.id) || (el.groupId && groups.has(el.groupId))).map(el => el.id);
}

export function toggleObject(els: DeckElement[], selected: string[], id: string) {
  const members = new Set(selectionIds(els, [id]));
  const current = selectionIds(els, selected);
  return current.includes(id) ? current.filter(key => !members.has(key)) : [...current, ...members];
}

export function copyObjects(els: DeckElement[], newId: () => string) {
  const groups = new Map<string, string>();
  return els.map(el => {
    const copy = { ...el, id: newId() };
    if (el.groupId) {
      if (!groups.has(el.groupId)) groups.set(el.groupId, newId());
      copy.groupId = groups.get(el.groupId);
    }
    return copy;
  });
}

// Copy presentation only. In particular, leave content, geometry, timing and group ids alone.
export function paintFormat(source: DeckElement, target: DeckElement): DeckElement {
  if (source.kind === "shape" && target.kind === "shape") {
    const { fill, stroke, strokeWidth, radius } = source;
    return { ...target, fill, stroke, strokeWidth, radius };
  }
  if (source.kind === "line" && target.kind === "line") {
    const { colour, width, arrow } = source;
    return { ...target, colour, width, arrow };
  }
  if (source.kind === "text" && target.kind === "text") {
    const { bold, italic, underline, colour, size, fixed, align, middle, font, spacing } = source;
    return { ...target, bold, italic, underline, colour, size, fixed, align, middle, font, spacing, runs: undefined };
  }
  return target;
}
