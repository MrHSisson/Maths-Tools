import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { Calculator, Check, FileText, Presentation, Shapes } from "lucide-react";
import { NavLink } from "react-router-dom";

const areas = [
  ["/", "Tools", Calculator],
  ["/deck-gallery", "Decks", Presentation],
  ["/worksheets", "Worksheets", FileText],
  ["/representations", "Representations", Shapes],
] as const;

export default function TeachingNav() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return <div ref={root} className="relative shrink-0 print:hidden">
    <button ref={trigger} type="button" aria-label="Switch teaching area" title="Switch teaching area"
      aria-expanded={open} aria-controls={id} onClick={() => setOpen(v => !v)}
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-900 hover:bg-blue-50 aria-expanded:bg-blue-100">
      <Calculator size={21} />
    </button>
    {open && <nav id={id} aria-label="Teaching resources"
      className="absolute left-0 top-full z-50 mt-2 w-60 max-w-[85vw] rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10">
      {areas.map(([to, name, Icon]) =>
        <NavLink key={to} to={to} end onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 aria-[current=page]:bg-slate-100">
          {({isActive}) => <><Icon size={18} />{name}{isActive && <Check className="ml-auto" size={16} />}</>}
        </NavLink>)}
    </nav>}
  </div>;
}

export function TeachingHeader({title, children}: {title: string; children?: ReactNode}) {
  return <header className="sticky top-0 z-50 border-b border-blue-900 bg-blue-900">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
      <TeachingNav />
      <h1 className="sr-only">{title}</h1>
      {children}
    </div>
  </header>;
}
