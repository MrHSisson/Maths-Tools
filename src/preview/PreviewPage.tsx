import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, Flag, Home, LogOut, Maximize2, Monitor, MoveHorizontal, RotateCw, Search, ZoomIn, ZoomOut } from "lucide-react";
import { unlockDevMode, useDevMode } from "../devMode";
import { useProjectPlan } from "../projectPlan/useProjectPlan";
import { CATEGORIES } from "../registry";
import { PAGE_BG } from "../shared/colors";
import { PREVIEW_FRAME } from "../shared/layoutMode";
import { addFlag, framedPath, PREVIEW_SIZES, scaleOf, sizeOf, type Fit, type PreviewSize } from "./preview";

const tools = CATEGORIES.flatMap(category => category.tools);
const toolAt = (path: string) => tools.find(t => t.path.toLowerCase() === path.split(/[?#]/)[0].replace(/\/$/, "").toLowerCase());

const button = "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 shadow-card active:bg-slate-100";

function useLandscape() {
  const [landscape, setLandscape] = useState(() => window.innerWidth > window.innerHeight);
  useEffect(() => {
    const on = () => setLandscape(window.innerWidth > window.innerHeight);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return landscape;
}

/** An icon button with the phone's own picker laid over it. */
function Picker({ label, icon, value, onPick, children }: { label: string; icon: ReactNode; value: string; onPick: (v: string) => void; children: ReactNode }) {
  return <div className={`relative ${button}`}>
    {icon}
    <select aria-label={label} value={value} onChange={e => onPick(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">{children}</select>
  </div>;
}

export default function PreviewPage() {
  const params = useRef(new URLSearchParams(window.location.search));
  const [start] = useState(() => framedPath(params.current.get("path")));
  const [path, setPath] = useState(start);
  const [size, setSize] = useState<PreviewSize>(() => sizeOf(params.current.get("size")));
  const [fit, setFit] = useState<Fit>("screen");
  const [zoom, setZoom] = useState(1);
  const [flagging, setFlagging] = useState<string>();
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState({ width: 0, height: 0 });
  const landscape = useLandscape();
  const devMode = useDevMode();

  useLayoutEffect(() => {
    const el = stage.current!;
    const measure = () => setRoom({ width: el.clientWidth, height: el.clientHeight });
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  // follow the frame as it moves about (tools rewrite their own address), so a reload or a saved link comes back to the same place
  useEffect(() => {
    const timer = window.setInterval(() => {
      const at = frame.current?.contentWindow?.location;
      if (!at || at.href === "about:blank") return;
      setPath(framedPath(at.pathname + at.search + at.hash));
    }, 500);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    window.history.replaceState(window.history.state, "", `/preview?${new URLSearchParams({ size: size.id, path })}`);
  }, [size, path]);

  const go = (to: string) => frame.current?.contentWindow?.location.assign(to);
  const scale = scaleOf(size, room, fit, zoom);
  const tool = toolAt(path);

  return <div className={`fixed inset-0 flex ${landscape ? "flex-row" : "flex-col"}`} style={{ backgroundColor: "#dfe3ea", padding: "env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)" }}>
    <div ref={stage} data-preview-stage className="flex min-h-0 min-w-0 flex-1 overflow-auto">
      <div className="m-auto shrink-0 overflow-hidden shadow-lift" style={{ width: size.width * scale, height: size.height * scale }}>
        <iframe ref={frame} name={PREVIEW_FRAME} title="Preview" src={start}
          style={{ width: size.width, height: size.height, border: 0, transform: `scale(${scale})`, transformOrigin: "top left", backgroundColor: PAGE_BG }} />
      </div>
    </div>

    {/* one narrow strip: Flag stays put, everything else scrolls */}
    <nav aria-label="Preview controls" className={`flex shrink-0 gap-1 p-1 ${landscape ? "w-12 flex-col" : "h-12 flex-row"}`} style={{ backgroundColor: PAGE_BG }}>
      <button type="button" className={`${button} !border-indigo-700 !bg-indigo-700 !text-white`} aria-label="Flag a problem" onClick={() => setFlagging(path)}><Flag size={18} /></button>
      <div data-preview-scroll className={`flex min-h-0 min-w-0 flex-1 gap-1 overscroll-contain [scrollbar-width:none] ${landscape ? "flex-col overflow-y-auto" : "flex-row overflow-x-auto"}`}>
        <button type="button" className={button} aria-label="Site home" onClick={() => go("/")}><Home size={18} /></button>
        <button type="button" className={button} aria-label="Back" onClick={() => frame.current?.contentWindow?.history.back()}><ArrowLeft size={18} /></button>
        <Picker label="Open a tool" icon={<Search size={18} />} value={tool?.path ?? ""} onPick={go}>
          <option value="" disabled>Open a tool…</option>
          {CATEGORIES.map(category => <optgroup key={category.name} label={category.name}>
            {category.tools.filter(t => t.enabled !== false || devMode).map(t => <option key={t.id} value={t.path}>{t.name}</option>)}
          </optgroup>)}
        </Picker>
        <Picker label="Screen size" icon={<Monitor size={18} />} value={size.id} onPick={id => { setSize(sizeOf(id)); setZoom(1); }}>
          {PREVIEW_SIZES.map(s => <option key={s.id} value={s.id}>{s.label} ({s.width} × {s.height})</option>)}
        </Picker>
        <button type="button" className={button} aria-label={fit === "screen" ? "Fill the width" : "Show the whole screen"} onClick={() => { setFit(fit === "screen" ? "width" : "screen"); setZoom(1); }}>
          {fit === "screen" ? <MoveHorizontal size={18} /> : <Maximize2 size={18} />}
        </button>
        <button type="button" className={button} aria-label="Zoom in" onClick={() => setZoom(z => Math.min(4, z * 1.25))}><ZoomIn size={18} /></button>
        <button type="button" className={button} aria-label="Zoom out" onClick={() => setZoom(z => Math.max(1, z / 1.25))}><ZoomOut size={18} /></button>
        <button type="button" className={button} aria-label="Reload" onClick={() => frame.current?.contentWindow?.location.reload()}><RotateCw size={18} /></button>
        <button type="button" className={button} aria-label="Leave the preview" onClick={() => { window.location.href = path; }}><LogOut size={18} /></button>
      </div>
    </nav>

    {flagging !== undefined && <FlagSheet path={flagging} size={size} onClose={() => setFlagging(undefined)} />}
  </div>;
}

function FlagSheet({ path, size, onClose }: { path: string; size: PreviewSize; onClose: () => void }) {
  const devMode = useDevMode();
  const { plan, saving, error, save } = useProjectPlan(devMode);
  const [note, setNote] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [savedOn, setSavedOn] = useState<string>();
  const tool = toolAt(path);

  async function logIn(event: FormEvent) {
    event.preventDefault();
    setLoginError(await unlockDevMode(password));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!plan || !note.trim()) return;
    const sub = new URLSearchParams(path.split("?")[1]).get("tool");
    const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    const next = addFlag(plan, {
      id: `flag-${Date.now().toString(36)}`,
      note,
      detail: `Flagged in the preview, ${date}. ${size.label} ${size.width} × ${size.height}. Page: ${path}`,
      cards: tool ? [...(sub ? [`subtool:${tool.id}:${sub}`] : []), tool.id] : [],
    });
    if (await save(next.plan)) setSavedOn(next.card);
  }

  const field = "w-full rounded-xl border border-slate-300 px-3 py-2 text-base text-slate-900";
  const primary = "min-h-11 rounded-full bg-indigo-700 px-5 text-sm font-semibold text-white disabled:opacity-40";
  return <div role="dialog" aria-modal="true" aria-label="Flag a problem" className="fixed inset-0 z-10 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-3">
    <div className="w-full max-w-md rounded-2xl border border-slate-300 bg-white p-4 shadow-lift">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-900">{savedOn ? "Flag saved" : "Flag a problem"}</h2>
        <button type="button" onClick={onClose} className="min-h-11 px-2 text-sm font-semibold text-slate-500">Close</button>
      </div>
      {savedOn ? <p className="text-sm text-slate-600">Added to Fixes on “{savedOn}” in the Project dashboard.</p>
        : !devMode ? <form onSubmit={logIn} className="space-y-2">
          <p className="text-sm text-slate-600">Log in to save flags.</p>
          <input type="password" autoFocus aria-label="Admin password" value={password} onChange={e => setPassword(e.target.value)} className={field} />
          {loginError && <p role="alert" className="text-sm text-red-700">{loginError}</p>}
          <button type="submit" disabled={!password} className={primary}>Log in</button>
        </form>
        : <form onSubmit={submit} className="space-y-2">
          <p className="truncate text-xs text-slate-500">{tool?.name ?? path} · {size.label}</p>
          <textarea autoFocus rows={3} aria-label="What is wrong?" placeholder="What is wrong?" value={note} onChange={e => setNote(e.target.value)} className={field} />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={!plan || saving || !note.trim()} className={primary}>{saving ? "Saving…" : plan ? "Save flag" : "Loading…"}</button>
        </form>}
    </div>
  </div>;
}
