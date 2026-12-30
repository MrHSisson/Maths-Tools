import { useEffect, useState, type ReactNode } from "react";
import { Minimize2, PictureInPicture2 } from "lucide-react";
import { useLayoutMode, usePhoneDevice } from "../layoutMode";
import QuestionText from "../decision/QuestionText";

/** "Project": the question alone, large, on a card that fills the screen and always FITS it (no working, no answer), for showing a class. Laptop and tablet only; a phone has no use for it.
 *  `ProjectButton` sits on the question card; `ProjectCard` is the full-screen card (Esc or Close leaves it).
 *  Layout: a diagram that is tall or square (an LP region, a table, a tableau) goes to one side with the question on the other; a wide diagram (a network, a flow, a critical path
 *  network: `wide`) takes the full width under a shorter question. The text is sized from the screen height and the length of the question, and the figure is scaled to its box. */
export function ProjectButton({ onClick, inline = false, corner = false, close = false }: { onClick: () => void; /** the question is already large: the button shrinks it again */ close?: boolean; /** tucked onto the top right corner of the picture's panel, sitting on its border */ corner?: boolean; /** in a row of buttons (the floating actions) instead of fixed to the corner of a card */ inline?: boolean }) {
  const { phone } = useLayoutMode();
  const phoneDevice = usePhoneDevice();
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.innerWidth <= 640);   // the real width wins over "View as": a phone never gets the full-screen card
  useEffect(() => { const on = () => setNarrow(window.innerWidth <= 640); window.addEventListener("resize", on); return () => window.removeEventListener("resize", on); }, []);
  if (phone || phoneDevice || narrow) return null;
  return <button onClick={onClick} aria-label={close ? "Close the large question" : "Show the question large"} title={close ? "Close" : "Show the question large"} className={corner ? "absolute -right-px -top-px z-10 flex h-8 w-8 items-center justify-center rounded-bl-lg rounded-tr-lg bg-white text-slate-500 ring-1 ring-slate-300 hover:bg-slate-100" : inline ? "flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-lg ring-1 ring-slate-200 hover:bg-slate-50" : "absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200"}>{close ? <Minimize2 size={16} /> : <PictureInPicture2 size={16} />}</button>;
}

export function ProjectCard({ actions, label, prompt, intro, figure, extra, wide, textLength, onClose }: {
  label: string; onClose: () => void;
  /** buttons beside Close (Show the working, Reveal answer) */
  actions?: ReactNode;
  /** written under the question (the givens) */
  extra?: ReactNode;
  /** a question written as one prompt (laid out in paragraphs) … */
  prompt?: string;
  /** … or its own layout */
  intro?: ReactNode;
  figure?: ReactNode;
  /** a wide diagram (network, flow, critical path): the full width, under the question */
  wide?: boolean;
  /** how much text there is, when `intro` is given (it sets the type size) */
  textLength?: number;
}) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  const len = textLength ?? ((prompt ?? "").length || 220);
  const side = !!figure && !wide;
  // one type scale whatever the layout: a normal question is one size, a long one a notch smaller; always tied to the screen height so it fits at 768 as well as 1080
  const size = len > 320 ? "clamp(15px, 3.2vh, 30px)" : "clamp(20px, 4.6vh, 44px)";
  const text = <div style={{ fontSize: size }}>{intro ?? <QuestionText centre prompt={prompt ?? ""} size="" flat />}{extra && <div className="mt-4" style={{ fontSize: "0.7em" }}>{extra}</div>}</div>;
  const fig = figure && <div className="relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200 [&_svg]:!h-full [&_svg]:!w-full [&_svg]:max-h-full [&_svg]:max-w-full [&>*]:max-h-full [&>*]:max-w-full [&>*]:w-full">{figure}</div>;
  return (
    <div role="dialog" aria-modal="true" aria-label="The question, large" className="fixed inset-0 z-[60] flex flex-col bg-slate-100 p-3 sm:p-5">
      <div className="flex min-h-0 flex-1 flex-col gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 sm:p-7">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</div>
          <div className="ml-auto flex items-center gap-2">{actions}</div>
          <button onClick={onClose} className="inline-flex h-9 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700"><Minimize2 size={16} /> Close</button>
        </div>
        {side
          ? <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6">{fig}<div className="min-h-0 overflow-auto">{text}</div></div>
          : <div className="flex min-h-0 flex-1 flex-col gap-4"><div className={fig ? "max-h-[48%] shrink-0 overflow-auto" : "min-h-0 flex-1 overflow-auto"}>{text}</div>{fig && <div className="flex min-h-0 flex-1 [&>div]:flex-1">{fig}</div>}</div>}
      </div>
    </div>
  );
}
