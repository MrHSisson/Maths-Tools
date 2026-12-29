import type { ComponentType } from "react";

export type ExamTopic = "MA" | "MB" | "MC" | "MD" | "ME" | "DA" | "DB" | "DC" | "DD" | "DE" | "DF" | "DG";
/** One order of asks and marks. `refs` are exam-record ids in the Knowledge Base, never question text. */
export interface ExamChain { key: string; name: string; refs: string[]; marks: string; aLevel: boolean }
/** One idea a student has to use. */
export interface ExamFamily { key: string; name: string; text: string; chains: ExamChain[] }
/** The slots of a topic's exam page: put a chain's question component under its key when it is built. */
export type ExamBuilds = Record<string, ComponentType>;
