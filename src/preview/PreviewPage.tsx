import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Controls } from "./Controls";
import { ChevronRight, ChevronLeft, Maximize, Minimize, Touchpad, MousePointer2, ArrowLeft, Flag, Home, LogOut, Maximize2, Monitor, MoveHorizontal, RotateCw, Search, Smartphone, Minus, Plus, MoreHorizontal, X } from "lucide-react";
import { unlockDevMode, useDevMode } from "../devMode";
import { useAuditStore } from "../audit/useAuditStore";
import { useProjectPlan } from "../projectPlan/useProjectPlan";
import { CATEGORIES } from "../registry";
import { PAGE_BG } from "../shared/colors";
import { coarsePointer, PREVIEW_FRAME } from "../shared/layoutMode";
import { addFlag, customSize, framedPath, PREVIEW_SIZES, scaleOf, sizeOf, type Fit, type PreviewSize } from "./preview";

const tools = CATEGORIES.flatMap(category => category.tools);
/** the sub-tool a page is on; a topic page is on an area, or on its terms or takeaways */
const subOf = (path: string) => { const q = new URLSearchParams(path.split("#")[0].split("?")[1]); return q.get("tool") ?? q.get("area") ?? (q.get("section") === "terms" ? q.get("view") ?? "terms" : null); };
const toolAt = (path: string) => tools.find(t => t.path.toLowerCase() === path.split(/[?#]/)[0].replace(/\/$/, "").toLowerCase());

const button = "flex h-11 min-w-11 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium text-slate-700 active:bg-slate-100 disabled:opacity-35";
const option = "flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-2 py-3 text-sm font-medium text-slate-800 active:bg-indigo-100";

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
  return <div className={`relative ${option}`}>
    {icon}{label}
    <select aria-label={label} value={value} onChange={e => onPick(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">{children}</select>
  </div>;
}

export default function PreviewPage() {
  const params = useRef(new URLSearchParams(window.location.search));
  const audit = useRef(params.current.get("audit")?.split("|"));   // opened from /audit: "tool|sub-tool|seed"
  const { store, save: saveAudit } = useAuditStore(!!audit.current);
  const [flagged, setFlagged] = useState(false);
  function flagForAudit() {
    const at = currentPath() ?? path;
    const id = `${audit.current![0]}/${subOf(at) ?? audit.current![1]}`;   // the sub-tool on screen, which may have been changed in here
    const entry = store[id] ?? { marks: {}, note: "", flags: [] };
    if (!entry.flags.includes(at)) saveAudit(id, { ...entry, flags: [...entry.flags, at] });
    setFlagged(true);
    window.setTimeout(() => setFlagged(false), 2000);
  }
  const leave = () => {
    if (!audit.current) { window.location.href = path; return; }
    const [tool, sub, seed] = audit.current, at = currentPath() ?? path;
    window.location.href = `/audit?${new URLSearchParams({ tool, sub: subOf(at) ?? sub, seed, ...(at.startsWith("/studio-") || at.includes("section=") ? { at } : {}) })}`;
  };
  const [start, setStart] = useState(() => framedPath(params.current.get("path")));
  const [path, setPath] = useState(start);
  const [size, setSize] = useState<PreviewSize>(() => sizeOf(params.current.get("size")));
  const [fit, setFit] = useState<Fit>("screen");
  const [zoom, setZoom] = useState(1);
  const [flagging, setFlagging] = useState<{ path: string; view: string }>();
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState({ width: 0, height: 0 });
  const landscape = useLandscape();
  const menu = useRef<HTMLDialogElement>(null);
  const cursor = useRef<SVGSVGElement>(null);
  const devMode = useDevMode();
  const [admin, setAdmin] = useState(() => params.current.get("view") === "admin");
  const view = admin && devMode ? "Admin" : "Public";
  function currentPath() {
    const at = frame.current?.contentDocument?.location;
    return at && at.href !== "about:blank" ? framedPath(at.pathname + at.search + at.hash) : undefined;
  }
  function switchView(next: boolean) {
    if (admin !== next) {
      const here = currentPath() ?? path;
      setStart(here);
      setPath(here);
      setAdmin(next);
    }
    menu.current?.close();
  }
  const [portraitPad, setPortraitPad] = useState(false);
  const [landscapePad, setLandscapePad] = useState(coarsePointer);
  const [collapsed, setCollapsed] = useState(false);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const [fullscreen, setFullscreen] = useState(!!document.fullscreenElement);
  const trackpad = landscape ? landscapePad : portraitPad;
  const hidden = landscape && collapsed;
  useEffect(() => {
    const changed = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  const [point, setPoint] = useState({ x: size.width / 2, y: size.height / 2 });
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(() => {
    try { return localStorage.getItem("preview-sizes")?.split(",").filter(id => customSize(id)) ?? []; }
    catch { return []; }
  });
  function saveSizes(ids: string[]) {
    setSaved(ids);
    try { localStorage.setItem("preview-sizes", ids.join(",")); } catch { /* session only */ }
  }
  function choose(id: string) {
    if (id === "edit") { setEditing(true); return; }
    const next = sizeOf(id);
    setSize(next);
    setPoint({ x: next.width / 2, y: next.height / 2 });
    setZoom(1);
    setFit("screen");
    setEditing(false);
  }
  const custom = Array.from(new Set([...saved, ...(customSize(size.id) ? [size.id] : [])]));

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
      const here = currentPath();
      if (here) setPath(here);
    }, 500);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    window.history.replaceState(window.history.state, "", `/preview?${new URLSearchParams({ size: size.id, path, view: admin ? "admin" : "public", ...(audit.current ? { audit: audit.current.join("|") } : {}) })}`);
  }, [size, path, admin]);

  const go = (to: string) => frame.current?.contentWindow?.location.assign(to);
  const scale = scaleOf(size, room, fit, zoom);
  const tool = toolAt(path);
  const previousScale = useRef(0);
  useLayoutEffect(() => {
    const el = stage.current!;
    const center = previousScale.current !== scale;
    previousScale.current = scale;
    if (!trackpad) return;
    function follow(value: number, offset: number, length: number) {
      const at = value * scale;
      return center ? at - length / 2 : Math.max(at - length + 28, Math.min(offset, at - 28));
    }
    el.scrollLeft = follow(point.x, el.scrollLeft, el.clientWidth);
    el.scrollTop = follow(point.y, el.scrollTop, el.clientHeight);
  }, [point, scale, trackpad]);

  // Keep the tip on the target, letting the arrow extend past the clipped frame.
  useLayoutEffect(() => {
    if (!trackpad) return;
    const el = stage.current!;
    function position() {
      const rect = frame.current?.getBoundingClientRect();
      if (!rect || !cursor.current) return;
      const visible = el.getBoundingClientRect();
      const x = rect.left + point.x * scale, y = rect.top + point.y * scale;
      cursor.current.style.visibility = x < visible.left || x > visible.right || y < visible.top || y > visible.bottom ? "hidden" : "visible";
      cursor.current.style.left = (x - 4) + "px";
      cursor.current.style.top = (y - 4) + "px";
    }
    position();
    el.addEventListener("scroll", position);
    return () => el.removeEventListener("scroll", position);
  }, [trackpad, point, scale, room]);

  function move(dx: number, dy: number) {
    if (!dx && !dy) return;
    const speed = Math.min(1, 0.65 / scale);
    setPoint(p => ({
      x: Math.max(0, Math.min(size.width - 1, p.x + dx * speed)),
      y: Math.max(0, Math.min(size.height - 1, p.y + dy * speed)),
    }));
  }

  return <div className={`fixed inset-0 flex ${landscape ? "flex-row" : "flex-col"}`} style={{ backgroundColor: "#dfe3ea", padding: "env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)" }}>
    <div ref={stage} data-preview-stage className="flex min-h-0 min-w-0 flex-1 overflow-auto [scrollbar-width:none]">
      <div className="relative m-auto shrink-0 overflow-hidden shadow-lift" style={{ width: size.width * scale, height: size.height * scale }}>
        <iframe key={String(admin)} data-audit={audit.current ? "" : undefined} data-preview-view={admin ? "admin" : "public"} ref={frame} name={PREVIEW_FRAME} title="Preview" src={start}
          style={{ width: size.width, height: size.height, border: 0, transform: `scale(${scale})`, transformOrigin: "top left", backgroundColor: PAGE_BG }} />
      </div>
    </div>
    {audit.current && !landscape && <p className="pointer-events-none fixed inset-x-0 top-4 text-center text-sm font-semibold text-slate-600">Turn your phone sideways for a bigger laptop screen</p>}
    {trackpad && <MousePointer2 ref={cursor} data-cursor className="pointer-events-none fixed z-[2] fill-indigo-700 text-white drop-shadow-md" size={25} />}

    {trackpad && !editing && flagging === undefined && <Controls key={String(admin) + landscape} landscape={landscape}
      slot={slot} zoom={factor => setZoom(z => Math.max(1, Math.min(4, z * factor)))} frame={frame} point={point} move={move} />}
    {hidden ? <button aria-label="Show toolbar" onClick={() => setCollapsed(false)}
      className="absolute right-[env(safe-area-inset-right)] top-1/2 z-[3] grid h-12 w-8 -translate-y-1/2 place-items-center rounded-l-xl bg-white/90 text-indigo-700 shadow-md">
      <ChevronLeft size={20} />
    </button> : <nav aria-label="Preview controls" className={`flex shrink-0 items-center justify-evenly bg-white p-1 shadow-sm ${landscape ? "relative z-[3] w-14 flex-col overflow-y-auto [&>button]:shrink-0 [&>button]:h-[clamp(32px,11dvh,40px)] [&>div>button]:h-[clamp(32px,11dvh,44px)]" : "h-14"}`}>
      {landscape && <button aria-label="Hide toolbar" className={button} onClick={() => setCollapsed(true)}><ChevronRight size={18} /></button>}
      <button className={button + (trackpad ? " bg-indigo-100 text-indigo-800" : "")} aria-label="Trackpad" aria-pressed={trackpad} onClick={() => landscape ? setLandscapePad(!trackpad) : setPortraitPad(!trackpad)}>
        <Touchpad size={19} />Pad
      </button>
      {landscape && trackpad && <div ref={setSlot} onMouseDown={e => e.preventDefault()} className="flex w-full shrink-0 flex-col gap-1 [&>button]:text-[11px]" />}
      <div className={`flex shrink-0 items-center rounded-2xl bg-slate-100 ${landscape ? "flex-col-reverse" : ""}`}>
        <button className={button} aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1, z / 1.25))}><Minus size={18} /></button>
        {!landscape && <button className={button + " tabular-nums"} aria-label="Reset zoom" onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</button>}
        <button className={button} aria-label="Zoom in" disabled={zoom >= 4} onClick={() => setZoom(z => Math.min(4, z * 1.25))}><Plus size={18} /></button>
      </div>
      {/* one tap between the phone's own layout and the laptop's, on the same page */}
      <button className={button} aria-label={size.id === "phone" ? "Show the laptop view" : "Show the phone view"} onClick={() => choose(size.id === "phone" ? "laptop" : "phone")}>
        {size.id === "phone" ? <Monitor size={18} /> : <Smartphone size={18} />}{size.id === "phone" ? "Laptop" : "Phone"}
      </button>
      {audit.current && <button className={button} aria-label="Back to the audit" onClick={leave}><ArrowLeft size={18} />Audit</button>}
      <button className={button + (flagged ? " bg-amber-100 text-amber-800" : "")} aria-label="Flag a problem" onClick={() => audit.current ? flagForAudit() : setFlagging({ path: currentPath() ?? path, view })}><Flag size={18} />{flagged ? "Saved" : "Flag"}</button>
      <button className={button} aria-label="More options" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><MoreHorizontal size={20} />More</button>
    </nav>}

    <dialog ref={menu} aria-label="Preview options" className="m-auto max-h-[92dvh] w-[min(92vw,400px)] rounded-3xl bg-white p-4 text-slate-800 shadow-xl backdrop:bg-slate-950/30"
      onClick={e => { if (e.target === e.currentTarget) menu.current?.close(); }}>
      <div className="mb-3 flex items-center justify-between">
        <div><h2 className="font-semibold">Preview options</h2>
          <p className="text-sm text-slate-500">{size.label} · {size.width} × {size.height}</p>
        </div>
        <button className={button} aria-label="Close options" onClick={() => menu.current?.close()}><X size={20} /></button>
      </div>
      {landscape && <>
        <div role="group" aria-label="Landscape input" className="flex gap-1 rounded-xl bg-slate-100 p-1">
          {[true, false].map(usePad => {
            const selected = landscapePad === usePad;
            return <button key={String(usePad)} aria-pressed={selected}
              className={"flex-1 rounded-lg py-2 text-sm font-semibold " + (selected ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600")}
              onClick={() => {
                setLandscapePad(usePad);
                menu.current?.close();
              }}>{usePad ? "Screen pad" : "Touch"}</button>;
          })}
        </div>
        <p className="my-2 text-xs text-slate-600">On the pad, swipe to move and tap to click. Scroll with two fingers or pinch to zoom.</p>
        <div className="mb-3 flex gap-2">
          <button className={option + " flex-1"} onClick={() => { setZoom(1); menu.current?.close(); }}>Reset zoom · {Math.round(zoom * 100)}%</button>
          {document.fullscreenEnabled && <button className={option + " flex-1"} onClick={() => {
            menu.current?.close();
            const request = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
            void request.catch(() => setCollapsed(true));
          }}>{fullscreen ? <><Minimize size={16} />Exit full screen</> : <><Maximize size={16} />Full screen</>}</button>}
        </div>
      </>}
      <div role="group" aria-label="Preview as" className="mb-3 flex gap-1 rounded-xl bg-slate-100 p-1">
        {(["Public", "Admin"] as const).map(label => <button key={label}
          disabled={label === "Admin" && !devMode} aria-pressed={view === label}
          className={"flex-1 rounded-lg py-2 text-sm font-semibold disabled:opacity-40 " + (view === label ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600")}
          onClick={() => switchView(label === "Admin")}>{label}</button>)}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Picker label="Open a tool" icon={<Search size={18} />} value={tool?.path ?? ""} onPick={value => { menu.current?.close(); go(value); }}>
          <option value="" disabled>Open a tool…</option>
          {CATEGORIES.map(category => <optgroup key={category.name} label={category.name}>
            {category.tools.filter(t => t.enabled !== false || view === "Admin").map(t => <option key={t.id} value={t.path}>{t.name}</option>)}
          </optgroup>)}
        </Picker>
        <Picker label="Screen size" icon={<Monitor size={18} />} value={size.id} onPick={value => { menu.current?.close(); choose(value); }}>
          {[...PREVIEW_SIZES, ...custom.map(sizeOf)].map(s => <option key={s.id} value={s.id}>{s.label} ({s.width} × {s.height})</option>)}
          <option value="edit">Add or manage sizes…</option>
        </Picker>
        <button className={option + " col-span-2"} onClick={() => { menu.current?.close(); setFit(fit === "screen" ? "width" : "screen"); setZoom(1); }}>
          {fit === "screen" ? <><MoveHorizontal size={18} />Fill the width</> : <><Maximize2 size={18} />Show the whole screen</>}
        </button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1 border-t border-slate-200 pt-3">
        <button className={button} onClick={() => { menu.current?.close(); frame.current?.contentWindow?.history.back(); }}><ArrowLeft size={18} />Back</button>
        <button className={button} onClick={() => { menu.current?.close(); go("/"); }}><Home size={18} />Site home</button>
        <button className={button} onClick={() => { menu.current?.close(); frame.current?.contentWindow?.location.reload(); }}><RotateCw size={18} />Reload</button>
      </div>
      <button className={option + " mt-2 w-full !bg-indigo-50 !text-indigo-800"} onClick={leave}><LogOut size={18} />{audit.current ? "Back to the audit" : "Leave the preview"}</button>
    </dialog>

    {editing && <div className="fixed inset-0 z-10 overflow-auto bg-slate-950/40 p-4">
      <form role="dialog" aria-label="Custom screens" className="mx-auto my-4 max-w-sm space-y-4 rounded-3xl bg-white p-5 text-slate-800 shadow-xl" onSubmit={e => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const id = Number(data.get("width")) + "x" + Number(data.get("height"));
        if (customSize(id)) { saveSizes(Array.from(new Set([...saved, id]))); choose(id); }
      }}>
        <h2 className="text-lg font-semibold">Laptop screen sizes</h2>
        <p className="text-sm text-slate-600">Use the browser’s inner width and height in CSS pixels at 100% zoom. Saved on this device.</p>
        <div className="flex gap-3">{["width","height"].map((axis,i) => <label key={axis} className="min-w-0">{i ? "Height" : "Width"}
          <input name={axis} type="number" inputMode="numeric" required min={i ? 240 : 320} max={i ? 4320 : 7680} defaultValue={i ? size.height : size.width} className="mt-1 w-full rounded-xl border border-slate-300 p-2" />
        </label>)}</div>
        {saved.map(id => <div className="flex justify-between" key={id}>
          <button type="button" className="py-2 text-indigo-700" onClick={() => choose(id)}>{id.replace("x"," × ")}</button>
          <button type="button" className="px-2 text-sm" onClick={() => { saveSizes(saved.filter(v => v !== id)); if (size.id === id) choose("laptop"); }}>Remove</button>
        </div>)}
        <div className="flex justify-end gap-4"><button type="button" onClick={() => setEditing(false)}>Cancel</button>
          <button className="rounded-xl bg-indigo-700 px-4 py-3 text-white">Save and use</button></div>
      </form>
    </div>}
    {flagging !== undefined && <FlagSheet path={flagging.path} view={flagging.view} size={size} onClose={() => setFlagging(undefined)} />}
  </div>;
}

function FlagSheet({ path, view, size, onClose }: { path: string; view: string; size: PreviewSize; onClose: () => void }) {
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
      detail: `Flagged in the preview, ${date}. ${view} view. ${size.label} ${size.width} × ${size.height}. Page: ${path}`,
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
          <p className="truncate text-xs text-slate-500">{view} view · {tool?.name ?? path} · {size.label}</p>
          <textarea autoFocus rows={3} aria-label="What is wrong?" placeholder="What is wrong?" value={note} onChange={e => setNote(e.target.value)} className={field} />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={!plan || saving || !note.trim()} className={primary}>{saving ? "Saving…" : plan ? "Save flag" : "Loading…"}</button>
        </form>}
    </div>
  </div>;
}
