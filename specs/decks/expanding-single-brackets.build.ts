// Expanding single brackets (9M6). Plan: specs/decks/expanding-single-brackets.md. LOOK CARD ONLY for now: the sweets grid in three states.
import { LOOK, makeSlide, textEl, lineEl, titleEls } from "/src/decks/builder";
import type { Els } from "/src/decks/builder";
import { bagImage, sweetImage } from "./sweets-art";

const COL = { day: 100, bags: 360, sweets: 860, end: 1500 };
const HEAD_Y = 175, ROW_Y = 235, ROW_H = 126;
const centre = { align: "center", middle: true };

/** One row of the grid: the day, `bags` bags, `sweets` loose sweets (the last `crossed` of them crossed out in red). */
function row(i: number, bags: number, sweets: number, step: number, crossed = 0): Els {
  const y = ROW_Y + i * ROW_H, bh = 112, bw = 93, sw = 100, sh = 62;
  const bagX = (n: number) => COL.bags + (COL.sweets - COL.bags - 40) / 2 - (bags * (bw + 18) - 18) / 2 + n * (bw + 18);
  const swX = (n: number) => COL.sweets + 40 + n * (sw + 28);
  return [
    textEl(COL.day, y + 20, 250, 80, `Day ${i + 1}`, 48, { bold: true, middle: true, step }),
    ...Array.from({ length: bags }, (_, n) => ({ kind: "image", src: bagImage, x: bagX(n), y: y + 7, w: bw, h: bh, step }) as Els[number]),
    ...Array.from({ length: sweets }, (_, n) => ({ kind: "image", src: sweetImage, x: swX(n), y: y + 32, w: sw, h: sh, step }) as Els[number]),
    ...Array.from({ length: crossed }, (_, n) => {
      const k = sweets - crossed + n;
      return lineEl(swX(k) - 4, y + 24, sw + 8, sh + 20, { colour: "#dc2626", width: 8, step });
    }),
    lineEl(COL.day, y + ROW_H, COL.end - COL.day, 0, { step }),
  ];
}

function grid(id: string, title: string, head: [string, string], days: number, bags: number, sweets: number, total: [string, string], opts: { crossed?: number; totalStep?: number } = {}) {
  const els: Els = [
    ...titleEls(title),
    textEl(COL.bags, HEAD_Y, COL.sweets - COL.bags - 40, 60, head[0], 44, { ...centre, bold: true, colour: LOOK.blue }),
    textEl(COL.sweets, HEAD_Y, COL.end - COL.sweets, 60, head[1], 44, { ...centre, bold: true, colour: LOOK.blue }),
    lineEl(COL.day, ROW_Y, COL.end - COL.day, 0),
    lineEl(COL.sweets - 20, HEAD_Y, 0, ROW_Y + days * ROW_H - HEAD_Y, { colour: "#cbd5e1" }),
    ...Array.from({ length: days }, (_, i) => row(i, bags, sweets, i + 1, opts.crossed ?? 0)).flat(),
  ];
  const ty = ROW_Y + days * ROW_H + 12, ts = opts.totalStep ?? days + 1;
  els.push(
    textEl(COL.day, ty, 250, 80, "Total", 48, { bold: true, middle: true, step: ts }),
    textEl(COL.bags, ty, COL.sweets - COL.bags - 40, 80, total[0], 52, { ...centre, bold: true, colour: LOOK.blue, step: ts }),
    textEl(COL.sweets, ty, COL.end - COL.sweets, 80, total[1], 52, { ...centre, bold: true, colour: LOOK.blue, step: ts }),
  );
  return makeSlide(id, "teach", title, els);
}

export default () => ({
  id: "expanding-single-brackets", title: "Expanding single brackets", summary: "From bags of sweets to expanding brackets (look card)", tool: "expanding-brackets",
  slides: [
    grid("esb-look-build", "Every day: a bag and 3 sweets", ["Bags", "Sweets"], 4, 1, 3, ["4 bags", "12 sweets"]),
    grid("esb-look-two", "Every day: 2 bags and 1 sweet", ["Bags", "Sweets"], 3, 2, 1, ["___ bags", "___ sweets"]),
    grid("esb-look-away", "Every day: a bag, and 2 sweets given away", ["Bags bought", "Sweets given away"], 3, 1, 2, ["3 bags", "6 sweets given away"], { crossed: 2 }),
  ],
});
