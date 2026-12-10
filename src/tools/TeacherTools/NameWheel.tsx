import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Home, Plus, Copy, Trash2, X, Settings, Maximize, Minimize } from "lucide-react";
import { PAGE_BG } from "../../shared/colors";
import { useLayoutMode } from "../../shared/layoutMode";
import { Confetti } from "../../shared/components/Confetti";
import { Balloons } from "../../shared/components/Balloons";
import { Fireworks } from "../../shared/components/Fireworks";

// Name Wheel: pick a name at random from a list, with optional extra entries per name. Several wheels can be saved
// (one per class, say) and are kept on this device only (localStorage); nothing is sent anywhere. Standalone classroom sandbox.

const KEY = "name-wheels-v2";
const OLD_KEY = "name-wheel-v1";   // the single-wheel version: carried over as the first wheel
const TAU = Math.PI * 2;
const MAX_ENTRIES = 600;
const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

interface Palette { name: string; colours: { bg: string; fg: string }[] }
const PALETTES: Record<string, Palette> = {
  bright: { name: "Bright", colours: [{ bg: "#2563eb", fg: "#ffffff" }, { bg: "#f59e0b", fg: "#1e293b" }, { bg: "#10b981", fg: "#ffffff" }, { bg: "#e11d48", fg: "#ffffff" }, { bg: "#7c3aed", fg: "#ffffff" }, { bg: "#0891b2", fg: "#ffffff" }] },
  soft: { name: "Soft", colours: [{ bg: "#bfdbfe", fg: "#1e293b" }, { bg: "#fde68a", fg: "#1e293b" }, { bg: "#bbf7d0", fg: "#1e293b" }, { bg: "#fecdd3", fg: "#1e293b" }, { bg: "#ddd6fe", fg: "#1e293b" }, { bg: "#a5f3fc", fg: "#1e293b" }] },
  blues: { name: "Blues", colours: [{ bg: "#1e3a8a", fg: "#ffffff" }, { bg: "#2563eb", fg: "#ffffff" }, { bg: "#60a5fa", fg: "#1e293b" }, { bg: "#dbeafe", fg: "#1e293b" }] },
  festive: { name: "Festive", colours: [{ bg: "#a81f2e", fg: "#fbf5e6" }, { bg: "#1f7351", fg: "#fbf5e6" }, { bg: "#d9b45b", fg: "#3a1017" }, { bg: "#fbf5e6", fg: "#3a1017" }] },
};
const PALETTE_ORDER = ["bright", "soft", "blues", "festive"];

// How a spin looks: the round wheel (pointer at the top), a carnival reel (names scroll top to bottom past a marker)
// or a case-opening strip (names slide across the screen past a marker). Carnival and Case are the same strip, turned.
type SpinStyle = "classic" | "carnival" | "case";
const STYLES: { id: SpinStyle; name: string; about: string }[] = [
  { id: "classic", name: "Classic", about: "A round wheel with the pointer at the top." },
  { id: "carnival", name: "Carnival", about: "The names scroll down a tall reel past a marker, like a slot machine." },
  { id: "case", name: "Case", about: "The names slide across the screen past a marker, like opening a case." },
];
const isStyle = (v: unknown): v is SpinStyle => STYLES.some(x => x.id === v);

interface Row { name: string; count: number }
interface Wheel { id: string; name: string; rows: Row[]; winners: string[]; palette: string; style: SpinStyle }
interface Store { active: string; wheels: Wheel[]; sound: boolean; followDevice: boolean }   // followDevice: obey the device's reduce-motion setting (a one-second spin, no celebrations); off by default
interface Entry { name: string; row: number; pos: number }

const newId = () => Math.random().toString(36).slice(2, 9);
const emptyWheel = (name: string): Wheel => ({ id: newId(), name, rows: [{ name: "", count: 1 }], winners: [], palette: "bright", style: "classic" });
const clampCount = (v: string | number) => { const n = parseInt(String(v), 10); return Number.isNaN(n) ? 1 : Math.max(0, Math.min(MAX_ENTRIES, n)); };   // 0 keeps a name on the list but off the wheel
const cleanRows = (rows: unknown): Row[] => {
  const r = Array.isArray(rows) ? rows.map((x: Row) => ({ name: String(x?.name ?? ""), count: clampCount(x?.count ?? 1) })) : [];
  return r.length ? r : [{ name: "", count: 1 }];
};

function load(): Store {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (s && Array.isArray(s.wheels) && s.wheels.length) {
      const wheels: Wheel[] = s.wheels.map((w: Wheel) => ({
        id: String(w.id || newId()), name: String(w.name || "Wheel"), rows: cleanRows(w.rows),
        winners: Array.isArray(w.winners) ? w.winners.map(String) : [], palette: PALETTES[w.palette] ? w.palette : "bright",
        style: isStyle(w.style) ? w.style : "classic",
      }));
      return { wheels, active: wheels.some(w => w.id === s.active) ? s.active : wheels[0].id, sound: s.sound !== false, followDevice: s.followDevice === true };
    }
    const old = JSON.parse(localStorage.getItem(OLD_KEY) ?? "null");
    if (old && Array.isArray(old.rows)) {
      const w: Wheel = { ...emptyWheel("My class"), rows: cleanRows(old.rows), winners: Array.isArray(old.winners) ? old.winners.map(String) : [] };
      return { wheels: [w], active: w.id, sound: old.sound !== false, followDevice: false };
    }
  } catch { /* blocked or corrupt: start fresh */ }
  const w = emptyWheel("My class");
  return { wheels: [w], active: w.id, sound: true, followDevice: false };
}

