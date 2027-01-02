import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { unlockDevMode } from "../devMode";
import { useLayoutMode, usePhoneDevice } from "../shared/layoutMode";
import type { AuditEntry as Entry } from "../../api/_audit";
import { useAuditStore } from "./useAuditStore";
import { ALL_TOOLS } from "../registry";
import { PARTS, rowSrc, subToolsOf, TOPIC_ROWS, toolRows, type Row } from "./menu";
import { KNOWLEDGE } from "./knowledge";
import { FINDINGS } from "./findings";

/** /audit: every Decision and Mechanics sub-tool (by specification part, Practice and Exam), its live Studio page on a laptop and a phone, what the knowledge base expects, and a verdict.
 *  A prototype: verdicts are kept on this device only. */

// The teacher's three calls. Accuracy, variation and coverage are checked beforehand (findings.ts).
const CHECKS = ["Looks right on laptop and phone", "Diagrams are clear", "Prints well"];
// A topic page is also written content, so its words and maths are one of the calls. Its worked pages are not printed; its sheet has no diagrams.
const checksFor = (key: string) => (!key.startsWith("topic-") ? CHECKS : /\/(terms|takeaways)$/.test(key) ? [CHECKS[0], "Maths and wording right"]
  : [CHECKS[0], key.endsWith("/sheet") ? CHECKS[2] : CHECKS[1], "Maths and wording right"]);
const TOPIC_TOOLS = [...new Set(TOPIC_ROWS.map((r) => r.tool))];
const topicRows = Object.fromEntries(TOPIC_TOOLS.map((t) => [t, TOPIC_ROWS.filter((r) => r.tool === t)]));
const toolName = (id: string) => (TOPIC_TOOLS.includes(id) ? "Topic" : ALL_TOOLS.find((t) => t.id === id)!.name);
const toolsOf = (partId: string) => [...TOPIC_TOOLS.filter((t) => t === `topic-${partId.toLowerCase()}`), ...PARTS.find((p) => p.id === partId)!.tools];
const partOf = (toolId: string) => PARTS.find((p) => toolsOf(p.id).includes(toolId))?.id;
type Group = "topic" | "practice" | "exam";
const GROUPS: [string, Group][] = [["Topic page", "topic"], ["Practice", "practice"], ["Exam", "exam"]];
const groupOf = (r: Row): Group => (r.topic ? "topic" : r.exam ? "exam" : "practice");
const SCREENS = [{ id: "laptop", label: "Laptop", w: 1366, h: 768 }, { id: "phone", label: "Phone", w: 390, h: 800 }] as const;

const EMPTY: Entry = { marks: {}, note: "", flags: [] };

/** A seed in the address, so both screens open the same question and a flag can bring it back. */
const newSeed = () => Math.floor(Math.random() * 4294967296);

type View = "both" | "laptop" | "phone";
/** How the page is set out: which panels are open and which screens are shown. */
interface Layout { list: boolean; verdict: boolean; view: View }
const LAYOUT_KEY = "mt-audit-layout-2";
const loadLayout = (): Layout => {
  const d: Layout = { list: false, verdict: true, view: "both" };
  try { return { ...d, ...(JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? "{}") as Partial<Layout>) }; } catch { return d; }
};

