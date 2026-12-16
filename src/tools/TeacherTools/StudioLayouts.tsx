import { useEffect, useRef, useState } from "react";

// Studio layouts — each working layout shown as the REAL Studio page (the real question, the real working pop-up opened part-way through), in an
// iframe at a real laptop width (1366×768) or a real phone width (390×800), so what is judged here is exactly what is built and cannot drift from it.
// Pages open with ?working=1&wstep=N (StudioSkill, WorkingPopup). Developing-tools mode only.

// The model: two layouts. "Picture + working" has a picture kind (developing, static, graph, pages, two pictures) and "Working only" has none; both take a working form
// (steps or canvas, each device's own default unless fixed) and are defined for a phone and a laptop. Each kind is shown on a real Studio page that uses it.
type Kind = { id: string; label: string; note: string; page: string; url: string; step: number };
const Q = "&level=1&seed=11";
const PICTURE_KINDS: Kind[] = [
  { id: "developing", label: "Developing", note: "A picture that redraws as you step", page: "Augmenting flows", url: `/studio-flow-augment?tool=augment${Q}`, step: 3 },
  { id: "static", label: "Static", note: "A fixed diagram that never changes", page: "Work done", url: `/studio-work-done?tool=fd${Q}`, step: 2 },
  { id: "graph", label: "Graph", note: "A graph that builds as you step", page: "Graphical linear programming", url: `/studio-graphical?tool=region${Q}`, step: 3 },
  { id: "paged", label: "Pages", note: "Several pictures as pages to swipe between", page: "Mixed strategies", url: `/studio-game-mixed?tool=gtMixGraph${Q}`, step: 3 },
  { id: "two", label: "Two pictures", note: "Laptop: the second picture over the steps, tap to swap. Phone: pages", page: "Minimum spanning tree (Prim's on a table)", url: `/studio-minimum-spanning-tree?tool=primMatrix${Q}`, step: 3 },
];
const ONLY: Kind = { id: "none", label: "No picture", note: "The working beside the prompt", page: "Formulating linear programmes", url: `/studio-formulating?tool=constraint${Q}`, step: 2 };

const DESKTOP = { w: 1366, h: 768 }, MOBILE = { w: 390, h: 800 };

export default function StudioLayouts() {
  const [withPicture, setWithPicture] = useState(true);
  const [kindId, setKindId] = useState(PICTURE_KINDS[0].id);
  const [mobile, setMobile] = useState(false);
  const [form, setForm] = useState<"" | "steps" | "canvas">("");   // the working's form: each device's own default (canvas on a phone, steps on a laptop), or fixed
  const [open, setOpen] = useState(true);   // working open, or the question page it sits over
  const box = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(1000);
  useEffect(() => {
    const measure = () => setAvail(box.current?.clientWidth ?? 1000);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const layout = withPicture ? PICTURE_KINDS.find((k) => k.id === kindId)! : ONLY;
  const size = mobile ? MOBILE : DESKTOP;
  const scale = mobile ? 1 : Math.min(1, avail / size.w);
  const src = `${layout.url}${open ? `&working=1&wstep=${layout.step}` : ""}${open && form ? `&form=${form}` : ""}`;
  const pill = (on: boolean) => `rounded-full border px-3 py-1 text-sm font-semibold ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`;

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-800">← Home</a>
        <h1 className="mt-2 text-3xl font-semibold">Studio layouts</h1>
        <p className="mt-1 text-sm text-slate-500">Each layout is the real Studio page, at a real laptop or phone width. Click inside it to use it as normal.</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="w-20 text-xs font-semibold uppercase tracking-wider text-slate-400">Layout</span>
          <button onClick={() => setWithPicture(true)} className={pill(withPicture)}>Picture + working</button>
          <button onClick={() => setWithPicture(false)} className={pill(!withPicture)}>Working only</button>
        </div>
        {withPicture && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="w-20 text-xs font-semibold uppercase tracking-wider text-slate-400">Picture</span>
            {PICTURE_KINDS.map((k) => <button key={k.id} onClick={() => setKindId(k.id)} className={pill(k.id === kindId)}>{k.label}</button>)}
          </div>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="w-20 text-xs font-semibold uppercase tracking-wider text-slate-400">Device</span>
          <button onClick={() => setMobile(false)} className={pill(!mobile)}>Desktop</button>
          <button onClick={() => setMobile(true)} className={pill(mobile)}>Mobile</button>
          <span className="mx-1 text-slate-300">|</span>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Working</span>
          <button onClick={() => setOpen(true)} className={pill(open)}>Working open</button>
          <button onClick={() => setOpen(false)} className={pill(!open)}>Question page</button>
          <span className="mx-1 text-slate-300">|</span>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Form</span>
          <button onClick={() => setForm("")} className={pill(form === "")}>Device default</button>
          <button onClick={() => setForm("steps")} className={pill(form === "steps")}>Steps</button>
          <button onClick={() => setForm("canvas")} className={pill(form === "canvas")}>Canvas</button>
          <a href={src} target="_blank" rel="noreferrer" className="ml-2 text-sm text-indigo-600 hover:underline">Open the page itself</a>
        </div>
        <p className="mt-2 text-sm text-slate-500"><b>{layout.label}</b>: {layout.note} · shown on <b>{layout.page}</b> · {size.w} × {size.h}</p>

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
