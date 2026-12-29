import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { chapterMatrix, furtherHubs } from "../projectPlan/catalogue";
import { topicLayers } from "../projectPlan/FurtherMathsProgress";
import { chapterByCode } from "../tools/ALevel/course";
import inventory from "../../specs/further-maths-progress.json";

it("tracks each chapter once and links to existing records", () => {
  const codes = chapterMatrix(furtherHubs).rows.map(r => r.id.slice(5)).sort();
  expect(Object.keys(inventory.topics).sort()).toEqual(codes);
  for (const code of codes) {
    const cells = topicLayers(code);
    expect(cells).toHaveLength(4);
    for (const cell of cells) for (const path of cell.paths ?? []) {
      expect(existsSync("specs/" + path), path).toBe(true);
    }
  }
  expect(topicLayers("other")).toEqual([]);
});

it("marks extraction only where the rebuilt records exist", () => {
  expect(topicLayers("MC").map(cell => cell.on)).toEqual([true, true, true, true]);
  expect(topicLayers("DE").map(cell => cell.on).slice(0, 2)).toEqual([true, true]);
  const [aLevelCode] = [...chapterByCode.keys()];
  expect(topicLayers(aLevelCode)[1].on).toBe(false);
});