/** Each name's entries are spread evenly round the wheel instead of sitting in one block. */
function buildEntries(rows: Row[], order: number[] | null): Entry[] {
  // `order` is the shuffled sequence of row numbers round the wheel; the list itself is never reordered. Rows it does not mention follow in list order.
  const seq = order ? [...order.filter(i => i < rows.length), ...rows.map((_, i) => i).filter(i => !order.includes(i))] : rows.map((_, i) => i);
  const valid = seq.map(i => ({ r: rows[i], i })).filter(x => x.r.name.trim() && x.r.count > 0);
  const m = valid.length, list: Entry[] = [];
  valid.forEach((x, k) => {
    const base = (k + 0.5) / m;
    for (let j = 0; j < x.r.count; j++) list.push({ name: x.r.name.trim(), row: x.i, pos: (j + base) / x.r.count });
  });
  return list.sort((a, b) => a.pos - b.pos);
}

// The classic wheel's pointer is at the top.
const POINTER = 1.5 * Math.PI;
const mod = (a: number, n: number) => ((a % n) + n) % n;
/** The slice under the pointer when the wheel is turned by `angle`. */
const indexAt = (angle: number, n: number) => Math.floor(mod(POINTER - angle, TAU) / (TAU / n)) % n;
/** A strip's position is the item coordinate under its marker: item k covers [k, k+1) and the strip repeats. */
const stripIndexAt = (pos: number, n: number) => mod(Math.floor(pos), n);
/** Neighbouring slices never share a colour, including the last beside the first. */
const colourIndex = (i: number, n: number, len: number) => { const ci = i % len; return i === n - 1 && n > 1 && ci === 0 ? 2 % len : ci; };

/** The strip, for Case (a row sliding left) and Carnival (a column moving down): cards past a marker in the middle. `pos` is the item coordinate under the marker. */
function drawStrip(ctx: CanvasRenderingContext2D, w: number, h: number, entries: Entry[], palette: Palette, pos: number, vertical: boolean) {
  ctx.fillStyle = "#f1f5f9"; ctx.fillRect(0, 0, w, h);
  const n = entries.length, len = vertical ? h : w, cross = vertical ? w : h, mid = len / 2;
  if (n === 0) {
    ctx.fillStyle = "#64748b"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `500 ${Math.round(Math.min(w, h) * 0.12)}px ${SANS}`; ctx.fillText("Add some names", w / 2, h / 2);
    return;
  }
  const pad = 10, across = cross - pad * 2, step = vertical ? Math.round(Math.min(cross * 0.3, 84)) : Math.round(h * 0.9);
  const first = Math.floor(pos - mid / step) - 1, last = Math.ceil(pos + mid / step) + 1, textMax = (vertical ? across : step) - 22;
  for (let j = first; j <= last; j++) {
    const i = mod(j, n), off = vertical ? mid - (j - pos + 1) * step : mid + (j - pos) * step, col = palette.colours[colourIndex(i, n, palette.colours.length)];
    // a card: along the strip it is one step long (less a 6px gap), across it fills the strip (less padding)
    const x = vertical ? pad : off + 3, y = vertical ? off + 3 : pad, cw = vertical ? across : step - 6, ch = vertical ? step - 6 : across;
    ctx.fillStyle = col.bg; ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 8); ctx.fill();
    ctx.fillStyle = "rgba(15,23,42,.22)"; ctx.beginPath(); ctx.roundRect(x, y + ch - 7, cw, 7, [0, 0, 8, 8]); ctx.fill();
    ctx.fillStyle = col.fg; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    let px = Math.min(22, Math.round(Math.min(ch, cw) * 0.3));
    ctx.font = `600 ${px}px ${SANS}`;
    while (px > 11 && ctx.measureText(entries[i].name).width > textMax) { px--; ctx.font = `600 ${px}px ${SANS}`; }
    let label = entries[i].name;
    if (ctx.measureText(label).width > textMax) {
      while (label.length > 1 && ctx.measureText(label + "…").width > textMax) label = label.slice(0, -1);
      label += "…";
    }
    ctx.fillText(label, x + cw / 2, y + (ch - 7) / 2);
  }
  // the edges fade out so cards appear to come from, and go to, somewhere
  for (const [a, b] of [[0, len * 0.16], [len, len * 0.84]]) {
    const g = vertical ? ctx.createLinearGradient(0, a, 0, b) : ctx.createLinearGradient(a, 0, b, 0);
    g.addColorStop(0, "rgba(241,245,249,.95)"); g.addColorStop(1, "rgba(241,245,249,0)");
    ctx.fillStyle = g;
    if (vertical) ctx.fillRect(0, Math.min(a, b), w, Math.abs(b - a)); else ctx.fillRect(Math.min(a, b), 0, Math.abs(b - a), h);
  }
  ctx.fillStyle = "#f59e0b";
  if (vertical) ctx.fillRect(0, mid - 1.5, w, 3); else ctx.fillRect(mid - 1.5, 0, 3, h);
  for (const [e, d] of [[0, 1], [cross, -1]]) {
    ctx.beginPath();
    if (vertical) { ctx.moveTo(e, mid - 9); ctx.lineTo(e, mid + 9); ctx.lineTo(e + d * 12, mid); } else { ctx.moveTo(mid - 9, e); ctx.lineTo(mid + 9, e); ctx.lineTo(mid, e + d * 12); }
    ctx.closePath(); ctx.fill();
  }
}

