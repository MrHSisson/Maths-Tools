import { useEffect, useState, type ReactNode } from "react";
import { Minimize2, PictureInPicture2 } from "lucide-react";
import { useLayoutMode, usePhoneDevice } from "../layoutMode";
import QuestionText from "../decision/QuestionText";

/** "Project": the question alone, large, on a card that fills the screen and always FITS it (no working, no answer), for showing a class. Laptop and tablet only; a phone has no use for it.
 *  `ProjectButton` sits on the question card; `ProjectCard` is the full-screen card (Esc or Close leaves it).
 *  Layout: a diagram that is tall or square (an LP region, a table, a tableau) goes to one side with the question on the other; a wide diagram (a network, a flow, a critical path
 *  network: `wide`) takes the full width under a shorter question. The text is sized from the screen height and the length of the question, and the figure is scaled to its box. */
export function ProjectButton({ onClick }: { onClick: () => void }) {
  const { phone } = useLayoutMode();
  const phoneDevice = usePhoneDevice();
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.innerWidth <= 640);   // the real width wins over "View as": a phone never gets the full-screen card
  useEffect(() => { const on = () => setNarrow(window.innerWidth <= 640); window.addEventListener("resize", on); return () => window.removeEventListener("resize", on); }, []);
  if (phone || phoneDevice || narrow) return null;
  return <button onClick={onClick} aria-label="Show the question large" title="Show the question large" className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200"><PictureInPicture2 size={16} /></button>;
}

export function ProjectCard({ label, prompt, intro, figure, wide, textLength, onClose }: {
  label: string; onClose: () => void;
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
  // the longer the question, the smaller the type; always tied to the screen height so it fits at 768 as well as 1080
  const size = side ? (len > 320 ? "clamp(15px, 3.2vh, 30px)" : len > 180 ? "clamp(17px, 3.9vh, 38px)" : "clamp(19px, 4.6vh, 44px)")
                    : (len > 320 ? "clamp(14px, 3vh, 28px)" : len > 180 ? "clamp(15px, 3.6vh, 34px)" : "clamp(17px, 4.2vh, 40px)");
  const text = <div style={{ fontSize: size }}>{intro ?? <QuestionText prompt={prompt ?? ""} size="" />}</div>;
  const fig = figure && <div className="relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200 [&_svg]:max-h-full [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:w-auto [&>*]:max-h-full [&>*]:max-w-full">{figure}</div>;
  return (
    <div role="dialog" aria-modal="true" aria-label="The question, large" className="fixed inset-0 z-50 flex flex-col bg-slate-100 p-3 sm:p-5">
      <div className="flex min-h-0 flex-1 flex-col gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 sm:p-7">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</div>
          <button onClick={onClose} className="inline-flex h-9 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700"><Minimize2 size={16} /> Close</button>
        </div>
        {side
          ? <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6"><div className="min-h-0 overflow-auto">{text}</div>{fig}</div>
          : <div className="flex min-h-0 flex-1 flex-col gap-4"><div className={fig ? "max-h-[42%] shrink-0 overflow-auto" : "min-h-0 flex-1 overflow-auto"}>{text}</div>{fig && <div className="flex min-h-0 flex-1 [&>div]:flex-1">{fig}</div>}</div>}
      </div>
    </div>
  );
}
