import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Archive, ArchiveRestore, Folders, Pencil, Search, Star, X } from "lucide-react";
import { academicYear, deckStatus, loadLibrary, updateLibrary, type LibraryDeck } from "../decks/folders";
import { DeckFiling } from "./DeckFiling";

const filters = ["Recent", "Favourites", "Drafts", "Ready", "Published", "Archive"] as const;
type Filter = typeof filters[number];
const action = "inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-lg px-2 text-sm font-semibold text-blue-900 hover:bg-blue-50 disabled:opacity-50";


export function DeckLibrary({ phone }: { phone: boolean }) {
  const [rows, setRows] = useState<LibraryDeck[] | null>();
  const [reload, setReload] = useState(0);
  const [filter, setFilter] = useState<Filter>("Recent");
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [ids, setIds] = useState<string[]>([]);
  const [filing, setFiling] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let live = true;
    void loadLibrary().then(result => { if (live) setRows(result?.decks ?? null); });
    return () => { live = false; };
  }, [reload]);
  if (rows === undefined) return <p role="status">Loading decks…</p>;
  if (!rows) return <button className={action} onClick={() => setReload(n => n+1)}>Retry loading decks</button>;
  const archive = filter === "Archive";
  const years = [...new Set(rows.flatMap(d => d.archive ? [d.archive] : []))].sort().reverse();
  const shown = rows.filter(d => {
    if (!d.title.toLowerCase().includes(query.trim().toLowerCase())) return false;
    if (archive) return !!d.archive && (!year || d.archive === year);
    if (filter === "Published") return d.published;
    if (d.archive) return false;
    if (filter === "Favourites") return d.favourite;
    if (filter === "Drafts") return !d.ready && !d.published;
    if (filter === "Ready") return d.ready;
    return true;
  });
  const clear = () => { setIds([]); setNotice(""); setError(""); };
  const change = async (selected: string[], patch: Partial<Pick<LibraryDeck, "favourite" | "ready" | "archive">>) => {
    const key = Object.keys(patch)[0] as keyof typeof patch;
    setBusy(true); setNotice(""); setError("");
    const failure = await updateLibrary(selected, key, patch[key] ?? null);
    setBusy(false);
    if (failure) { setError(failure); return; }
    setRows(rows.map(d => selected.includes(d.id) ? { ...d, ...patch } : d));
    if (key !== "favourite") {
      setIds([]);
      setNotice(key === "archive" ? (patch.archive ? "Archived. Folder links and publication unchanged." : "Restored to Recent.") : "Teaching status updated.");
    } else if (filter === "Favourites") setIds(ids.filter(id => !selected.includes(id)));
  };
  const moveToArchive = () => {
    const now = new Date();
    const start = window.prompt("Academic year starting in (YYYY). Folder links and publication stay unchanged.", String(now.getFullYear() - Number(now.getMonth() < 8)));
    if (start === null) return;
    if (!/^20[0-9]{2}$/.test(start)) { setError("Enter a four-digit year from 2000 to 2099."); return; }
    void change(ids, { archive: start });
  };
  const allReady = rows.filter(d => ids.includes(d.id)).every(d => d.ready);
  return <section className="mt-4 pb-40">
    <fieldset disabled={busy} className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-300 px-3">
          <Search size={16}/><input className="min-w-0 flex-1 outline-none" type="search" aria-label="Search titles" placeholder="Search titles" value={query} onChange={e => { clear(); setQuery(e.target.value); }}/>
        </label>
        <select className="h-11 rounded-xl border bg-white px-2 text-sm font-semibold" aria-label="Library view" value={filter}
          onChange={e => { clear(); setFilter(e.target.value as Filter); setYear(""); }}>
          {filters.map(name => <option key={name}>{name}</option>)}
        </select>
        {archive && <select className="h-11 rounded-xl border bg-white px-2 text-sm" aria-label="Academic year" value={year} onChange={e => { clear(); setYear(e.target.value); }}>
          <option value="">All years</option>{years.map(y => <option value={y} key={y}>{academicYear(y)}</option>)}
        </select>}
      </div>
      <div className="flex min-h-12 items-center justify-between text-sm text-slate-500">
        <span>{shown.length} {shown.length === 1 ? "deck" : "decks"} · Last edited first</span>
        {!!shown.length && shown.length <= 1000 && <button className={action} onClick={() => setIds(ids.length === shown.length ? [] : shown.map(d => d.id))}>{ids.length === shown.length ? "Clear" : "Select all"}</button>}
      </div>
      {notice && <p role="status" className="mb-3 text-sm text-blue-900">{notice}</p>}
      {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
      <div className="divide-y rounded-2xl border border-slate-200 bg-white">
        {!shown.length && <p className="p-6 text-center text-sm text-slate-500">{filter === "Favourites" && !query ? "Star a lesson in Recent to see it here." : "No matching decks"}</p>}
        {shown.map(d => <div key={d.id} className="flex items-center px-1 py-2 sm:px-3">
          <label className={action}><input className="h-5 w-5 accent-blue-900" type="checkbox" aria-label={`Select ${d.title}`} checked={ids.includes(d.id)}
            onChange={e => setIds(e.target.checked ? [...ids,d.id] : ids.filter(id => id !== d.id))}/></label>
          <Link className="min-w-0 flex-1 py-1" to={`/decks/${d.id}`}>
            <span className="block break-words text-sm font-semibold">{d.title}</span>
            <span className="block text-xs text-slate-500">{deckStatus(d)} · {new Date(d.edited).toLocaleDateString("en-GB")}</span>
          </Link>
          <button className={action} aria-label={`Favourite ${d.title}`} aria-pressed={d.favourite} title="Favourite" onClick={() => change([d.id], { favourite: !d.favourite })}><Star size={18} className={d.favourite ? "fill-amber-400 text-amber-600" : "text-slate-400"}/></button>
          <Link className={action} title={phone ? "Organise" : "Edit"} aria-label={`Edit ${d.title}`} to={`/decks/${d.id}?${phone ? "organise" : "edit"}=1`}><Pencil size={17}/></Link>
        </div>)}
      </div>
      {!!ids.length && <div className="fixed inset-x-2 bottom-3 z-40 mx-auto flex max-w-xl flex-wrap items-center justify-around rounded-2xl border bg-white p-2 shadow-xl">
        <button className={action} aria-label="Clear selection" onClick={clear}><X size={16}/>{ids.length}</button>
        <button className={action} onClick={() => setFiling(true)}><Folders size={17}/>File</button>
        <button className={action} onClick={() => change(ids, { ready: !allReady })}>{allReady ? "Clear ready" : "Mark ready"}</button>
        {archive ? <button className={action} onClick={() => change(ids, { archive: null })}><ArchiveRestore size={16}/>Restore</button>
          : <button className={action} onClick={moveToArchive}><Archive size={16}/>Archive</button>}
      </div>}
    </fieldset>
    {filing && <DeckFiling initial="class" deck={ids.length === 1 ? rows.find(d => d.id === ids[0])! : { id: "", title: "" }}
      bulk={ids.length > 1 ? ids : undefined} close={changed => { setFiling(false); if (changed) { clear(); setNotice("Folders updated"); } }}/>}
  </section>;
}
