import {splitPrimes,tileColour} from "../venn";
import type {VennCard} from "./vennLayout";
import { BOX_H, BOX_W, CIRCLE_R, CIRCLE_Y, LEFT_C, LEFT_X, RIGHT_C, RIGHT_X, layoutCards } from "./vennLayout";
type Part = "left" | "middle" | "right";
export interface PrimeVenn {a:number; b:number; placed?:Part[]}

const text = (x: number, y: number, size: number, weight: number, fill: string, anchor: string, s: string | number) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" font-family="'Segoe UI',Arial,sans-serif">${s}</text>`;

/** The Venn as a static SVG: the box, the two circles labelled with their numbers and the tiles that are placed (every tile when `answers`). */
export function vennItemSvg(it: PrimeVenn, answers: boolean): string {
  const r = splitPrimes(it.a,it.b), shown = answers ? ["left", "middle", "right"] as Part[] : it.placed ?? [];
  const cards: VennCard[] = shown.flatMap((part) => r[part].map((n) => ({ text: String(n), tile: true, region: part })));
  const at = layoutCards(cards);
  let b = `<rect x="3" y="3" width="${BOX_W - 6}" height="${BOX_H - 6}" rx="14" fill="white" stroke="#94a3b8" stroke-width="3"/>`
    + `<circle cx="${LEFT_X}" cy="${CIRCLE_Y}" r="${CIRCLE_R}" fill="${LEFT_C}" fill-opacity="0.07" stroke="${LEFT_C}" stroke-width="4"/>`
    + `<circle cx="${RIGHT_X}" cy="${CIRCLE_Y}" r="${CIRCLE_R}" fill="${RIGHT_C}" fill-opacity="0.07" stroke="${RIGHT_C}" stroke-width="4"/>`
    + text(LEFT_X - 60, CIRCLE_Y - CIRCLE_R - 14, 44, 700, LEFT_C, "middle", it.a) + text(RIGHT_X + 60, CIRCLE_Y - CIRCLE_R - 14, 44, 700, RIGHT_C, "middle", it.b);
  cards.forEach((c, i) => {
    const p = at[i];
    b += `<g transform="translate(${p.x - p.w / 2} ${p.y - p.h / 2})"><rect width="${p.w}" height="${p.h}" rx="10" fill="${tileColour(Number(c.text))}"/>${text(p.w / 2, p.h / 2 + 14.4, 40, 700, "#fff", "middle", c.text)}</g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX_W} ${BOX_H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A Venn diagram of ${it.a} and ${it.b}">${b}</svg>`;
}