function Screen({ spec, src, big, onBig, frame, hidden, alone }: { spec: (typeof SCREENS)[number]; src: string; big: boolean; hidden: boolean; alone: boolean; onBig: (on: boolean) => void; frame: (el: HTMLIFrameElement | null) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Enlarged, or the only screen shown: as large as fits the window. Side by side: as wide as its column.
    const fit = () => setScale(Math.min(el.clientWidth / spec.w, big ? el.clientHeight / spec.h : alone ? Math.max(420, window.innerHeight - 170) / spec.h : 1, big ? Infinity : 1));
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    fit();
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, [big, spec, alone]);
  // The frame stays in the same place in the page when enlarged, so the question on it is not lost.
  return (
    <div className={big ? "fixed inset-0 z-50 flex flex-col gap-2 bg-slate-900/90 p-4" : "flex min-w-0 flex-col gap-2"} style={big ? undefined : { display: hidden ? "none" : undefined, flex: alone || spec.id === "laptop" ? "1 1 0" : "0 0 250px" }}>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-sm font-semibold ${big ? "text-white" : "text-slate-600"}`}>{spec.label}</span>
        <button type="button" onClick={() => onBig(!big)} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-slate-700">{big ? "Close" : "Enlarge"}</button>
      </div>
      <div ref={box} className={big ? "min-h-0 flex-1" : ""}>
        <div className="mx-auto overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card" style={{ width: spec.w * scale, height: spec.h * scale }}>
          <iframe title={`${spec.label} view`} data-audit="" key={src} src={src} ref={frame} style={{ width: spec.w, height: spec.h, border: 0, transform: `scale(${scale})`, transformOrigin: "top left" }} />
        </div>
      </div>
    </div>
  );
}

/** Where the page was: kept in the address, so the preview viewer's Back to audit and a reload return to the same question. */
const fromAddress = () => {
  const q = new URLSearchParams(window.location.search);
  const at = q.get("at") ?? "";   // the exact question being looked at when the preview viewer was left
  return { id: q.get("tool") ?? "cpa-times", sub: q.has("tool") ? q.get("sub") ?? "" : "forward", seed: Number(q.get("seed")) || newSeed(), at: at.startsWith("/studio-") || at.startsWith("/dimensional-analysis-exam?") || at.includes("section=") ? at : undefined };
};

/** /audit without a login: the password box, so the page can be opened straight from a phone. */
export function AuditLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const submit = async (e: FormEvent) => { e.preventDefault(); setError(await unlockDevMode(password)); };
  return (
    <form onSubmit={submit} className="mx-auto mt-16 flex max-w-xs flex-col gap-3 p-4">
      <h1 className="text-2xl font-semibold">Audit</h1>
      <input type="password" aria-label="Admin password" placeholder="Admin password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-base" />
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={!password} className="min-h-11 rounded-full bg-blue-900 text-sm font-semibold text-white disabled:opacity-40">Log in</button>
    </form>
  );
}

export default function AuditPage() {
  const { store, save, sync } = useAuditStore();
  const narrow = useLayoutMode().phone, handset = usePhoneDevice();
  const phone = narrow || handset;   // a phone turned sideways is still a phone
  // A phone goes through menus: specification parts, then that part's sub-tools, then the live tool. An address that names a tool opens it.
  const [screen, setScreen] = useState<"parts" | "subs" | "tool">(() => new URLSearchParams(window.location.search).has("tool") ? "tool" : "parts");
  const [panel, setPanel] = useState<"calls" | "expects" | null>(null);
  const [rowsByTool, setRowsByTool] = useState<Record<string, Row[]>>(topicRows);
  const [pick, setPick] = useState<{ id: string; sub: string; seed: number; at?: string }>(fromAddress);
  const [part, setPart] = useState(() => partOf(pick.id) ?? "DE");
  const [open, setOpen] = useState(part);
  const [big, setBig] = useState<string | null>(null);
  const [layout, setLayout] = useState<Layout>(loadLayout);
  const arrange = (patch: Partial<Layout>) => {
    const next = { ...layout, ...patch };
    setLayout(next);
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(next)); } catch { /* private mode */ }
  };
  const frames = useRef<Record<string, HTMLIFrameElement | null>>({});

  // Each tool lists its own sub-tools.
  useEffect(() => {
    let live = true;
    void Promise.all(PARTS.flatMap((p) => p.tools).map(async (id) => {
      const m = await ALL_TOOLS.find((t) => t.id === id)!.load();
      return [id, toolRows(id, subToolsOf(m))] as const;
    })).then((all) => { if (live) setRowsByTool({ ...topicRows, ...Object.fromEntries(all) }); });
    return () => { live = false; };
  }, []);

  const id = `${pick.id}/${pick.sub}`;
  const entry = store[id] ?? EMPTY;
  const update = (patch: Partial<Entry>) => save(id, { ...entry, ...patch });
  useEffect(() => {
    window.history.replaceState(null, "", phone && screen !== "tool" ? "/audit" : `/audit?${new URLSearchParams({ tool: pick.id, sub: pick.sub, seed: String(pick.seed), ...(pick.at ? { at: pick.at } : {}) })}`);
  }, [pick, phone, screen]);
  const current = rowsByTool[pick.id]?.find((r) => r.sub === pick.sub);
  // an address with no sub-tool, or one that has gone, opens the tool's first
  useEffect(() => {
    const rows = rowsByTool[pick.id];
    if (rows?.length && !rows.some((r) => r.sub === pick.sub)) setPick((p) => ({ ...p, sub: rows[0].sub, at: undefined }));
  }, [rowsByTool, pick.id, pick.sub]);
  const src = pick.at ?? (current ? rowSrc(current, pick.seed) : "about:blank");
  const label = current?.label ?? toolName(pick.id);
  const kb = KNOWLEDGE[id];
  const here = (screen: string) => { const l = frames.current[screen]?.contentWindow?.location; return l ? `${l.pathname}${l.search}${l.hash}` : ""; };
  const flag = (screen: string) => { const at = here(screen); if (at && !entry.flags.includes(at)) update({ flags: [...entry.flags, at] }); };
  const goTo = (screen: string, path: string) => { const w = frames.current[screen]?.contentWindow; if (w && path) w.location.href = path; };

  const state = (key: string): "done" | "to fix" | "to check" => {
    const m = store[key]?.marks ?? {};
    return checksFor(key).some((c) => m[c] === "fix") ? "to fix" : checksFor(key).every((c) => m[c] === "pass") ? "done" : "to check";
  };
  const dot = (key: string) => ({ "to fix": "bg-amber-500", done: "bg-blue-700", "to check": "border border-slate-400" })[state(key)];
  const keyOf = (r: Row) => `${r.tool}/${r.sub}`;
  /** a specification part's rows in one group: its topic page, Practice or Exam */
  const sectionRows = (partId: string, group: Group) => toolsOf(partId).flatMap((t) => rowsByTool[t] ?? []).filter((r) => groupOf(r) === group);
  const partRows = (partId: string) => GROUPS.flatMap(([, group]) => sectionRows(partId, group));
  const count = (rows: Row[]) => `${rows.filter((r) => state(keyOf(r)) === "done").length}/${rows.length}`;
  // The next item of this part and section still to check, after the one on screen.
  const group = current ? groupOf(current) : "practice";
  const rows = sectionRows(part, group), at = rows.findIndex((r) => keyOf(r) === id);
  const next = [...rows.slice(at + 1), ...rows.slice(0, at)].find((r) => state(keyOf(r)) === "to check");
  const choose = (r: Row) => { setPick({ id: r.tool, sub: r.sub, seed: newSeed() }); setPanel(null); };
  const goNext = () => { if (next) choose(next); };
  const progress = `${part} · ${GROUPS.find(([, g]) => g === group)![0]} · ${count(rows)} done`;

  /** the lists of one part (its topic page if it has one, Practice, Exam), each tool's sub-tools under its name */
  const sections = (partId: string, row: (r: Row) => ReactNode) => GROUPS.map(([title, group]) => {
    const list = sectionRows(partId, group);
    if (group === "topic" && !list.length) return null;
    return (
      <section key={title} className="flex flex-col gap-1">
        <h2 className={`mt-2 flex justify-between border-b border-slate-200 px-2 pb-1 font-semibold ${phone ? "text-lg" : "text-sm"}`}>
          <span>{title}</span>{list.length > 0 && <span className="font-normal text-slate-500">{count(list)}</span>}
        </h2>
        {!list.length && <p className="px-2 py-1 text-sm text-slate-500">Nothing built yet</p>}
        {toolsOf(partId).map((t) => {
          const mine = list.filter((r) => r.tool === t);
          return mine.length === 0 ? null : (
            <div key={t} className={`flex flex-col ${phone ? "gap-2" : ""}`}>
              <h3 className="px-2 pt-2 text-xs font-semibold text-slate-500">{toolName(t)}</h3>
              {mine.map(row)}
            </div>
          );
        })}
      </section>
    );
  });
  const strands = [...new Set(PARTS.map((p) => p.strand))];
  const findings = FINDINGS[id];
  const mine = (
    <div className="mb-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
      <p className="font-semibold">Checked for you</p>
      {findings ? findings.map((f) => (
        <details key={f.check} className="mt-1.5">
          <summary className="cursor-pointer"><span className={f.state === "pass" ? "text-blue-800" : "text-amber-800"}>{f.state === "pass" ? "✓" : "!"}</span> {f.check}{f.state === "note" ? ": your view needed" : ""}</summary>
          <p className="mt-1 pl-4 leading-relaxed text-slate-600">{f.text}</p>
        </details>
      )) : <p className="mt-1 text-slate-500">Not checked yet.</p>}
    </div>
  );
  const pill = (on: boolean) => `whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-semibold ${on ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`;

  const strip = "shrink-0 border-slate-300 bg-white px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 lg:border-x lg:[writing-mode:vertical-rl]";
  const hide = "rounded-lg border border-slate-300 px-2 text-sm font-semibold text-slate-600";

  const knowledge = kb ? (
    <div className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-slate-700">
      <p>{kb.spec}</p>
      <ul className="list-disc pl-5">{kb.exam.map((x) => <li key={x}>{x}</li>)}</ul>
      <p>{kb.books}</p>
      <p className="font-semibold">Check on the screens</p>
      <ul className="list-disc pl-5">{kb.watch.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="text-xs text-slate-500">From {kb.record}</p>
    </div>
  ) : <p className="mt-2 text-sm text-slate-500">No summary written for this sub-tool yet.</p>;
  const status = { loading: "Loading your marks…", saving: "Saving…", saved: "Saved. Your marks are on all your devices.", offline: "Not synced: your marks are kept on this device and sent next time." }[sync];
  const verdict = (
    <>
      {mine}
      <p className="text-sm font-semibold">Your calls <span className="font-normal text-slate-500">· {state(id)}</span></p>
      {checksFor(id).map((c) => (
        <div key={c} className="flex items-center justify-between gap-2 py-1.5">
          <span className="text-sm">{c}</span>
          <span className="flex shrink-0 gap-1">
            {(["pass", "fix"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={entry.marks[c] === v} aria-label={`${c}: ${v}`} onClick={() => update({ marks: { ...entry.marks, [c]: v } })}
                className={`rounded-lg border px-2.5 text-xs font-semibold capitalize ${phone ? "min-h-11 min-w-14" : "py-1"} ${entry.marks[c] !== v ? "border-slate-300 text-slate-600" : v === "pass" ? "border-blue-700 bg-blue-700 text-white" : "border-amber-700 bg-amber-700 text-white"}`}>{v}</button>
            ))}
          </span>
        </div>
      ))}
      <label className="mt-3 block text-sm font-semibold" htmlFor="audit-note">What needs fixing</label>
      <textarea id="audit-note" rows={5} value={entry.note} onChange={(e) => update({ note: e.target.value })} className={`mt-1 w-full rounded-lg border border-slate-300 p-2 ${phone ? "text-base" : "text-sm"}`} />
      {next && <button type="button" onClick={goNext} className="mt-3 min-h-11 w-full rounded-full bg-blue-900 text-sm font-semibold text-white">Next: {next.label}</button>}
      <p role="status" className="mt-3 text-xs text-slate-500">{status}</p>
    </>
  );
  const flagList = entry.flags.length > 0 && (
    <ul className="mt-3 flex flex-col gap-1 text-sm">
      {entry.flags.map((f, i) => (
        <li key={f} className="flex items-center gap-3">
          <button type="button" className="min-h-9 font-semibold text-blue-900" onClick={() => { if (phone) { setPanel(null); window.setTimeout(() => goTo("phone", f), 50); } else goTo(layout.view === "phone" ? "phone" : "laptop", f); }}>Flagged question {i + 1}</button>
          <button type="button" className="min-h-9 text-slate-500" onClick={() => update({ flags: entry.flags.filter((x) => x !== f) })}>Remove</button>
        </li>
      ))}
    </ul>
  );

  // A phone: a menu at a time, then the tool alone under one bar. Everything else is behind Check.
  if (phone) {
    const laptop = `/preview?${new URLSearchParams({ size: "laptop", view: "admin", audit: `${pick.id}|${pick.sub}|${pick.seed}`, path: here("phone") || src })}`;
    const row = "flex min-h-14 w-full items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 text-left text-base font-semibold shadow-card";
    const back = "flex h-11 min-w-11 items-center justify-center rounded-xl text-xl font-semibold text-blue-900";
    const bar = (title: string, onBack: () => void, label: string, action?: ReactNode) => (
      <div className="flex shrink-0 items-center gap-1 border-b border-slate-300 bg-white p-1.5">
        <button type="button" aria-label={label} className={back} onClick={onBack}>←</button>
        <h1 className="min-w-0 flex-1 truncate text-base font-semibold">{title}</h1>
        {action}
      </div>
    );
    const chosen = PARTS.find((p) => p.id === part)!;
    if (screen !== "tool") return (
      <div className="flex min-h-[100dvh] flex-col bg-[#f8f9fb] text-slate-900">
        {screen === "parts"
          ? bar("Audit", () => { window.location.href = "/"; }, "Site home")
          : bar(`${chosen.id} ${chosen.name}`, () => setScreen("parts"), "All parts")}
        <div className="flex flex-col gap-2 p-3">
          {screen === "parts" ? strands.map((strand) => (
            <div key={strand} className="flex flex-col gap-2">
              <h2 className="px-1 pt-2 text-sm font-semibold text-slate-500">{strand}</h2>
              {PARTS.filter((p) => p.strand === strand).map((p) => (
                <button key={p.id} type="button" className={row} onClick={() => { setPart(p.id); setScreen("subs"); }}>
                  <span className="shrink-0 text-sm text-slate-500">{p.id}</span><span className="min-w-0 flex-1">{p.name}</span><span className="text-sm font-normal text-slate-500">{count(partRows(p.id))}</span>
                </button>
              ))}
            </div>
          )) : sections(part, (r) => (
            <button key={keyOf(r)} type="button" className={row} onClick={() => { choose(r); setScreen("tool"); }}>
              <span className={`h-3 w-3 shrink-0 rounded-full ${dot(keyOf(r))}`} />
              <span className="min-w-0 flex-1">{r.label}</span><span className="text-sm font-normal text-slate-500">{state(keyOf(r))}</span>
            </button>
          ))}
        </div>
      </div>
    );
    return (
      <div className="flex h-[100dvh] flex-col bg-[#f8f9fb] text-slate-900">
        {bar(label, () => { if (panel) setPanel(null); else setScreen("subs"); }, panel ? "Back to the tool" : "Sub-tools", (
          <button type="button" aria-pressed={!!panel} onClick={() => setPanel(panel ? null : "calls")} className={`${pill(!!panel)} min-h-11`}>Check{entry.flags.length ? ` (${entry.flags.length})` : ""}</button>
        ))}
        {/* the frame stays mounted while Check is open, so the question is not lost. It fills a sized box: iOS would otherwise stretch it to the height of the page inside */}
        <div className={panel ? "hidden" : "relative min-h-0 flex-1"}>
          <iframe title="Phone view" data-audit="" key={src} src={src} ref={(el) => { frames.current.phone = el; }} className="absolute inset-0 h-full w-full border-0" />
        </div>
        {panel && (
          <div className="min-h-0 flex-1 overflow-auto bg-white p-3">
            <div className="mb-3 flex gap-2">
              {(["calls", "expects"] as const).map((t) => <button key={t} type="button" aria-pressed={panel === t} onClick={() => setPanel(t)} className={`${pill(panel === t)} min-h-11 flex-1`}>{t === "calls" ? "Your calls" : "Expects"}</button>)}
            </div>
            {panel === "expects" ? knowledge : (
              <>
                <div className="mb-3 flex gap-2">
                  <button type="button" className={`${pill(false)} min-h-11 flex-1`} onClick={() => flag("phone")}>Flag this question</button>
                  <button type="button" className={`${pill(false)} min-h-11 flex-1`} onClick={() => { window.location.href = laptop; }}>Laptop view</button>
                </div>
                {verdict}{flagList}
              </>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fb] text-slate-900 lg:h-screen lg:flex-row lg:overflow-hidden">
      {!layout.list && <button type="button" className={strip} onClick={() => arrange({ list: true })} aria-label="Show the menu">» Menu</button>}
      <nav className={`shrink-0 overflow-auto border-r border-slate-300 bg-white p-3 lg:w-64 ${layout.list ? "" : "hidden"}`}>
        <div className="flex items-center justify-between">
          <a href="/" className="text-sm font-semibold text-blue-900">← Home</a>
          <button type="button" className={hide} onClick={() => arrange({ list: false })} aria-label="Hide the menu">«</button>
        </div>
        <h1 className="py-2 text-2xl font-semibold">Audit</h1>
        {strands.map((strand) => (
          <div key={strand}>
            <h2 className="px-2 pb-1 pt-3 text-xs font-semibold text-slate-500">{strand}</h2>
            {PARTS.filter((p) => p.strand === strand).map((p) => (
              <div key={p.id}>
                <button type="button" aria-expanded={open === p.id} onClick={() => setOpen(open === p.id ? "" : p.id)} className="flex w-full justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-sm font-semibold hover:bg-slate-50">
                  <span><span className="text-slate-500">{p.id}</span> {p.name}</span><span className="font-normal text-slate-500">{count(partRows(p.id))}</span>
                </button>
                {open === p.id && <div className="pb-2 pl-2">{sections(p.id, (r) => (
                  <button key={keyOf(r)} type="button" onClick={() => { setPart(p.id); choose(r); }} className={`flex w-full items-center gap-2 rounded-lg py-1.5 pl-3 pr-2 text-left text-sm ${id === keyOf(r) ? "bg-blue-100 font-semibold" : "hover:bg-slate-50"}`}>
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot(keyOf(r))}`} title={state(keyOf(r))} />{r.label}
                  </button>
                ))}</div>}
              </div>
            ))}
          </div>
        ))}
      </nav>

      <main className="min-w-0 flex-1 overflow-auto p-4">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500">{progress} · {toolName(pick.id)}</p>
            <h2 className="text-2xl font-semibold">{label}</h2>
          </div>
          <div className="flex gap-2" role="group" aria-label="Screens shown">
            {(["laptop", "phone", "both"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={layout.view === v} className={`${pill(layout.view === v)} capitalize`} onClick={() => arrange({ view: v })}>{v}</button>
            ))}
          </div>
        </div>
        <div className="flex items-start gap-3">
          {SCREENS.map((s) => (
            <Screen key={s.id} spec={s} src={src} hidden={layout.view !== "both" && layout.view !== s.id} alone={layout.view === s.id} big={big === s.id} onBig={(on) => setBig(on ? s.id : null)} frame={(el) => { frames.current[s.id] = el; }} />
          ))}
        </div>
        <div className="mt-3">
          <button type="button" className={pill(false)} onClick={() => flag(layout.view === "phone" ? "phone" : "laptop")}>Flag this question</button>
        </div>
        {flagList}
        <details className="mt-4 rounded-2xl border border-slate-300 bg-white p-4 shadow-card">
          <summary className="cursor-pointer font-semibold">What the knowledge base expects</summary>
          {knowledge}
        </details>
      </main>

      {!layout.verdict && <button type="button" className={strip} onClick={() => arrange({ verdict: true })} aria-label="Show your verdict">« Verdict</button>}
      <aside className={`shrink-0 overflow-auto border-l border-slate-300 bg-white p-4 lg:w-80 ${layout.verdict ? "" : "hidden"}`}>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-semibold">Verdict</h3>
          <button type="button" className={hide} onClick={() => arrange({ verdict: false })} aria-label="Hide your verdict">»</button>
        </div>
        {verdict}
      </aside>
    </div>
  );
}
