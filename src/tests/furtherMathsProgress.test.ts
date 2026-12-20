import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { chapterMatrix, matrixHubs } from "../projectPlan/catalogue";
import { extractionRows, topicLayers } from "../projectPlan/FurtherMathsProgress";
import inventory from "../../specs/further-maths-progress.json";
import coverage from "../../specs/knowledge/coverage.md?raw";

it("tracks each chapter once and links to existing records", () => {
  const codes = chapterMatrix(Object.values(matrixHubs).flat()).rows.map(r => r.id.slice(5)).sort();
  expect(Object.keys(inventory.topics).sort()).toEqual(codes);
  expect([...extractionRows(coverage).keys()].sort()).toEqual(codes);
  for (const code of codes) {
    const cells = topicLayers(code);
    expect(cells).toHaveLength(4);
    for (const cell of cells) for (const path of cell.paths ?? []) {
      expect(existsSync("specs/" + path), path).toBe(true);
    }
  }
  expect(topicLayers("other")).toEqual([]);
});

it("shows a completed first pass independently of review", () => {
  const stage = (review: string, last = "M") =>
    extractionRows(`| MC | S | M | M | M | M | ${last} | — | ${review} |`).get("MC")?.mapped;
  expect(stage("—", "P")).toBe(false);
  expect(stage("pending")).toBe(true);
  expect(stage("reviewed")).toBe(true);
  expect(topicLayers("MC").map(cell => cell.on)).toEqual([true, true, true, true]);
});
