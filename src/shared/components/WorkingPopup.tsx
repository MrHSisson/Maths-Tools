import { useState } from "react";
import { createPortal } from "react-dom";
import { X, FileText } from "lucide-react";
import type { AnyQuestion, QOSnapshot, WorkingStep } from "../types";
import { WorkedExampleSteps } from "./WorkedExampleSteps";
import { AnswerDisplay } from "./QuestionDisplay";

/**
 * The GCSE tools' "Show the working" pop-up: a dedicated container that steps through the working, the same shape as the A-level (Studio) Working pop-up.
 * Header with a Question toggle and close, the steps (and any picture beside them) filling the middle, Back / Next step in the footer
 * (WorkedExampleSteps provides the footer). The question stays in the Whiteboard behind it; the Question button peeks at it here.
 */
export function WorkingPopup(props: {
  question: AnyQuestion;
  qo: QOSnapshot;
  resetKey: number | string;
  answerRenderer?: (q: AnyQuestion, qo?: QOSnapshot) => JSX.Element | null;
  questionPreview: JSX.Element | null;
  stepRenderer?: (step: WorkingStep, qo?: QOSnapshot, reveal?: number) => JSX.Element | null;
  stepVisualRenderer?: (step: WorkingStep, qo?: QOSnapshot) => JSX.Element | null | false;
  keepWorking?: boolean;
  visualPlacement?: "side" | "top";
  hideAnswerStep?: boolean;
  layout?: "single" | "stacked";
  onClose: () => void;
}) {
  const [peek, setPeek] = useState(false);
  const q = props.question;
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Working" className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-900/40 p-3 sm:p-6" onClick={props.onClose}>
      <div className="flex h-full max-h-[760px] w-full max-w-[1300px] flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-lift" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3">
          <h2 className="mr-auto text-base font-semibold text-slate-900">Working</h2>
          <button type="button" aria-pressed={peek} onClick={() => setPeek(v => !v)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm font-medium ${peek ? "border-indigo-300 bg-indigo-50 text-indigo-800" : "border-slate-300 text-slate-700 hover:bg-slate-50"}`}><FileText size={15} />Question</button>
          <button type="button" aria-label="Close the working" onClick={props.onClose} className="grid h-9 w-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100"><X size={18} /></button>
        </div>
        {peek && <div className="max-h-[35%] overflow-y-auto border-b border-slate-200 bg-slate-50 px-5 py-3 text-center">{props.questionPreview}</div>}
        <div className="min-h-0 flex-1 overflow-y-auto bg-white p-4">
          <WorkedExampleSteps
            working={q.working}
            renderAnswer={() => props.answerRenderer ? props.answerRenderer(q, props.qo) : <AnswerDisplay q={q} matchSteps />}
            stepRenderer={props.stepRenderer}
            stepVisualRenderer={props.stepVisualRenderer}
            keepWorking={props.keepWorking}
            visualPlacement={props.visualPlacement}
            qoSnapshot={props.qo}
            stepThroughEnabled
            resetKey={props.resetKey}
            layout={props.layout}
            hideAnswerStep={props.hideAnswerStep}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
