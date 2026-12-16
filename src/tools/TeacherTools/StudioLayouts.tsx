import { useEffect, useRef, useState } from "react";

// Studio layouts — each working layout shown as the REAL Studio page (the real question, the real working pop-up opened part-way through), in an
// iframe at a real laptop width (1366×768) or a real phone width (390×800), so what is judged here is exactly what is built and cannot drift from it.
// Pages open with ?working=1&wstep=N (StudioSkill, WorkingPopup). Developing-tools mode only.

// The model: two layouts. "Picture + working" takes one picture or two, and "Working only" none; a picture may be fixed or redraw as you step, but it is placed the same way.
// Both take a working form (steps or canvas, each device's own default unless fixed) and are defined for a phone and a laptop. Each is shown on real Studio pages that use it.
type Example = { id: string; label: string; page: string; url: string; step: number };
const Q = "&level=1&seed=11";
const ONE: Example[] = [
  { id: "flows", label: "Redraws as you step", page: "Augmenting flows", url: `/studio-flow-augment?tool=augment${Q}`, step: 3 },
  { id: "fixed", label: "Fixed", page: "Work done", url: `/studio-work-done?tool=fd${Q}`, step: 2 },
  { id: "graph", label: "Builds a graph", page: "Graphical linear programming", url: `/studio-graphical?tool=region${Q}`, step: 3 },
];
const TWO: Example[] = [
  { id: "matrix", label: "Network + table", page: "Minimum spanning tree (Prim's on a table)", url: `/studio-minimum-spanning-tree?tool=primMatrix${Q}`, step: 3 },
  { id: "game", label: "Pay-off table + graph", page: "Mixed strategies", url: `/studio-game-mixed?tool=gtMixGraph${Q}`, step: 4 },
];
const NONE: Example = { id: "none", label: "No picture", page: "Formulating linear programmes", url: `/studio-formulating?tool=constraint${Q}`, step: 2 };
const GROUPS = [{ label: "One picture", items: ONE }, { label: "Two pictures", items: TWO }, { label: "No picture", items: [NONE] }];
const NOTE = {
  one: "One picture, large on the left of a laptop and pinned over the working on a phone; fixed or redrawn as you step",
  two: "Laptop: the picture the step is about large, the other over the steps (tap to swap). Phone: the two as pages to swipe between",
  none: "The working beside the prompt",
};

const DESKTOP = { w: 1366, h: 768 }, MOBILE = { w: 390, h: 800 };

/** a small labelled switch between a few options */
function Seg({ label, value, onPick, options }: { label: string; value: string; onPick: (v: string) => void; options: [string, string][] }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
      <div className="flex overflow-hidden rounded-full border border-slate-300 bg-white">
        {options.map(([v, l]) => <button key={v} onClick={() => onPick(v)} className={`px-3 py-1 text-sm font-semibold ${value === v ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-50"}`}>{l}</button>)}
      </div>
    </div>
  );
}

export default function StudioLayouts() {
  const [exId, setExId] = useState(ONE[0].id);
  const [mobile, setMobile] = useState(false);
  const [form, setForm] = useState<"" | "steps" | "canvas">("");   // the working's form: each device's own default (canvas on a phone, steps on a laptop), or fixed
  const [split, setSplit] = useState("");   // how a laptop shares its width: the page's own, or fixed
  const [open, setOpen] = useState(true);   // working open, or the question page it sits over
  const box = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(1000);
  useEffect(() => {
    const measure = () => setAvail(box.current?.clientWidth ?? 1000);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const layout = [...ONE, ...TWO, NONE].find((e) => e.id === exId) ?? ONE[0];
  const count: "one" | "two" | "none" = TWO.includes(layout) ? "two" : layout === NONE ? "none" : "one";
  const size = mobile ? MOBILE : DESKTOP;
  const scale = mobile ? 1 : Math.min(1, avail / size.w);
  const src = `${layout.url}${open ? `&working=1&wstep=${layout.step}` : ""}${open && form ? `&form=${form}` : ""}${open && split ? `&split=${split}` : ""}`;
  const pill = (on: boolean) => `rounded-full border px-3 py-1 text-sm font-semibold ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`;

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-800">← Home</a>
        <h1 className="mt-2 text-3xl font-semibold">Studio layouts</h1>
        <p className="mt-1 text-sm text-slate-500">Each layout is the real Studio page, at a real laptop or phone width. Click inside it to use it as normal.</p>

        <div className="mt-5 space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {GROUPS.map((g) => (
              <div key={g.label} className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{g.label}</span>
                {g.items.map((e) => <button key={e.id} onClick={() => setExId(e.id)} className={pill(e.id === layout.id)}>{e.page}</button>)}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Seg label="Device" value={mobile ? "m" : "d"} onPick={(v) => setMobile(v === "m")} options={[["d", "Desktop"], ["m", "Mobile"]]} />
            <Seg label="Working" value={form} onPick={setForm as (v: string) => void} options={[["", "Device default"], ["steps", "Steps"], ["canvas", "Canvas"]]} />
            {!mobile && <Seg label="Split" value={split} onPick={setSplit} options={[["", "Page default"], ["23", "2:3"], ["11", "1:1"], ["32", "3:2"], ["21", "2:1"]]} />}
            <Seg label="Shows" value={open ? "w" : "q"} onPick={(v) => setOpen(v === "w")} options={[["w", "Working"], ["q", "Question"]]} />
            <a href={src} target="_blank" rel="noreferrer" className="text-sm text-indigo-600 hover:underline">Open the page itself</a>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-500">{NOTE[count]} · {size.w} × {size.h}</p>

        <div ref={box} className="mt-4 flex justify-center">
          <div style={{ width: size.w * scale, height: size.h * scale }} className={`overflow-hidden border border-slate-300 bg-white shadow-card ${mobile ? "rounded-[28px] border-2" : "rounded-2xl"}`}>
            <iframe key={`${src}|${mobile}`} src={src} title={layout.label} style={{ width: size.w, height: size.h, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }} />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-400">If "View as" in the home menu is set to Mobile, Tablet or Desktop, it applies inside these frames too; leave it on Auto.</p>
      </div>
    </div>
  );
}
