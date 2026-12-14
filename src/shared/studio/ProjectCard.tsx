import { useEffect, type ReactNode } from "react";
import { Minimize2, PictureInPicture2 } from "lucide-react";
import { useLayoutMode } from "../layoutMode";

/** "Project": the question alone, large, on a card that fills the screen (no working, no answer), for showing a class. Laptop and tablet only; a phone has no use for it.
 *  `ProjectButton` sits on the question card; `ProjectCard` is the full-screen card (Esc or Close leaves it). */
export function ProjectButton({ onClick }: { onClick: () => void }) {
  const { phone } = useLayoutMode();
  if (phone) return null;
  return <button onClick={onClick} aria-label="Show the question large" title="Show the question large" className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200"><PictureInPicture2 size={16} /></button>;
}

export function ProjectCard({ label, children, onClose }: { label: string; children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label="The question, large" className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-slate-50 p-4 sm:p-8">
      <div className="flex min-h-full w-full max-w-5xl flex-col gap-6 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-10">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</div>
          <button onClick={onClose} className="inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700"><Minimize2 size={16} /> Close</button>
        </div>
        <div className="text-2xl leading-snug xl:text-3xl [&_p]:text-inherit">{children}</div>
      </div>
    </div>
  );
}