const card = "rounded-2xl border border-slate-300 bg-white shadow-card";
const primary = "inline-flex h-11 items-center justify-center rounded-xl bg-blue-900 px-6 text-base font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40";
const secondary = "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";
const field = "h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-base text-slate-900";
// settings window: one section style, one pill, one button height
const SECTION = "mt-5 border-t border-slate-200 pt-4 first:mt-0 first:border-0 first:pt-0";
const SECTION_TITLE = "mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400";
const sBtn = "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";
const pill = (on: boolean) => `h-9 rounded-full px-4 text-sm font-semibold transition-colors ${on ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-100"}`;

/** − count + : the one way an entry count is changed, in the grid tiles and the list rows. `editable` lets the number be typed. */
function Stepper({ value, onChange, label, h, editable }: { value: number; onChange: (v: number) => void; label: string; h: number; editable?: boolean }) {
  const btn = "flex aspect-square items-center justify-center rounded-md border border-slate-300 bg-slate-50 text-base font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-30";
  return (
    <div className="flex shrink-0 items-center justify-center gap-1" style={{ height: h }}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 0} aria-label={`Fewer entries for ${label}`} className={`${btn} h-full`}>−</button>
      {editable
        ? <input type="number" min={0} max={MAX_ENTRIES} value={value} aria-label={`Entries for ${label}`} onChange={e => { if (e.target.value !== "") onChange(Number(e.target.value)); }} className="h-full w-14 rounded-md border border-slate-300 bg-white text-center text-sm font-semibold tabular-nums text-slate-900" />
        : <span className="min-w-[1.8em] text-center text-sm font-semibold tabular-nums" aria-label={`${value} entries`}>{value}</span>}
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_ENTRIES} aria-label={`More entries for ${label}`} className={`${btn} h-full`}>+</button>
    </div>
  );
}

