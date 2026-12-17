import { useEffect, useRef, useState } from "react";

// Studio layouts — each working layout shown as the REAL Studio page (the real question, the real working pop-up opened part-way through), in an
// iframe at a real laptop width (1366×768) or a real phone width (390×800), so what is judged here is exactly what is built and cannot drift from it.
// Pages open with ?working=1&wstep=N (StudioSkill, WorkingPopup). Developing-tools mode only.

// The Studio layout guide: the one standard for how a Decision or Mechanics tool shows its working. A layout is the number of pictures (none, one, two), the working form (steps or canvas)
// and, on a laptop, how the width is shared; all of it is the real Studio page at a real laptop or phone width, so it cannot drift from what is built. Developing-tools mode only.
type Count = "none" | "one" | "two";
const Q = "&level=1&seed=11";
// the real page that stands for each count (the placement is the same whatever the picture is)
const PAGES: Record<Count, { page: string; url: string; step: number; note: string }> = {
  none: { page: "Formulating linear programmes", url: `/studio-formulating?tool=constraint${Q}`, step: 2, note: "The working beside the prompt." },
  one: { page: "Augmenting flows", url: `/studio-flow-augment?tool=augment${Q}`, step: 3, note: "The picture large on a laptop and pinned over the working on a phone, whether it is fixed, redrawn or built as you step." },
  two: { page: "Minimum spanning tree", url: `/studio-minimum-spanning-tree?tool=primMatrix${Q}`, step: 3, note: "Laptop: the picture the step is about large, the other over the steps (tap to swap). Phone: two pages to swipe between." },
};

const DESKTOP = { w: 1366, h: 768 }, MOBILE = { w: 390, h: 800 };

/** a small labelled switch between a few options */
function Seg({ label, value, onPick, options }: { label: string; value: string; onPick: (v: string) => void; options: [string, string][] }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
      <div className="flex overflow-hidden rounded-full border border-slate-300 bg-white">
        {options.map(([v, l]) => <button key={v} onClick={() => onPick(v)} className={`px-4 py-1.5 text-sm font-semibold ${value === v ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-50"}`}>{l}</button>)}
      </div>
    </div>
  );
}

/** the guide itself (the switches and the real page): the layouts page wraps it, and the Project plan shows it under Features */
export function LayoutGuide() {
  const [count, setCount] = useState<Count>("one");
  const [mobile, setMobile] = useState(false);
  const [form, setForm] = useState("");    // the working's form: each device's own default (canvas on a phone, steps on a laptop), or fixed
  const [split, setSplit] = useState("");  // how a laptop shares its width: the page's own, or fixed
  const box = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(1000);
  useEffect(() => {
    const measure = () => setAvail(box.current?.clientWidth ?? 1000);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const ex = PAGES[count];
  const size = mobile ? MOBILE : DESKTOP;
  const scale = mobile ? 1 : Math.min(1, avail / size.w);
  const src = `${ex.url}&working=1&wstep=${ex.step}${form ? `&form=${form}` : ""}${!mobile && split ? `&split=${split}` : ""}`;

  return (
    <div>
      <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Seg label="Pictures" value={count} onPick={(v) => setCount(v as Count)} options={[["none", "None"], ["one", "One"], ["two", "Two"]]} />
        <Seg label="Device" value={mobile ? "m" : "d"} onPick={(v) => setMobile(v === "m")} options={[["d", "Laptop"], ["m", "Phone"]]} />
        <Seg label="Working" value={form} onPick={setForm} options={[["", "Default"], ["steps", "Steps"], ["canvas", "Canvas"]]} />
        {!mobile && <Seg label="Split" value={split} onPick={setSplit} options={[["", "Default"], ["23", "2:3"], ["11", "1:1"], ["32", "3:2"], ["21", "2:1"]]} />}
      </div>
      <p className="mt-3 text-sm text-slate-500">{ex.note} <a href={src} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">Open {ex.page}</a></p>

      <div ref={box} className="mt-4 flex justify-center">
        <div style={{ width: size.w * scale, height: size.h * scale }} className={`overflow-hidden border border-slate-300 bg-white shadow-card ${mobile ? "rounded-[28px] border-2" : "rounded-2xl"}`}>
          <iframe key={src} src={src} title="Studio layout" style={{ width: size.w, height: size.h, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }} />
        </div>
      </div>
    </div>
  );
}

export default function StudioLayouts() {
  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-800">← Home</a>
        <h1 className="mt-2 text-3xl font-semibold">Studio layout guide</h1>
        <p className="mt-1 text-sm text-slate-500">How every Decision and Mechanics tool shows its working. The real Studio page, at a real laptop or phone width.</p>
        <LayoutGuide />
      </div>
    </div>
  );
}
