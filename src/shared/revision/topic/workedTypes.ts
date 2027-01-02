// A worked page: one or more questions, each a list of steps with the picture for that step. The picture's data is the topic's own.
import type { ComponentType } from "react";

export interface Choice<P> { name: string; value: string; picture: P }

export interface Step<P> {
  title: string;
  text: string[];                 // paragraphs
  big?: string;                   // the result line
  note?: string;
  choices?: Choice<P>[];          // pick one to see it in the picture
  picture?: P;
  route?: string;                 // a walk for the picture to trace
}

export interface Case<P> { tab: string; question: string; steps: Step<P>[] }

export interface PictureProps<P> {
  current: Case<P>;               // the whole question, so a drawing can keep still between its steps
  step: Step<P>;
  picked?: Choice<P>;
  run: number;                    // goes up to trace a route again
  phone: boolean;
}

export type PictureView<P> = ComponentType<PictureProps<P>>;

/** what an area card needs to open its worked page */
export interface WorkedProps { areaId: string; title: string; topic: string; phone: boolean; onBack: () => void }
