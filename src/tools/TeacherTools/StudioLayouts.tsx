import { useEffect, useRef, useState } from "react";

// Studio layouts — each working layout shown as the REAL Studio page (the real question, the real working pop-up opened part-way through), in an
// iframe at a real laptop width (1366×768) or a real phone width (390×800), so what is judged here is exactly what is built and cannot drift from it.
// Pages open with ?working=1&wstep=N (StudioSkill, WorkingPopup). Developing-tools mode only.

type Layout = { id: string; name: string; parts: string; page: string; url: string; step: number; phoneOnly?: boolean };
const Q = "&level=1&seed=11";
const LAYOUTS: Layout[] = [
  { id: "steps-devpic", name: "Steps + developing picture", parts: "Working steps · developing picture", page: "Augmenting flows", url: `/studio-flow-augment?tool=augment${Q}`, step: 3 },
  { id: "steps-static", name: "Steps + static diagram", parts: "Working steps · static diagram", page: "Work done", url: `/studio-work-done?tool=fd${Q}`, step: 2 },
  { id: "canvas-devpic", name: "Working canvas + developing picture", parts: "Working canvas · developing picture", page: "Graphical linear programming", url: `/studio-graphical?tool=region${Q}`, step: 3 },
  { id: "pages-steps", name: "Picture pages + working", parts: "Picture pages · working", page: "Mixed strategies", url: `/studio-game-mixed?tool=gtMixGraph${Q}`, step: 3 },
  { id: "two-pictures", name: "Two pictures: second one over the steps (laptop)", parts: "Network large on the left; the matrix where a static diagram sits, over the steps; tap it to swap", page: "Minimum spanning tree (Prim's on a table)", url: `/studio-minimum-spanning-tree?tool=primMatrix${Q}`, step: 3 },
  { id: "two-above", name: "Two pictures: small one above", parts: "Network + matrix: one large, one small row above it; tap the small one to swap", page: "Minimum spanning tree (Prim's on a table)", url: `/studio-minimum-spanning-tree?tool=primMatrix${Q}&focus=above`, step: 3, phoneOnly: true },
  { id: "two-corner", name: "Two pictures: small one in the corner", parts: "Network + matrix: one large, one small in its corner; tap the small one to swap", page: "Minimum spanning tree (Prim's on a table)", url: `/studio-minimum-spanning-tree?tool=primMatrix${Q}&focus=corner`, step: 3, phoneOnly: true },
  { id: "steps-only", name: "Steps only", parts: "Working steps", page: "Formulating linear programmes", url: `/studio-formulating?tool=constraint${Q}`, step: 2 },
];

const DESKTOP = { w: 1366, h: 768 }, MOBILE = { w: 390, h: 800 };

export default function StudioLayouts() {
  const [id, setId] = useState(LAYOUTS[0].id);
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState(true);   // working open, or the question page it sits over
  const box = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(1000);
  useEffect(() => {
    const measure = () => setAvail(box.current?.clientWidth ?? 1000);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const layout = LAYOUTS.find((l) => l.id === id)!;
  const size = mobile ? MOBILE : DESKTOP;
  const scale = mobile ? 1 : Math.min(1, avail / size.w);
  const src = `${layout.url}${open ? `&working=1&wstep=${layout.step}` : ""}`;
  const pill = (on: boolean) => `rounded-full border px-3 py-1 text-sm font-semibold ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`;

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-800">← Home</a>
        <h1 className="mt-2 text-3xl font-semibold">Studio layouts</h1>
        <p className="mt-1 text-sm text-slate-500">Each layout is the real Studio page, at a real laptop or phone width. Click inside it to use it as normal.</p>

        <div className="mt-5 flex flex-wrap gap-2">{LAYOUTS.map((l, i) => <button key={l.id} onClick={() => { setId(l.id); if (l.phoneOnly) setMobile(true); }} className={pill(l.id === id)}>{i + 1} · {l.name}</button>)}</div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button onClick={() => setMobile(false)} className={pill(!mobile)}>Desktop</button>
          <button onClick={() => setMobile(true)} className={pill(mobile)}>Mobile</button>
          <span className="mx-1 text-slate-300">|</span>
          <button onClick={() => setOpen(true)} className={pill(open)}>Working open</button>
          <button onClick={() => setOpen(false)} className={pill(!open)}>Question page</button>
          <a href={src} target="_blank" rel="noreferrer" className="ml-2 text-sm text-indigo-600 hover:underline">Open the page itself</a>
        </div>
        <p className="mt-2 text-sm text-slate-500"><b>{layout.parts}</b> · shown on <b>{layout.page}</b> · {size.w} × {size.h}</p>

        <div ref={box} className="mt-4 flex justify-center">
          <div style={{ width: size.w * scale, height: size.h * scale }} className={`overflow-hidden border border-slate-300 bg-white shadow-card ${mobile ? "rounded-[28px] border-2" : "rounded-2xl"}`}>
            <iframe key={`${src}|${mobile}`} src={src} title={layout.name} style={{ width: size.w, height: size.h, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }} />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-400">If "View as" in the home menu is set to Mobile, Tablet or Desktop, it applies inside these frames too; leave it on Auto.</p>
      </div>
    </div>
  );
}
