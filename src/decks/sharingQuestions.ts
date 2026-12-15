import type { WorkingStep, WordedQuestion } from "../shared";
import { stripSkillMarkers } from "../shared/helpers";
import { buildSharing, buildKnown, buildDifference, sharingRowsOf, type SharingSpec, type KnownSpec, type DiffSpec } from "../tools/Proportion/ratioSharing";
import { newQuestion } from "./questions";
import { pictureLine } from "./WorkedPicture";
import type { CuratedQuestion } from "./types";

// Fixed Ratio Sharing questions for a deck: the tool's own wording and working (`ratioSharing.ts`, the same builders its
// generators use), with the bar model steps kept as pictures in the explanation lines (as `fromWorked` does for Ratio Manipulation).

const line = (w: WorkingStep): string => {
  const rows = sharingRowsOf(w);
  if (rows) return pictureLine(w.plain ?? "", "bar", { parts: [], rows });
  if (w.type === "mStep") return `${stripSkillMarkers(w.label ?? "")} $${w.latex}$`.trim();
  return w.plain ?? "";
};

const curated = (q: WordedQuestion, id: string): CuratedQuestion => ({
  ...newQuestion("ratio-sharing"), id, title: q.lines.join(" ").replace(/\$/g, "").slice(0, 100), level: "level1", purpose: "practice", format: "open", status: "ready",
  question: [...q.lines], answer: [q.answer ?? ""], explanation: q.working.map(line),
});

export const shareQuestion = (id: string, s: SharingSpec) => curated(buildSharing(s), id);
export const knownQuestion = (id: string, s: KnownSpec) => curated(buildKnown(s), id);
export const diffQuestion = (id: string, s: DiffSpec) => curated(buildDifference(s), id);
