import type { ExamPlan } from "../components/ExamPlanTab";
import { EXAM_FAMILIES } from "./families";
import type { ExamTopic } from "./types";

/** A topic's Exam Questions tab: one card per family, one row per chain (Developing-tools mode). */
export const canvasPlan = (topic: ExamTopic, path: string, keepExam = false): ExamPlan => ({
  path,
  keepExam,
  categories: EXAM_FAMILIES[topic].map((f) => ({ key: f.key, name: f.name, text: f.text, types: f.chains.map((c) => ({ key: c.key, name: c.name })) })),
});