export default function NameWheel() {
  const { phone } = useLayoutMode();
  const [store, setStore] = useState(load);
  const wheel = store.wheels.find(w => w.id === store.active) ?? store.wheels[0];
  const [spinning, setSpinning] = useState(false);
  const [current, setCurrent] = useState("");
  const [result, setResult] = useState<{ name: string; row: number; count: number } | null>(null);
  const [bulk, setBulk] = useState("");
  const [focusRow, setFocusRow] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  // Names grid (in the settings window): every name as a tile scaled to fit, with its entries to adjust; tap a name to take it off or put it back
  const [settingsTab, setSettingsTab] = useState<"names" | "wheel" | "look">("names");   // phone only
  const [pasteOpen, setPasteOpen] = useState(false);
  const [namesView, setNamesView] = useState<"grid" | "list">("grid");
  const gridRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const prevCounts = useRef<Record<number, number>>({});   // the entries a name had before it was switched off, so switching back on restores them

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotRef = useRef(0);
  const rafRef = useRef(0);
  const audioRef = useRef<AudioContext | null>(null);
  const lastTickRef = useRef(0);
  const nameInputs = useRef<(HTMLInputElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  // full screen: just the wheel, sized to fit the screen (the browser's full screen where it has one, the same layout without it where it does not, as on a phone)
  const [fs, setFs] = useState(false);
  const enterFs = () => { setFs(true); try { void rootRef.current?.requestFullscreen?.()?.catch(() => { /* the layout still fills the window */ }); } catch { /* same */ } };
  const exitFs = () => { setFs(false); try { if (document.fullscreenElement) void document.exitFullscreen(); } catch { /* same */ } };
  useEffect(() => {
    const h = () => { if (!document.fullscreenElement) setFs(false); };
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  const style = wheel.style, strip = style !== "classic";   // Carnival and Case are strips
  const palette = PALETTES[wheel.palette] ?? PALETTES.bright;
  const [order, setOrder] = useState<number[] | null>(null);   // wheel-only shuffle: null = the list's own order
  const entries = useMemo(() => buildEntries(wheel.rows, order), [wheel.rows, order]);
  const names = wheel.rows.filter(r => r.name.trim() && r.count > 0).length;   // names actually on the wheel
  const total = entries.length;
  const tiny = total > 100 && !strip;   // labels too small to read; the name at the pointer shows while it spins
  const canSpin = !spinning && names >= 2;

  const patch = useCallback((p: Partial<Wheel>) => setStore(s => ({ ...s, wheels: s.wheels.map(w => (w.id === s.active ? { ...w, ...p } : w)) })), []);
  const setRows = (f: (rs: Row[]) => Row[]) => setStore(s => ({ ...s, wheels: s.wheels.map(w => (w.id === s.active ? { ...w, rows: f(w.rows) } : w)) }));

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* private mode */ }
  }, [store]);
  useEffect(() => { if (focusRow !== null) { nameInputs.current[focusRow]?.focus(); setFocusRow(null); } }, [focusRow, wheel.rows]);
  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);
  useEffect(() => { setConfirmDelete(false); setOrder(null); }, [store.active]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const w = canvas.clientWidth || 500, h = strip ? (canvas.clientHeight || 150) : w, dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const n = entries.length, rot = rotRef.current;
    if (strip) { drawStrip(ctx, w, h, entries, palette, rot, style === "carnival"); return; }
    const size = w, cx = size / 2, cy = size / 2, R = size / 2 - 3, r = R - 6;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "#cbd5e1"; ctx.stroke();
    if (n === 0) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = "#f1f5f9"; ctx.fill();
      ctx.fillStyle = "#64748b"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `500 ${Math.round(size * 0.045)}px ${SANS}`;
      ctx.fillText("Add some names", cx, cy - size * 0.14);
      return;
    }
    const slice = TAU / n;
    for (let i = 0; i < n; i++) {
      const a0 = rot + i * slice, col = palette.colours[colourIndex(i, n, palette.colours.length)];
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a0 + slice + (n > 120 ? 0.004 : 0)); ctx.closePath();
      ctx.fillStyle = col.bg; ctx.fill();
      if (n > 1 && n <= 120) { ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(a0 + slice / 2);
      ctx.fillStyle = col.fg; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      ctx.font = `600 ${Math.max(2, Math.min(28, 0.38 * r * slice))}px ${SANS}`;
      const maxW = r * 0.7;
      let label = entries[i].name;
      if (ctx.measureText(label).width > maxW) {
        while (label.length > 1 && ctx.measureText(label + "…").width > maxW) label = label.slice(0, -1);
        label += "…";
      }
      ctx.fillText(label, r - 14, 0);
      ctx.restore();
    }
  }, [entries, palette, strip, style]);

  useEffect(() => { draw(); }, [draw]);
  useEffect(() => { const id = requestAnimationFrame(draw); return () => cancelAnimationFrame(id); }, [fs, draw]);   // the canvas changes size when full screen starts or stops
  useEffect(() => {
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [draw]);

  const tick = () => {
    const audio = audioRef.current;
    if (!store.sound || !audio) return;
    const now = performance.now();
    if (now - lastTickRef.current < 35) return;
    lastTickRef.current = now;
    try {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = "triangle"; o.frequency.value = 880;
      g.gain.setValueAtTime(0.06, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.05);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + 0.06);
    } catch { /* audio unavailable */ }
  };

  /** A short rising fanfare for a win (an arpeggio ending on a held chord), played with the tick sound's switch. */
  const fanfare = () => {
    const audio = audioRef.current;
    if (!store.sound || !audio) return;
    try {
      const t0 = audio.currentTime + 0.05;
      const note = (freq: number, at: number, len: number, vol: number) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = "triangle"; o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t0 + at); g.gain.exponentialRampToValueAtTime(vol, t0 + at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
        o.connect(g); g.connect(audio.destination); o.start(t0 + at); o.stop(t0 + at + len + 0.05);
      };
      [523.25, 659.25, 783.99, 1046.5].forEach((f, k) => note(f, k * 0.13, 0.22, 0.09));   // C E G C
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(f => note(f, 0.55, 1.1, 0.06));      // the chord, held
    } catch { /* audio unavailable */ }
  };

  const spin = () => {
    const n = entries.length;
    if (!canSpin || n < 2) return;
    if (!audioRef.current) {
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AC) audioRef.current = new AC();
      } catch { /* no audio */ }
    }
    void audioRef.current?.resume?.();
    setSpinning(true); setCurrent("");
    const reduce = store.followDevice && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const from = rotRef.current;
    // Carnival and Case are the long, suspenseful spins: 90 to 130 cards, about ten seconds, and a slow crawl at the end.
    // Classic keeps its shorter spin.
    const to = strip ? from + 90 + Math.random() * 40 : from + TAU * (5 + Math.floor(Math.random() * 4)) + Math.random() * TAU;
    const dur = reduce ? 1200 : style === "classic" ? 5000 + Math.random() * 1800 : 9500 + Math.random() * 2500;
    const ease = style === "classic" ? 4 : 3.2;   // a lower power leaves more of the distance for the final seconds
    const start = performance.now();
    const at = (v: number) => (strip ? stripIndexAt(v, n) : indexAt(v, n));
    let last = at(from);
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - t, ease);
      rotRef.current = from + (to - from) * e;
      draw();
      const idx = at(rotRef.current);
      if (idx !== last) { tick(); last = idx; if (tiny) setCurrent(entries[idx].name); }
      if (t < 1) { rafRef.current = requestAnimationFrame(step); return; }
      const entry = entries[idx];
      setSpinning(false); setCurrent(""); fanfare();
      setResult({ name: entry.name, row: entry.row, count: wheel.rows[entry.row]?.count ?? 1 });
      setStore(st => ({ ...st, wheels: st.wheels.map(w => (w.id === st.active ? { ...w, winners: [...w.winners, entry.name] } : w)) }));
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const removeRow = (i: number) => {
    setOrder(o => (o ? o.filter(k => k !== i).map(k => (k > i ? k - 1 : k)) : o));
    setRows(rs => { const next = rs.filter((_, k) => k !== i); return next.length ? next : [{ name: "", count: 1 }]; });
  };
  const addRow = (at?: number) => {
    const idx = at ?? wheel.rows.length;
    setOrder(o => (o ? [...o.map(k => (k >= idx ? k + 1 : k)), idx] : o));
    setRows(rs => [...rs.slice(0, idx), { name: "", count: 1 }, ...rs.slice(idx)]);
    setFocusRow(idx);
  };
  const edit = (i: number, p: Partial<Row>) => setRows(rs => rs.map((r, k) => (k === i ? { ...r, ...p } : r)));
  const shuffleWheel = () => {
    const a = wheel.rows.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    setOrder(a);
  };
  const addBulk = () => {
    const added: Row[] = [];
    bulk.split(/\r?\n/).forEach(line => {
      line = line.trim();
      if (!line) return;
      const m = line.match(/^(.+?)\s*[,;\t]\s*(\d+)$/) ?? line.match(/^(.+?)\s+[x×]\s*(\d+)$/i);
      added.push(m ? { name: m[1].trim(), count: clampCount(m[2]) } : { name: line, count: 1 });
    });
    if (!added.length) return;
    setRows(rs => [...(rs.length === 1 && !rs[0].name.trim() ? [] : rs), ...added]);
    setBulk("");
  };

  // several wheels
  const addWheel = () => { const w = emptyWheel(`Wheel ${store.wheels.length + 1}`); setStore(s => ({ ...s, wheels: [...s.wheels, w], active: w.id })); };
  const duplicateWheel = () => {
    const w: Wheel = { ...wheel, id: newId(), name: `${wheel.name} copy`, rows: wheel.rows.map(r => ({ ...r })), winners: [] };
    setStore(s => ({ ...s, wheels: [...s.wheels, w], active: w.id }));
  };
  const deleteWheel = () => setStore(s => {
    const left = s.wheels.filter(w => w.id !== s.active);
    if (!left.length) { const w = emptyWheel("My class"); return { ...s, wheels: [w], active: w.id }; }
    return { ...s, wheels: left, active: left[0].id };
  });

  useEffect(() => {
    if (!settingsOpen || namesView !== "grid" || (phone && settingsTab !== "names")) return;
    const el = gridRef.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [settingsOpen, namesView, phone, settingsTab]);

  const listed = wheel.rows.map((r, i) => ({ r, i })).filter(x => x.r.name.trim());
  const GAP = 8;
  /** The columns that give the biggest (roughly square) tiles for n names in a w x h area: 32 names on a wide screen make 8 across and 4 down. */
  const gridCols = (n: number, w: number, h: number) => {
    let best = 1, bestSize = -1;
    for (let c = 1; c <= Math.max(1, n); c++) {
      const rows = Math.ceil(n / c), size = Math.min((w - GAP * (c - 1)) / c, (h - GAP * (rows - 1)) / rows);
      if (size > bestSize + 0.5) { bestSize = size; best = c; }
    }
    return best;
  };
  const gCols = gridCols(listed.length, box.w, box.h), gRows = Math.max(1, Math.ceil(listed.length / gCols));
  const tileW = (box.w - GAP * (gCols - 1)) / gCols, tileH = (box.h - GAP * (gRows - 1)) / gRows;
  const longestWord = Math.max(4, ...listed.flatMap(x => x.r.name.trim().split(/\s+/).map(wd => wd.length)));
  const ctrlH = Math.round(Math.max(24, Math.min(36, tileH * 0.3))), nameH = tileH - ctrlH - 10;   // each tile: the name above, − count + below
  const tileFont = Math.round(Math.max(10, Math.min(32, nameH * 0.5, (tileW * 0.88) / (longestWord * 0.62))));
  const toggleRow = (i: number) => {
    const r = wheel.rows[i];
    if (!r) return;
    if (r.count > 0) { prevCounts.current[i] = r.count; edit(i, { count: 0 }); } else edit(i, { count: prevCounts.current[i] || 1 });
  };
  const setAllOn = (on: boolean) => setRows(rs => rs.map((r, i) => {
    if (!r.name.trim()) return r;
    if (on) return r.count > 0 ? r : { ...r, count: prevCounts.current[i] || 1 };
    if (r.count > 0) prevCounts.current[i] = r.count;
    return { ...r, count: 0 };
  }));

  const closeDialog = useCallback(() => setResult(null), []);
  useEffect(() => {
    if (!settingsOpen) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setSettingsOpen(false); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [settingsOpen]);
  useEffect(() => {
    if (!result) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") closeDialog(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [result, closeDialog]);

  const actions = (
    <>
      <button type="button" onClick={shuffleWheel} disabled={!canSpin} className={`${secondary} ${phone ? "flex-1" : "px-6"}`}>Shuffle</button>
      <button type="button" onClick={spin} disabled={!canSpin} className={`${primary} ${phone ? "flex-1" : "px-10"}`}>Spin</button>
    </>
  );

  // The settings window is a page in a pop-up: controls on the left, the names filling the rest, nothing to scroll to. On a phone the same parts sit behind three tabs.
  const showNames = !phone || settingsTab === "names";
  const wheelSection = (
    <section className={SECTION}>
      <h3 className={SECTION_TITLE}>Wheel</h3>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Saved wheels">
        {store.wheels.map(w => (
          <button key={w.id} type="button" disabled={spinning} aria-pressed={w.id === store.active} onClick={() => setStore(s => ({ ...s, active: w.id }))}
            className={`${pill(w.id === store.active)} disabled:opacity-50`}>{w.name || "Untitled"}</button>
        ))}
        <button type="button" onClick={addWheel} disabled={spinning} aria-label="New wheel"
          className="flex h-9 items-center gap-1.5 rounded-full border border-dashed border-slate-400 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"><Plus size={16} /> New wheel</button>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <input value={wheel.name} onChange={e => patch({ name: e.target.value })} aria-label="Wheel name" placeholder="Wheel name" className={`${field} min-w-0 flex-1 font-semibold`} />
        <button type="button" onClick={duplicateWheel} disabled={spinning} aria-label="Duplicate this wheel" title="Duplicate" className={`${sBtn} w-9 !px-0`}><Copy size={16} /></button>
        {confirmDelete
          ? <button type="button" onClick={deleteWheel} className="h-9 rounded-lg bg-red-600 px-3 text-sm font-semibold text-white">Delete?</button>
          : <button type="button" onClick={() => setConfirmDelete(true)} disabled={spinning} aria-label="Delete this wheel" title="Delete" className={`${sBtn} w-9 !px-0`}><Trash2 size={16} /></button>}
      </div>
    </section>
  );
  const lookSection = (
    <section className={SECTION}>
      <h3 className={SECTION_TITLE}>Look and sound</h3>
      <div role="group" aria-label="Spin style">
        <span className="text-sm text-slate-600">Spin style</span>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {STYLES.map(x => <button key={x.id} type="button" aria-pressed={x.id === style} onClick={() => patch({ style: x.id })} className={pill(x.id === style)}>{x.name}</button>)}
        </div>
        <p className="mt-1.5 text-xs text-slate-500">{STYLES.find(x => x.id === style)?.about}</p>
      </div>
      <div className="mt-3 flex items-center gap-2" role="group" aria-label="Colours">
        <span className="mr-1 text-sm text-slate-600">Colours</span>
        {PALETTE_ORDER.map(k => {
          const c = PALETTES[k].colours;
          return (
            <button key={k} type="button" title={PALETTES[k].name} aria-label={`${PALETTES[k].name} colours`} aria-pressed={k === wheel.palette} onClick={() => patch({ palette: k })}
              className={`h-8 w-8 rounded-full border border-slate-300 ${k === wheel.palette ? "outline outline-2 outline-offset-2 outline-slate-900" : ""}`}
              style={{ background: `conic-gradient(${c[0].bg} 0 25%, ${c[1].bg} 0 50%, ${c[2].bg} 0 75%, ${c[3 % c.length].bg} 0)` }} />
          );
        })}
      </div>
      <div className="mt-3 flex flex-col gap-2">
        <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={store.sound} onChange={e => setStore(s => ({ ...s, sound: e.target.checked }))} /> Sounds (tick and fanfare)</label>
        <label className="flex items-center gap-2 text-sm text-slate-600" title="Off by default: spins are full length and a win is celebrated whatever the device asks. Tick this to give devices set to reduce motion a one-second spin and no confetti, balloons or fireworks."><input type="checkbox" checked={store.followDevice} onChange={e => setStore(st => ({ ...st, followDevice: e.target.checked }))} /> Follow the device's reduce-motion setting</label>
      </div>
    </section>
  );
  const actionsSection = (
    <section className={SECTION}>
      <h3 className={SECTION_TITLE}>Wheel actions</h3>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={shuffleWheel} disabled={!canSpin} className={sBtn}>Shuffle the wheel</button>
        <button type="button" onClick={() => setOrder(null)} disabled={!order || spinning} className={sBtn}>Back to list order</button>
        <button type="button" onClick={() => patch({ winners: [] })} disabled={wheel.winners.length === 0} className={sBtn}>Clear the picked list</button>
      </div>
    </section>
  );
  const namesSection = (
    <section className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className={`${SECTION_TITLE} !mb-0 mr-1`}>Names</h3>
        <div className="flex gap-2" role="group" aria-label="Names view">
          {(["grid", "list"] as const).map(v => (
            <button key={v} type="button" aria-pressed={namesView === v} onClick={() => setNamesView(v)} className={pill(namesView === v)}>{v === "grid" ? "Grid" : "List"}</button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={() => setAllOn(true)} disabled={spinning} className={sBtn}>All on</button>
          <button type="button" onClick={() => setAllOn(false)} disabled={spinning} className={sBtn}>All off</button>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        {namesView === "grid" ? "Tap a name to take it off the wheel or put it back. − and + change its entries." : "Entries set how often a name comes up. 0 keeps it on the list but off the wheel."}
        {" "}{names < 2 ? "Add at least two names to spin." : `${names} names, ${total} entries${tiny ? ". Labels are tiny at this size, so the name at the pointer shows while it spins." : "."}`}
      </p>
      <fieldset disabled={spinning} className="relative m-0 mt-3 flex min-h-0 min-w-0 flex-1 flex-col border-0 p-0">
        {namesView === "grid" ? (
          <div ref={gridRef} className="min-h-0 flex-1">
            {listed.length === 0
              ? <p className="text-slate-500">No names yet. Add some below.</p>
              : <div className="grid h-full w-full" style={{ gridTemplateColumns: `repeat(${gCols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${gRows}, minmax(0, 1fr))`, gap: GAP }}>
                {listed.map(({ r, i }) => {
                  const on = r.count > 0;
                  return (
                    <div key={i} className={`flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border p-1.5 ${on ? "border-slate-300 bg-white text-slate-900" : "border-slate-200 bg-slate-100 text-slate-400"}`}>
                      <button type="button" onClick={() => toggleRow(i)} aria-pressed={on} title={on ? "On the wheel: tap to take off" : "Off the wheel: tap to put back"}
                        className={`flex min-h-0 flex-1 items-center justify-center px-1 text-center font-semibold leading-tight [overflow-wrap:anywhere] ${on ? "" : "line-through"}`} style={{ fontSize: tileFont }}>{r.name.trim()}</button>
                      <Stepper value={r.count} onChange={v => edit(i, { count: clampCount(v) })} label={r.name.trim()} h={ctrlH} />
                    </div>
                  );
                })}
              </div>}
          </div>
        ) : (
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-0.5">
            {wheel.rows.map((r, i) => (
              <div key={i} className={`flex items-center gap-2 rounded-xl border p-1.5 ${r.count > 0 || !r.name.trim() ? "border-slate-300 bg-white" : "border-slate-200 bg-slate-100"}`}>
                <input ref={el => { nameInputs.current[i] = el; }} type="text" value={r.name} placeholder="Name" aria-label={`Name, row ${i + 1}`}
                  onChange={e => edit(i, { name: e.target.value })}
                  onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addRow(i + 1); } }}
                  className={`${field} min-w-0 flex-1`} />
                <Stepper value={r.count} onChange={v => edit(i, { count: clampCount(v) })} label={r.name.trim() || `row ${i + 1}`} h={36} editable />
                <span className="w-12 shrink-0 text-right text-xs text-slate-500">{r.name.trim() && r.count > 0 && total ? `${Math.round((r.count / total) * 1000) / 10}%` : "–"}</span>
                <button type="button" onClick={() => removeRow(i)} aria-label={`Remove row ${i + 1}`} className={`${sBtn} w-9 shrink-0 !px-0 text-slate-400`}><X size={16} /></button>
              </div>
            ))}
          </div>
        )}
        <div className="mt-3 flex shrink-0 gap-2">
          <button type="button" onClick={() => addRow()} className={sBtn}><Plus size={16} /> Add a name</button>
          <button type="button" onClick={() => setPasteOpen(true)} className={sBtn}>Paste a list</button>
        </div>
        {pasteOpen && (
          <div className="absolute inset-0 flex flex-col rounded-xl border border-slate-300 bg-white p-3 shadow-lift">
            <p className="mb-2 text-sm text-slate-500">One name per line. For extra entries add a comma and a number, like “Harry, 10”. Use 0 to keep a name on the list but off the wheel.</p>
            <textarea value={bulk} onChange={e => setBulk(e.target.value)} spellCheck={false} autoFocus placeholder={"Amira\nBen\nHarry, 10"} className="min-h-0 w-full flex-1 resize-none rounded-lg border border-slate-300 bg-white p-2.5 text-base text-slate-900" />
            <div className="mt-2 flex gap-2">
              <button type="button" onClick={() => { addBulk(); setPasteOpen(false); }} className={sBtn}>Add to table</button>
              <button type="button" onClick={() => setPasteOpen(false)} className={sBtn}>Cancel</button>
            </div>
          </div>
        )}
      </fieldset>
    </section>
  );

  return (
    <div ref={rootRef} className={fs ? "fixed inset-0 z-30 overflow-y-auto" : "min-h-screen"} style={{ background: PAGE_BG }}>
      <div className={fs ? "flex min-h-full items-center justify-center px-4 py-4" : `mx-auto max-w-5xl ${phone ? "px-4 pb-28 pt-4" : "px-6 py-8"}`}>
        {!fs && <>
        <button onClick={() => { window.location.href = "/"; }} className="mb-3 inline-flex items-center gap-2 rounded-xl py-1 pr-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
          <Home size={18} /> Home
        </button>
        <h1 className="text-3xl font-semibold text-slate-900">Name Wheel</h1>
        {wheel.name.trim() && <p className="mt-1 text-slate-500">{wheel.name}</p>}
        </>}

        <div className={fs ? "w-full" : `mx-auto mt-5 ${style === "case" ? "max-w-3xl" : "max-w-xl"}`}>
          {/* the wheel, or the strip */}
          <div>
            {strip ? (
              <div className={`relative mx-auto w-full ${style === "carnival" ? (fs ? "max-w-md" : "max-w-sm") : ""}`}>
                <canvas key={style} ref={canvasRef} onClick={spin} aria-label={style === "carnival" ? "Name reel. Click to spin." : "Name strip. Click to spin."}
                  className={`block w-full cursor-pointer rounded-2xl border border-slate-300 shadow-lift ${style === "carnival" ? (fs ? "h-[68vh]" : "h-[360px] sm:h-[440px]") : (fs ? "h-[26vh]" : "h-32 sm:h-40")}`} />
              </div>
            ) : (
              <div className={`relative mx-auto aspect-square w-full ${fs ? "" : "max-w-[520px]"}`} style={fs ? { width: "min(76vh, 92vw)" } : undefined}>
                <canvas key={style} ref={canvasRef} onClick={spin} aria-label="Name wheel. Click to spin." className="block h-full w-full cursor-pointer rounded-full shadow-lift" />
                <svg viewBox="0 0 36 44" aria-hidden="true" className="pointer-events-none absolute -top-1 left-1/2 z-10 h-11 w-9 -translate-x-1/2 drop-shadow">
                  <path d="M18 44 L2 8 Q18 -6 34 8 Z" fill="#1e3a8a" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
                </svg>
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 flex aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white text-[11px] font-semibold text-blue-900 shadow-card sm:text-sm">SPIN</div>
              </div>
            )}
            <p className={`mt-3 min-h-[1.75em] text-center font-semibold text-slate-800 [overflow-wrap:anywhere] ${fs ? "text-3xl" : "text-xl"}`} aria-hidden="true">{current}</p>
            {(!phone || fs) && <div className="mt-2 flex justify-center gap-3">{actions}</div>}
          </div>

          {!fs && <div className="mt-6 rounded-2xl border border-slate-300 bg-white p-4 shadow-card">
            <h2 className="text-sm font-semibold text-slate-900">Picked so far</h2>
            {wheel.winners.length === 0
              ? <p className="mt-1 text-sm italic text-slate-400">Nobody yet.</p>
              : <ol className="mt-1.5 list-decimal pl-6 text-slate-800">{wheel.winners.map((w, i) => <li key={i}>{w}</li>)}</ol>}
          </div>}
        </div>
      </div>

      <button type="button" onClick={fs ? exitFs : enterFs} aria-label={fs ? "Exit full screen" : "Full screen"} title={fs ? "Exit full screen" : "Full screen"}
        className="fixed right-14 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 opacity-30 transition-opacity hover:opacity-100 focus-visible:opacity-100">
        {fs ? <Minimize size={20} /> : <Maximize size={20} />}
      </button>
      <button type="button" onClick={() => setSettingsOpen(true)} disabled={spinning} aria-label="Wheel settings" title="Wheel settings"
        className="fixed right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 opacity-30 transition-opacity hover:opacity-100 focus-visible:opacity-100 disabled:hidden">
        <Settings size={20} />
      </button>

      {/* Wheel settings: a page in a pop-up, opened from the small gear in the corner. Controls left, names filling the rest; on a phone, three tabs. */}
      {settingsOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 p-2 sm:p-4" onClick={e => { if (e.target === e.currentTarget) setSettingsOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-label="Wheel settings" className="flex h-full w-full flex-col rounded-2xl border border-slate-300 bg-white p-3 shadow-lift sm:p-5">
            <div className="flex shrink-0 items-center gap-3">
              <h2 className="text-xl font-semibold text-slate-900">Wheel settings</h2>
              {phone && (
                <div className="ml-2 flex gap-1.5" role="group" aria-label="Settings page">
                  {([["names", "Names"], ["wheel", "Wheel"], ["look", "Look"]] as const).map(([k, label]) => <button key={k} type="button" aria-pressed={settingsTab === k} onClick={() => setSettingsTab(k)} className={`${pill(settingsTab === k)} !px-3`}>{label}</button>)}
                </div>
              )}
              <button type="button" onClick={() => setSettingsOpen(false)} className={`${primary} ml-auto`}>Done</button>
            </div>
            <div className={`mt-3 min-h-0 flex-1 ${phone ? "flex flex-col overflow-y-auto" : "flex gap-6"}`}>
              {!phone && <aside className="w-[300px] shrink-0 overflow-y-auto border-r border-slate-200 pr-6">{wheelSection}{lookSection}{actionsSection}</aside>}
              {phone && settingsTab === "wheel" && <div>{wheelSection}{actionsSection}</div>}
              {phone && settingsTab === "look" && <div>{lookSection}</div>}
              {showNames && <div className="flex min-h-0 min-w-0 flex-1 flex-col">{namesSection}</div>}
            </div>
          </div>
        </div>
      )}

      {phone && <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-slate-200 bg-white px-4 py-3">{actions}</div>}

      {/* a win is a big moment: confetti, balloons and fireworks, all bigger and longer than the shared defaults */}
      {result && <Confetti key={`c${wheel.winners.length}`} colours={palette.colours.map(c => c.bg)} scale={2.2} force={!store.followDevice} />}
      {result && <Balloons key={`b${wheel.winners.length}`} colours={palette.colours.map(c => c.bg)} scale={1.6} speed={1.6} force={!store.followDevice} />}
      {result && <Fireworks key={`f${wheel.winners.length}`} colours={palette.colours.map(c => c.bg)} scale={1.3} force={!store.followDevice} />}
      {result && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-5" onClick={e => { if (e.target === e.currentTarget) closeDialog(); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="winner-name" className={`${card} w-full max-w-[420px] p-6 text-center shadow-lift`}>
            <p className="text-sm text-slate-500">The wheel picked</p>
            <p id="winner-name" className="mb-6 mt-1 text-4xl font-semibold leading-tight text-slate-900 [overflow-wrap:anywhere]">{result.name}</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button type="button" className={primary} onClick={() => { edit(result.row, { count: 0 }); closeDialog(); }}>
                {result.count > 1 ? `Take off the wheel (set ${result.count} entries to 0)` : "Take off the wheel (set to 0)"}
              </button>
              <button type="button" autoFocus className={secondary} onClick={closeDialog}>Keep on wheel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
