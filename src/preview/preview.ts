import { makeNode, type ProjectPlan } from "../../api/_projectPlan";

// The phone preview (/preview): the site in a frame laid out at a bigger screen's size, scaled down to fit the device. The logic without the page.

/** The layout sizes on offer. The tablet ones are what `useTabletViewport()` really lays a touch tablet out at (1366 sideways, 480 upright). */
export const PREVIEW_SIZES = [
  { id: "laptop", label: "Laptop", width: 1366, height: 768 },
  { id: "large", label: "Large screen", width: 1920, height: 1080 },
  { id: "tablet", label: "Tablet sideways", width: 1366, height: 949 },
  { id: "upright", label: "Tablet upright", width: 480, height: 691 },
] as const;
export type PreviewSize = { id: string; label: string; width: number; height: number };

export function customSize(id: string): PreviewSize | undefined {
  const match = /^(\d{3,4})x(\d{3,4})$/.exec(id);
  if (!match) return;
  const width = Number(match[1]), height = Number(match[2]);
  if (width < 320 || width > 7680 || height < 240 || height > 4320) return;
  return { id, label: "Custom", width, height };
}

export function sizeOf(id: string | null): PreviewSize {
  return PREVIEW_SIZES.find(s => s.id === id) ?? customSize(id ?? "") ?? PREVIEW_SIZES[0];
}

// Input is displacement in stick radii. Output is preview pixels per second.
export function velocity(x: number, y: number) {
  const length = Math.hypot(x, y);
  if (length <= 0.08) return { x: 0, y: 0 };
  const speed = 1100 * ((Math.min(length, 1) - 0.08) / 0.92) ** 2;
  return { x: speed * x / length, y: speed * y / length };
}

/** Only a page of this site may be framed; anything else (another site, the preview itself) opens the home page. */
export function framedPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\") || /^\/preview(?=$|[/?#])/.test(raw)) return "/";
  return raw;
}

/** "screen": the whole screen is visible. "width": it fills the width and you scroll down. */
export type Fit = "screen" | "width";
export function scaleOf(size: { width: number; height: number }, stage: { width: number; height: number }, fit: Fit, zoom: number): number {
  const across = stage.width / size.width;
  return (fit === "width" ? across : Math.min(across, stage.height / size.height)) * zoom;
}

export const FLAG_CARD = "preview-flags";

/** Adds a flag as a Fix on the first of `cards` the plan holds, or on its own "Flagged in the preview" card. */
export function addFlag(plan: ProjectPlan, flag: { id: string; note: string; detail: string; cards: string[] }): { plan: ProjectPlan; card: string } {
  const found = flag.cards.map(id => plan.nodes.find(n => n.id === id && n.kind === "branch")).find(Boolean);
  const nodes = [...plan.nodes];
  let card = found;
  if (!card) {
    card = nodes.find(n => n.id === FLAG_CARD);
    if (!card) {
      card = { ...makeNode(FLAG_CARD, null, "Flagged in the preview", "branch", "Fixes flagged on pages that have no card of their own."), tree: "site" as const };
      nodes.push(card);
    }
  }
  nodes.push({ ...makeNode(flag.id, card.id, flag.note.trim(), "task", flag.detail), list: "fix" as const });
  return { plan: { ...plan, nodes }, card: card.title };
}
