import { ToolPicker } from "./EditorPickers";
import { QuestionLayoutPicker } from "./QuestionLayoutPicker";
import { useEffect, useRef, useState } from "react";
import { Eye, RefreshCw, X } from "lucide-react";
import type { ToolConfig } from "../shared";
import { DifficultyToggle } from "../shared/components/DifficultyToggle";
import { InlineMath } from "../shared/components/MathRenderer";
import { resolveMultiSelectValues, unmetRequires } from "../shared/helpers";
import { loadConfig, offered } from "./generators";
import { SlideCanvas } from "./SlideCanvas";
import { CANVAS_W, type DeckElement, type GeneratorPreset } from "./types";

export type GeneratorElement = Extract<DeckElement, { kind: "generator" | "worksheet" | "practice" }>;
const field = "min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500";
const summary = "cursor-pointer pt-3 text-sm font-medium text-slate-700";
const heading = "mb-2 block text-sm font-semibold text-slate-700";

/** An isolated draft: applying is one editor change; cancelling never changes the slide. Native dialog provides
 *  focus trapping, Escape and an inert editor underneath (including on narrow screens). */
export function GeneratorDialog({ start, brief, onApply, onClose }: { start: GeneratorElement; brief?: string; onApply: (el: GeneratorElement) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [draft, setDraft] = useState(start);
  const [cfg, setCfg] = useState<ToolConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [previewWidth, setPreviewWidth] = useState(480);
  const preset = draft.kind === "practice" ? draft.generator! : draft.preset;
  const edited = useRef(false);
  const patch = (p: Partial<GeneratorElement>) => {
    edited.current = true;
    setDraft(d => ({ ...d, ...p } as GeneratorElement));
  };
  const cancel = () => {
    if (!edited.current || window.confirm("Discard your changes to the generator settings?")) onClose();
  };
  const setPreset = (p: GeneratorPreset) => patch(draft.kind === "practice" ? { generator: p } : { preset: p });

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  useEffect(() => {
    let active = true;
    setLoading(true); setCfg(null);
    void loadConfig(draft.tool).then((c) => {
      if (!active) return;
      setCfg(c); setLoading(false);
      if (c) setDraft((d) => {
        const p = d.kind === "practice" ? d.generator! : d.preset;
        const sub = p.sub && c.tools[p.sub] ? p.sub : Object.keys(c.tools)[0];
        const levels = c.tools[sub].levels ?? ["level1", "level2", "level3"];
        const next = { ...p, sub, level: levels.includes(p.level) ? p.level : levels[0] as GeneratorPreset["level"] };
        return d.kind === "practice" ? { ...d, generator: next } : { ...d, preset: next };
      });
    });
    return () => { active = false; };
  }, [draft.tool]);
  useEffect(() => {
    const el = preview.current!;
    const ro = new ResizeObserver(() => setPreviewWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const sub = cfg && preset.sub && cfg.tools[preset.sub] ? preset.sub : cfg ? Object.keys(cfg.tools)[0] : "";
  const options = cfg ? offered(cfg, sub, preset.level) : null;
  const values = resolveMultiSelectValues(options?.pools ?? [], preset.multiSelect ?? {});
  const offeredValues = new Set(options?.pools.flatMap((p) => p.options.map((o) => o.value)));
  const levels = cfg?.tools[sub]?.levels ?? ["level1", "level2", "level3"];
  const previewEl: DeckElement = draft.kind === "worksheet"
    ? { ...draft, x: 60, y: 70, w: 1480, h: 760 }
    : { ...draft, kind: "generator", preset, seed: "seed" in draft ? draft.seed : 1, x: 80, y: 60, w: 1440, h: 780 };

  return (
    <dialog ref={dialog} aria-labelledby="generator-title" onCancel={(e) => { e.preventDefault(); cancel(); }}
      onClick={(e) => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) cancel(); } }}
      className={`m-auto max-h-[94dvh] w-[calc(100%_-_1rem)] ${showPreview ? "max-w-6xl" : "max-w-xl"} overflow-hidden rounded-2xl border border-slate-300 bg-[#f8f9fb] p-0 text-slate-900 shadow-lift backdrop:bg-slate-900/40`}>
      <div className="flex max-h-[94dvh] flex-col">
        <header className="flex shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-5 py-3 sm:px-6">
          <h2 id="generator-title" className="mr-auto text-base font-semibold">{draft.kind === "worksheet" ? "Worksheet" : "Question generator"}</h2>
          <button aria-pressed={showPreview} onClick={() => setShowPreview(!showPreview)}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 aria-pressed:bg-blue-50 aria-pressed:text-blue-800"><Eye size={16}/>Preview</button>
          <button onClick={cancel} aria-label="Close generator configuration" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl hover:bg-slate-100"><X size={20} /></button>
        </header>
        <div className={`grid min-h-0 overflow-y-auto ${showPreview ? "lg:grid-cols-2" : ""}`}>
          <div className={`min-w-0 space-y-4 bg-white p-5 sm:p-6 ${showPreview ? "max-lg:hidden" : ""}`}>
            {brief?.trim() && <section aria-label="Slide brief" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"><span className="font-semibold">Slide brief: </span>{brief}</section>}
            <div><span className={heading}>Tool</span><ToolPicker value={draft.tool} onChange={(tool) => patch({ tool, ...(draft.kind === "practice" ? { generator: { level: "level1" } } : { preset: { level: "level1" } }) })} /></div>
            {loading ? <p role="status" className="text-sm text-slate-500">Loading the tool’s options…</p> : !cfg ? <p role="alert" className="text-sm text-red-700">This tool could not be loaded. Choose another tool or reopen the dialog.</p> : <>
              {Object.keys(cfg.tools).length > 1 && <label className="block"><span className={heading}>Question type</span>
                <select className={field} value={sub} onChange={event => {
                  const id = event.target.value;
                  const available = cfg.tools[id].levels ?? ["level1", "level2", "level3"];
                  setPreset({ sub: id, level: available.includes(preset.level) ? preset.level : available[0] as GeneratorPreset["level"] });
                }}>{Object.entries(cfg.tools).map(([id, t]) => <option key={id} value={id}>{t.name}</option>)}</select>
              </label>}
              <fieldset><legend className={heading}>Level</legend><DifficultyToggle value={preset.level} levels={levels} onChange={(level) => setPreset({ sub, level: level as GeneratorPreset["level"] })} fullWidth /></fieldset>
              {options && (options.pools.length > 0 || options.variables.some(v => draft.kind === "worksheet" || !v.worksheetOnly) || options.dropdown) &&
                <details className="space-y-3 border-t border-slate-100"><summary className={summary}>Question options</summary>
                {options?.pools.map((pool) => <fieldset key={pool.key}><legend className={heading}>{pool.label}</legend><div className="grid gap-2 sm:grid-cols-2">{pool.options.map((opt) => {
                  const checked = values[opt.value];
                  const unmet = unmetRequires(opt.requires, values, offeredValues).length > 0;
                  const last = checked && !pool.allowEmpty && !pool.exclusive && pool.options.filter((o) => values[o.value]).length === 1;
                  return <label key={opt.value} className={`flex min-h-9 items-center gap-2 rounded-lg border px-2 py-1 text-sm ${unmet ? "border-slate-200 text-slate-400" : checked ? "border-blue-300 bg-blue-50 text-blue-950" : "border-slate-300 text-slate-700"}`}>
                    <input type={pool.exclusive ? "radio" : "checkbox"} name={`generator-${pool.key}`} checked={checked} disabled={unmet || last} className="h-4 w-4 shrink-0 accent-blue-900" onChange={(e) => {
                      const next = { ...values };
                      if (pool.exclusive) pool.options.forEach((o) => { next[o.value] = o.value === opt.value; });
                      else next[opt.value] = e.target.checked;
                      setPreset({ ...preset, multiSelect: next });
                    }} /><span><InlineMath text={opt.label} />{opt.sub && <span className="block text-xs opacity-70">{opt.sub}</span>}{unmet && <span className="block text-xs">Requires another question option</span>}</span>
                  </label>;
                })}</div></fieldset>)}
                {options?.variables.filter((v) => draft.kind === "worksheet" || !v.worksheetOnly).map((v) => <label key={v.key} className="flex min-h-11 items-center gap-3 text-sm text-slate-700"><input type="checkbox" className="h-4 w-4 accent-blue-900" checked={preset.variables?.[v.key] ?? v.defaultValue} onChange={(e) => setPreset({ ...preset, variables: { ...preset.variables, [v.key]: e.target.checked } })} /><InlineMath text={v.label} /></label>)}
                {options?.dropdown && <label className="block"><span className={heading}>{options.dropdown.label}</span><select className={field} value={preset.dropdown ?? options.dropdown.defaultValue} onChange={(e) => setPreset({ ...preset, dropdown: e.target.value })}>{options.dropdown.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>}
                </details>}
            </>}
            {draft.kind === "worksheet" && <fieldset><legend className={heading}>Worksheet size</legend><div className="grid grid-cols-2 gap-3">{([['Questions', 'count', 24], ['Columns', 'cols', 4]] as const).map(([label, key, max]) => <label key={key} className="text-sm text-slate-600">{label}<input type="number" min={1} max={max} value={draft[key]} className={`${field} mt-1`} onChange={(e) => { const n = Number(e.target.value); if (Number.isFinite(n)) patch({ [key]: Math.max(1, Math.min(max, Math.round(n))) }); }} /></label>)}</div></fieldset>}
            {draft.kind !== "practice" && <details className="space-y-3 border-t border-slate-100">
              <summary className={summary}>{draft.kind === "generator" ? "Layout and instruction" : "Instruction"}</summary>
              {draft.kind === "generator" && <QuestionLayoutPicker value={draft} onChange={(display) => patch(display)} />}
              <label className="block"><span className={heading}>Instruction</span><input className={field} value={draft.prompt ?? ""} placeholder="Use the tool’s own instruction" onChange={(e) => patch({ prompt: e.target.value || undefined })} /></label></details>}
          </div>
          <aside className="min-w-0 p-5 sm:p-6 lg:border-l lg:border-slate-200" hidden={!showPreview}>
            <div className="sticky top-0 space-y-4"><div className="flex flex-wrap items-center gap-3"><h3 className="text-sm font-semibold">Preview</h3>{draft.kind !== "practice" && <button className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold hover:bg-slate-50" onClick={() => patch({ seed: Math.floor(Math.random() * 1e9) })}><RefreshCw size={16} />{draft.kind === "worksheet" ? "Different set" : "Different question"}</button>}</div>
              <div ref={preview} className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-card">{showPreview && !loading && cfg && <SlideCanvas key={JSON.stringify(draft)} slide={{ id: "generator-preview", title: "Preview", family: "practice", els: [previewEl] }} scale={Math.max(0.01, (previewWidth - 2) / CANVAS_W)} />}</div>
            </div>
          </aside>
        </div>
        <footer className="flex shrink-0 justify-end gap-3 border-t border-slate-200 bg-white px-5 py-3 sm:px-6">
          <button className="min-h-10 rounded-lg px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100" onClick={cancel}>Cancel</button>
          <button disabled={loading || !cfg} onClick={() => onApply(draft)} className="min-h-10 rounded-lg bg-blue-900 px-5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-40">Apply to slide</button>
        </footer>
      </div>
    </dialog>
  );
}
