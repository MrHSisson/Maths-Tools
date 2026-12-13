import { DeckFiling } from "./DeckFiling";
import { MobileOrder, tap } from '../decks/MobileOrder';
import { useMemo, useState, type DragEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Folders, Folder as FolderIcon, FolderInput, FolderPlus, GripVertical, LayoutGrid, List, MoreHorizontal, Pencil, Search, Trash2, X } from 'lucide-react';
import { deckStatus, FIRST_DIR, UNFILED, flatten, pathTo, sendFolderOp, setDeckFolders, sortDecks, useFolderDecks, useReload, useSearch, useTree, type Folder, type FolderDeck, type FolderOp, type SortDir, type SortKey, type Tree } from '../decks/folders';
import type { Pitch, Slide } from '../decks/types';
import { DeckCard, type GalleryDeck } from './DeckGallery';
import DeckList from './DeckList';

const dateOf = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const ROOT_NAME: Record<Tree, string> = { class: 'Classes', topic: 'Topics' };
type Drag = { kind: 'deck' | 'folder'; id: string } | null;
const iconBtn = 'grid h-8 w-8 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 disabled:opacity-30';

type Layout = 'list' | 'cards';
const LAYOUT_KEY = 'mt-folder-layout';
/** A plain list (title, band, dates) unless the preview cards were chosen, remembered on this device. */
function useLayout(): [Layout, (l: Layout) => void] {
  const [layout, set] = useState<Layout>(() => { try { return localStorage.getItem(LAYOUT_KEY) === 'cards' ? 'cards' : 'list'; } catch { return 'list'; } });
  return [layout, (l) => { set(l); try { localStorage.setItem(LAYOUT_KEY, l); } catch { /* the choice just is not remembered */ } }];
}

/** Decks as a file explorer: a breadcrumb trail, the opened folder's subfolders, and its decks, either as a plain list (name, band, dates, sortable by column; the
 *  default) or as preview cards, most recently made first from the left. A search box looks through every folder. Folders go inside folders, and decks in no folder are under **Not filed**. Only the opened folder's decks (and their first slides) are read. With
 *  `canEdit` (signed in) folders can be made, renamed, moved, reordered and deleted, and a card or a folder can be dragged onto
 *  a folder or a breadcrumb. `publicMode` is what anyone sees: the topic tree's published decks only, read-only. */
export default function FolderView({ tree, canEdit: editable, mobile = false, publicMode = false }: { tree: Tree; canEdit: boolean; mobile?: boolean; publicMode?: boolean }) {
  const canEdit = editable && !publicMode;
  const phone = mobile && canEdit;
  const [ordering, setOrdering] = useState(false);
  const [busy, setBusy] = useState(false);
  const [params, setParams] = useSearchParams();
  const [reload, bump] = useReload();
  const data = useTree(tree, reload, publicMode);
  const [drag, setDrag] = useState<Drag>(null);
  const [over, setOver] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [bulk, setBulk] = useState(false);
  const [filing, setFiling] = useState<{ id: string; title: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());       // decks ticked in the list, to move together
  const [moving, setMoving] = useState<{ kind: 'decks'; ids: string[]; title: string } | { kind: 'folder'; id: string; title: string } | null>(null);       // the folder picker is open for these decks (or this folder)
  const [mark, setMark] = useState<{ id: string; pos: 'before' | 'after' | 'into' } | null>(null);       // where a dragged folder would land on a tile
  const [deckMark, setDeckMark] = useState<{ id: string; after: boolean } | null>(null);       // where a dragged deck would land among the cards
  const [sortChosen, setSortChosen] = useState(false);       // true once a column or My order has been picked; until then a folder Harry has arranged opens in his order
  const [pickQuery, setPickQuery] = useState('');
  const wanted = params.get('folder');
  const folders = data?.folders ?? [];
  const here = wanted === UNFILED ? UNFILED : wanted && folders.some((f) => f.id === wanted) ? wanted : null;       // an unknown or deleted folder shows the top level
  const realHere = here && here !== UNFILED ? here : null;
  const go = (id: string | null) => { setPicked(new Set()); setParams((p) => { const n = new URLSearchParams(p); if (id) n.set('folder', id); else n.delete('folder'); return n; }, { replace: true }); };
  const [query, setQuery] = useState('');
  const q = query.replace(/\s+/g, ' ').trim().slice(0, 80);
  const [layout, setLayout] = useLayout();
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: 'made', dir: 'desc' });
  const asCards = !phone && layout === 'cards';
  const decks = useFolderDecks(here, tree, reload, publicMode, asCards);       // the list needs no pictures, so none are read for it
  const hasOrder = !!decks?.some((d) => d.order !== undefined);
  const effSort: { key: SortKey; dir: SortDir } = sortChosen || !hasOrder || !realHere ? sort : { key: 'mine', dir: 'asc' };
  const sorted = useMemo(() => (decks ? sortDecks(decks, effSort.key, effSort.dir) : decks), [decks, effSort.key, effSort.dir]);
  const results = useSearch(q, publicMode, asCards);
  const sortedResults = useMemo(() => (results ? sortDecks(results, sort.key, sort.dir) : results), [results, sort]);
  if (data === null) return <p className="mt-8 text-slate-500">Folders come from the website, so they can't be shown here.</p>;
  if (data === undefined) return <p className="mt-8 text-slate-500" role="status">Loading…</p>;

  const byId = new Map(folders.map((f) => [f.id, f]));
  const crumbs = here === UNFILED ? [{ id: UNFILED, name: 'Not filed' }] : here ? pathTo(folders, here) : [];
  const tiles = here === UNFILED ? [] : folders.filter((f) => f.parent === here).sort((a, b) => a.position - b.position);
  const inSubtree = (id: string, root: string): boolean => { for (let f = byId.get(id), n = 0; f && n < 20; f = f.parent ? byId.get(f.parent) : undefined, n++) if (f.id === root) return true; return false; };
  const label = (f: Folder) => pathTo(folders, f.id).map((x) => x.name).join(' › ');
  const act = async (op: FolderOp) => { const e = await sendFolderOp(op); setError(e); bump(); return e; };
  const canDrop = (destination: string | null) => {
    if (!canEdit || !drag) return false;
    if (drag.kind === 'folder') {
      return destination !== UNFILED && byId.get(drag.id)?.parent !== destination
        && (destination === null || !inSubtree(destination, drag.id));
    }
    return destination !== null && destination !== here;
  };
  const finishDrag = () => { setDrag(null); setOver(null); setMark(null); setDeckMark(null); };
  const drop = (destination: string | null) => (e: DragEvent) => {
    if (!drag || !canDrop(destination)) return;
    e.preventDefault();
    e.stopPropagation();
    finishDrag();
    if (drag.kind === 'folder') {
      void act({ op: 'move', id: drag.id, parent: destination });
    } else if (destination !== null) {
      const otherFolders = (data.byDeck[drag.id] ?? []).filter((id) => id !== realHere);
      void saveFiling(drag.id, destination === UNFILED ? [] : [...new Set([...otherFolders, destination])]);
    }
  };
  const saveFiling = async (deckId: string, folderIds: string[]) => {
    const failure = await setDeckFolders(deckId, tree, folderIds);
    setError(failure);
    if (!failure) bump();
  };
  /** Move the decks into a folder by clicking: out of the folder being viewed, into the chosen one (the same as dragging them there). */
  const moveDecks = async (ids: string[], destination: string | null) => {
    if (busy || (destination === null && !window.confirm('Remove the selected decks from every folder in this view?'))) return;
    setBusy(true); setNotice(null);
    setMoving(null); setPickQuery(''); setError(null);
    let done = 0;
    for (const id of ids) {
      const others = (data.byDeck[id] ?? []).filter((f) => f !== realHere);
      const failure = await setDeckFolders(id, tree, destination === null ? [] : [...new Set([...others, destination])]);
      if (failure) { setError(`${done} of ${ids.length} moved. ${failure}`); break; }
      done++;
    }
    setBusy(false);
    setPicked(new Set(ids.slice(done)));
    if (done === ids.length) setNotice(`${done} deck${done === 1 ? '' : 's'} moved to ${destination === null ? 'Not filed' : byId.get(destination)?.name ?? 'the folder'}.`);
    bump();
  };
  const togglePick = (id: string) => setPicked((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const unfileDeck = (deckId: string) => saveFiling(deckId, (data.byDeck[deckId] ?? []).filter((f) => f !== realHere));
  const startFiling = (d: { id: string; title: string }) => {
    setFiling(d); setNotice(null); setError(null);
  };
  const target = (id: string | null) => canDrop(id) ? {
    onDragOver: (e: DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; },
    onDragEnter: (e: DragEvent) => { e.preventDefault(); setOver(id ?? '__root'); },
    onDragLeave: (e: DragEvent) => {
      if (e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) return;
      setOver((o) => o === (id ?? '__root') ? null : o);
    },
    onDrop: drop(id),
  } : {};
  const lit = (id: string | null) => (over === (id ?? '__root') && drag ? 'bg-blue-50 ring-2 ring-blue-400' : '');

  const onSort = (key: SortKey) => { setSortChosen(true); setSort((x) => (x.key === key && effSort.key === key ? { key, dir: x.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: FIRST_DIR[key] })); };
  /** Put a dragged deck before another (or at the end) in the folder's own order. */
  const reorderDecks = async (dragId: string, beforeId: string | null) => {
    if (!realHere || !sorted) return;
    const ids = sorted.map((d) => d.id).filter((id) => id !== dragId);
    const at = beforeId && beforeId !== dragId ? ids.indexOf(beforeId) : -1;
    ids.splice(at < 0 ? ids.length : at, 0, dragId);
    setSortChosen(true); setSort({ key: 'mine', dir: 'asc' });
    await act({ op: 'orderDecks', folder: realHere, ids });
  };
  /** A folder tile takes a dragged sibling folder: the top or bottom edge puts it before or after, the middle puts it inside (like any other folder). */
  const siblingDrag = (f: Folder) => drag?.kind === 'folder' && drag.id !== f.id && byId.get(drag.id)?.parent === f.parent;
  const tileTarget = (f: Folder) => {
    if (!siblingDrag(f)) return target(f.id);
    const zone = (e: DragEvent): 'before' | 'after' | 'into' => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); const t = asCards ? (e.clientX - r.left) / r.width : (e.clientY - r.top) / r.height; return t < 0.3 ? 'before' : t > 0.7 ? 'after' : 'into'; };
    return {
      onDragOver: (e: DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; const z = zone(e); setMark((m) => (m?.id === f.id && m.pos === z ? m : { id: f.id, pos: z })); },
      onDragEnter: (e: DragEvent) => e.preventDefault(),
      onDragLeave: (e: DragEvent) => { if (e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) return; setMark((m) => (m?.id === f.id ? null : m)); },
      onDrop: (e: DragEvent) => {
        e.preventDefault(); e.stopPropagation();
        if (!drag) return;
        const z = zone(e), dragged = drag.id;
        finishDrag();
        if (z === 'into') { if (canDrop(f.id)) void act({ op: 'move', id: dragged, parent: f.id }); return; }
        const line = tiles.filter((x) => x.id !== dragged), i = line.findIndex((x) => x.id === f.id);
        void act({ op: 'place', id: dragged, before: z === 'before' ? f.id : line[i + 1]?.id ?? null });
      },
    };
  };
  const tileLit = (f: Folder) => mark?.id === f.id && drag?.kind === 'folder' ? (mark.pos === 'before' ? 'shadow-[0_-4px_0_0_#3b82f6]' : mark.pos === 'after' ? 'shadow-[0_4px_0_0_#3b82f6]' : 'bg-blue-50 ring-2 ring-blue-400') : lit(f.id);
  const subtreeDecks = (id: string) => new Set(Object.entries(data.byDeck).filter(([, fs]) => fs.some((f) => inSubtree(f, id))).map(([d]) => d)).size;
  /** Where a deck is in this tree, for a search result ("A-Level › Further Maths", "+1 more" when it is in several, or "Not filed"). */
  const pathText = (deckId: string) => {
    const ids = data.byDeck[deckId] ?? [];
    const first = ids.length ? byId.get(ids[0]) : undefined;
    return first ? `${label(first)}${ids.length > 1 ? ` +${ids.length - 1} more` : ''}` : 'Not filed';
  };
  /** In a folder, a deck can also be taken out of that folder. */
  const toCard = (d: FolderDeck, inFolder: boolean): GalleryDeck => ({
    id: d.id, title: d.title, summary: d.summary, pitch: d.pitch as Pitch | undefined, slides: d.slides, preview: d.preview as Slide | undefined, ...(inFolder ? {} : { sub: pathText(d.id) }),
    badge: canEdit && (d.archive || d.ready || !d.published) ? deckStatus(d) : undefined, notes: [`made ${dateOf(d.madeAt)}`, `edited ${dateOf(d.editedAt)}`, d.published ? 'published' : 'not published'],
    action: canEdit ? (
      <>
        <Link to={`/decks/${d.id}?edit=1`} draggable={false} aria-label={`Edit ${d.title}`} title="Edit this deck" className={iconBtn}><Pencil size={16} /></Link>
        {inFolder && <button onClick={() => { setMoving({ kind: 'decks', ids: [d.id], title: d.title }); setPickQuery(''); }} aria-label={`Move ${d.title} to a folder`} title="Move to a folder" className={iconBtn}><FolderInput size={16} /></button>}
        <button onClick={() => startFiling(d)} aria-label={`File ${d.title}`} title="Classes and topics" className={iconBtn}><Folders size={16} /></button>
        {inFolder && realHere && <button onClick={() => void unfileDeck(d.id)} aria-label={`Take ${d.title} out of ${byId.get(realHere)?.name}`} title="Take out of this folder" className={`${iconBtn} hover:bg-red-50 hover:text-red-600`}><X size={16} /></button>}
      </>
    ) : undefined,
  });
  const cards = (asCards ? sorted ?? [] : []).map((d) => toCard(d, true));
  const dragProps = { onDragStart: (id: string) => setDrag({ kind: 'deck', id }), onDragEnd: finishDrag };
  const arranging = canEdit && effSort.key === 'mine' && !!realHere;
  const cardGrid = (list: GalleryDeck[], where?: string, arrange = false) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map((d, i) => {
      const live = arrange && arranging && drag?.kind === 'deck' && drag.id !== d.id;
      const side = (e: DragEvent) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); return e.clientX - r.left > r.width / 2; };
      return (
        <div key={d.id} className={`rounded-2xl ${deckMark?.id === d.id ? (deckMark.after ? 'shadow-[4px_0_0_0_#3b82f6]' : 'shadow-[-4px_0_0_0_#3b82f6]') : ''}`}
          onDragOver={live ? (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; const after = side(e); setDeckMark((m) => (m?.id === d.id && m.after === after ? m : { id: d.id, after })); } : undefined}
          onDragLeave={live ? (e) => { if (e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) return; setDeckMark((m) => (m?.id === d.id ? null : m)); } : undefined}
          onDrop={live ? (e) => { e.preventDefault(); e.stopPropagation(); const after = side(e), dragged = drag!.id; setDeckMark(null); finishDrag(); void reorderDecks(dragged, after ? (list[i + 1]?.id ?? null) : d.id); } : undefined}>
          <DeckCard d={d} admin={canEdit} where={where} {...(where ? dragProps : {})} />
        </div>
      );
    })}</div>
  );
  const folderMatches = q ? folders.filter((f) => f.name.toLowerCase().includes(q.toLowerCase())).slice(0, 12) : [];

  const mobileList = (rows: FolderDeck[], search = false) => (
    <div className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
      {rows.map(d => <div key={d.id} className={`flex items-center gap-1 px-1 py-1 ${!search && picked.has(d.id) ? "bg-blue-50" : ""}`}>
        {!search && <label className={tap}><input type="checkbox" aria-label={`Select ${d.title}`} disabled={busy} checked={picked.has(d.id)} onChange={() => togglePick(d.id)} className="h-5 w-5 accent-blue-900" /></label>}
        <Link to={`/decks/${d.id}`} className="min-w-0 flex-1 px-1 py-2">
          <span className="block break-words text-sm font-semibold text-slate-900">{d.title}</span>
          <span className="block truncate text-xs text-slate-500">{d.slides} slides · {deckStatus(d)}{search && pathText(d.id) ? ` · ${pathText(d.id)}` : ""}</span>
        </Link>
        <button className={tap} aria-label={`File ${d.title}`} title="Classes and topics" onClick={() => startFiling(d)}><Folders size={18}/></button>
        <Link aria-label={`Organise ${d.title}`} className={tap + " px-2"} to={`/decks/${d.id}?organise=1`} state={{ folder: here, tree }}>Organise</Link>
      </div>)}
    </div>
  );
  const controls = (
    <>
    {canEdit && bulk && <DeckFiling deck={{ id: "", title: "" }} initial={tree} bulk={[...picked]} close={changed => {
      setBulk(false);
      if (changed) { setNotice("Folders updated"); setError(null); setPicked(new Set()); bump(); }
    }}/>}
    {canEdit && filing && <DeckFiling deck={filing} initial={tree} close={changed => {
      setFiling(null);
      if (changed) { setNotice("Folders updated"); setPicked(new Set()); bump(); }
    }}/>}
    <div className="flex flex-wrap items-center gap-2">
      <label className="flex min-w-[12rem] flex-1 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 sm:max-w-md">
        <Search size={16} className="shrink-0 text-slate-400" />
        <input value={query} onChange={(e) => { setQuery(e.target.value); if (phone) setPicked(new Set()); }} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }} maxLength={80} placeholder="Search every deck" aria-label="Search decks" className="w-full bg-transparent text-sm outline-none" />
        {query && <button onClick={() => setQuery('')} aria-label="Clear the search" className="text-slate-400 hover:text-slate-700"><X size={14} /></button>}
      </label>
      {!phone && <span role="group" aria-label="Show decks as" className="inline-flex overflow-hidden rounded-xl border border-slate-300 bg-white shadow-card">
        {([['list', 'List', List], ['cards', 'Previews', LayoutGrid]] as const).map(([l, name, Icon]) => (
          <button key={l} onClick={() => setLayout(l)} aria-pressed={layout === l} title={`${name} view`} aria-label={`${name} view`}
            className={`grid h-9 w-10 place-items-center ${layout === l ? 'bg-blue-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}><Icon size={16} /></button>
        ))}
      </span>}
      {canEdit && <select aria-label="Jump to folder" className="lg:hidden h-11 min-w-0 max-w-full rounded-xl border border-slate-300 bg-white px-2 text-sm font-medium text-slate-700 max-sm:flex-1 sm:max-w-xs"
        value={here ?? ''} onChange={e => { setQuery(''); go(e.target.value || null); }}>
        <option value="">{ROOT_NAME[tree]}</option>
        <option value={UNFILED}>Not filed ({data.unfiled})</option>
        {flatten(folders).map(({ folder }) => <option key={folder.id} value={folder.id}>{label(folder)}</option>)}
      </select>}
    </div>
    </>
  );
  const sidebar = canEdit && <nav aria-label="Folder tree" className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-2 lg:block">
    {[{ id: null, name: ROOT_NAME[tree], depth: 0, count: undefined },
      { id: UNFILED, name: 'Not filed', depth: 0, count: data.unfiled },
      ...flatten(folders).map(({ folder, depth }) => ({ ...folder, depth, count: data.counts[folder.id] }))
    ].map(f => <button key={f.id ?? 'root'} aria-current={here === f.id && !q ? 'page' : undefined}
      title={f.id && f.id !== UNFILED ? label(byId.get(f.id)!) : f.name}
      style={{ paddingLeft: 10 + Math.min(7, f.depth) * 14 }}
      onClick={() => { setQuery(''); go(f.id); }}
      className="flex min-h-9 w-full items-center gap-2 rounded-lg pr-2 text-left text-sm text-slate-700 hover:bg-white aria-[current=page]:bg-blue-100 aria-[current=page]:font-semibold aria-[current=page]:text-blue-900">
      <FolderIcon size={15} className="shrink-0"/><span className="flex-1 truncate">{f.name}</span>
      {!!f.count && <span className="text-xs text-slate-500">{f.count}</span>}
    </button>)}
  </nav>;
  const frame = (content: ReactNode) => <div className={canEdit ? 'mt-6 grid items-start gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]' : 'mt-6'}>
    {sidebar}<div className="min-w-0">{controls}{content}</div>
  </div>;
  if (q) {
    return frame(
      <div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <h4 className="text-lg font-semibold text-slate-900">Results for “{q}”</h4>
          <button onClick={() => setQuery('')} className="text-sm font-semibold text-blue-900 hover:underline">Back to the folders</button>
        </div>
        {folderMatches.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Matching folders">
            {folderMatches.map((f) => <button key={f.id} onClick={() => { setQuery(''); go(f.id); }} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 shadow-card hover:bg-slate-50"><FolderIcon size={15} className="text-blue-900" />{label(f)}</button>)}
          </div>
        )}
        {results === undefined && <p className="mt-4 text-slate-500" role="status">Searching…</p>}
        {results === null && <p className="mt-4 text-slate-500">Search comes from the website, so it can't be used here.</p>}
        {results && results.length === 0 && folderMatches.length === 0 && <p className="mt-4 text-slate-500">No decks match.</p>}
        {results && results.length > 0 && (phone ? mobileList(sortedResults ?? [], true) : asCards
          ? <div className="mt-4">{cardGrid(results.map((d) => toCard(d, false)))}</div>
          : <DeckList decks={sortedResults ?? []} canEdit={canEdit && !phone} sortKey={sort.key} sortDir={sort.dir} onSort={onSort} pathOf={pathText} onFile={canEdit ? (d) => startFiling(d) : undefined} />)}
      </div>
    );
  }

  return frame(
    <div>
      <nav aria-label="Folder path" className="mt-4 flex flex-wrap items-center gap-1 text-sm">
        <Crumb onClick={() => go(null)} current={!here} extra={{ ...target(null), className: lit(null) }}>{ROOT_NAME[tree]}</Crumb>
        {crumbs.map((c, i) => (
          <span key={c.id} className="flex items-center gap-1"><ChevronRight size={14} className="text-slate-400" />
            <Crumb onClick={() => go(c.id)} current={i === crumbs.length - 1} extra={{ ...target(c.id), className: lit(c.id) }}>{c.name}</Crumb></span>
        ))}
        {canEdit && here !== UNFILED && (
          <span className="ml-auto flex flex-wrap items-center gap-2">
            <button onClick={() => setAdding((a) => !a)} aria-expanded={adding} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 shadow-card hover:bg-slate-50"><FolderPlus size={15} />New folder</button>
          </span>
        )}
      </nav>
      {canEdit && adding && here !== UNFILED && (
        <form className="mt-3 flex items-center gap-2" onSubmit={async (e) => { e.preventDefault(); const name = ((new FormData(e.currentTarget).get('name') as string) ?? '').trim(); if (name && !(await act({ op: 'add', tree, name, parent: realHere }))) setAdding(false); }}>
          <input name="name" autoFocus maxLength={60} placeholder={realHere ? `A folder inside ${byId.get(realHere)?.name}` : 'A new top-level folder'} aria-label="New folder name" className="min-w-0 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm" />
          <button className="rounded-lg bg-blue-900 px-3 py-1.5 text-sm font-semibold text-white">Add</button>
        </form>
      )}
      {busy && <p role="status">Moving decks…</p>}
      {notice && <p className="mt-3 text-sm font-semibold text-emerald-700" role="status">{notice}</p>}
      {error && <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>}

      {(tiles.length > 0 || (!here && (data.unfiled > 0 || canEdit))) && (
        <div className={asCards ? 'mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4' : 'mt-5 flex flex-col gap-2'}>
          {tiles.map((f, i) => (
            <Tile key={f.id} f={f} row={!asCards} touch={phone} canEdit={canEdit} first={i === 0} last={i === tiles.length - 1} decks={subtreeDecks(f.id)} folders={folders.filter((x) => x.parent === f.id).length}
              lit={tileLit(f)} dropProps={tileTarget(f)} onOpen={() => go(f.id)} onAct={act} onMoveTo={() => { setMoving({ kind: 'folder', id: f.id, title: f.name }); setPickQuery(''); }}
              onDragStart={() => setDrag({ kind: 'folder', id: f.id })} onDragEnd={finishDrag}
              onDelete={() => { if (window.confirm(`Delete the folder "${f.name}"? Its folders move up one level and its decks go to ${f.parent ? `"${byId.get(f.parent)?.name}"` : 'no folder'}. No deck is deleted.`)) void act({ op: 'delete', id: f.id }); }} />
          ))}
          {!here && (data.unfiled > 0 || canEdit) && (
            <div {...target(UNFILED)} data-folder={UNFILED} className={`border border-dashed border-slate-300 bg-white transition-colors ${asCards ? 'rounded-2xl p-3' : 'rounded-xl px-3 py-2'} ${lit(UNFILED)}`}>
              <button onClick={() => go(UNFILED)} className="flex w-full items-center gap-2 text-left" aria-label="Open Not filed">
                <FolderIcon size={22} className="shrink-0 text-slate-400" />
                <span className="min-w-0 flex-1"><span className="block truncate text-base font-semibold text-slate-700">Not filed</span><span className="block text-xs text-slate-500">{data.unfiled} deck{data.unfiled === 1 ? '' : 's'}</span></span>
              </button>
            </div>
          )}
        </div>
      )}
      {here && tiles.length === 0 && decks?.length === 0 && <p className="mt-5 text-slate-500">{here === UNFILED ? 'Every deck is filed.' : 'Nothing in this folder yet.'}</p>}
      {!here && tiles.length === 0 && data.unfiled === 0 && <p className="mt-5 text-slate-500">{canEdit ? 'No folders yet: make one with New folder.' : 'Nothing is published yet.'}</p>}

      {canEdit && picked.size > 0 && !moving && !busy && (
        <div role="status" className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl flex-wrap items-center gap-2 rounded-2xl border border-blue-300 bg-white px-2 py-2 shadow-lift">
          <span className="flex-1 text-sm font-semibold text-slate-900">{picked.size}<span className="hidden sm:inline"> selected</span></span>
          <button className={tap} onClick={() => setBulk(true)}><Folders size={16}/>Add to…</button>
          <button onClick={() => { setMoving({ kind: 'decks', ids: [...picked], title: `${picked.size} deck${picked.size === 1 ? '' : 's'}` }); setPickQuery(''); }} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-blue-900 px-3 py-1.5 text-sm font-semibold text-white"><FolderInput size={15} />Move to…</button>
          <button onClick={() => setPicked(new Set())} className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Clear</button>
        </div>
      )}
      {canEdit && moving && (() => {
        const q2 = pickQuery.trim().toLowerCase();
        const movingFolder = moving.kind === 'folder' ? byId.get(moving.id) : undefined;
        const rows = flatten(folders).filter(({ folder }) => (moving.kind === 'decks' ? folder.id !== realHere : !!movingFolder && !inSubtree(folder.id, movingFolder.id) && folder.id !== movingFolder.parent)
          && (!q2 || label(folder).toLowerCase().includes(q2)));
        const choose = (dest: string | null) => { if (moving.kind === 'decks') void moveDecks(moving.ids, dest); else { setMoving(null); void act({ op: 'move', id: moving.id, parent: dest }); } };
        const none = moving.kind === 'decks' ? here !== UNFILED : !!movingFolder && movingFolder.parent !== null;
        return (
          <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-900/40 p-3 max-sm:items-end" role="dialog" aria-modal="true" aria-label={`Move ${moving.title} to a folder`} onClick={() => setMoving(null)}>
            <div className="flex max-h-[80dvh] min-w-0 w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-lift" onClick={(e) => e.stopPropagation()}>
              <div className="shrink-0 border-b border-slate-200 px-5 pb-4 pt-5">
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-lg font-semibold leading-snug text-slate-900">Move to a folder</h4>
                    <p className="mt-0.5 line-clamp-2 text-sm text-slate-500">{moving.title}</p>
                  </div>
                  <button onClick={() => setMoving(null)} aria-label="Close" className={iconBtn}><X size={16} /></button>
                </div>
                <label className="mt-3 flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 focus-within:border-blue-400 focus-within:bg-white">
                  <Search size={16} className="shrink-0 text-slate-400" />
                  <input autoFocus={!phone} value={pickQuery} onChange={(e) => setPickQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setMoving(null); if (e.key === 'Enter' && rows.length === 1) choose(rows[0].folder.id); }} placeholder="Search folders" aria-label="Search folders" className="w-full bg-transparent text-sm outline-none" />
                  {pickQuery && <button onClick={() => setPickQuery('')} aria-label="Clear the search" className="text-slate-400 hover:text-slate-700"><X size={14} /></button>}
                </label>
              </div>
              <ul className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
                {none && !q2 && (
                  <li><button onClick={() => choose(null)} className="mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-slate-100">
                    <FolderIcon size={18} className="shrink-0 text-slate-400" />
                    <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-slate-800">{moving.kind === 'decks' ? 'Not filed' : 'Top level'}</span><span className="block text-xs text-slate-500">{moving.kind === 'decks' ? 'Take it out of every folder' : 'Not inside another folder'}</span></span>
                  </button></li>
                )}
                {rows.map(({ folder, depth }) => {
                  const path = pathTo(folders, folder.id).slice(0, -1).map((x) => x.name).join(' › ');
                  return (
                    <li key={folder.id}><button onClick={() => choose(folder.id)} style={{ paddingLeft: `${0.75 + (q2 ? 0 : depth) * 1.25}rem` }} className="flex w-full items-center gap-3 rounded-xl py-2.5 pr-3 text-left hover:bg-blue-50">
                      <FolderIcon size={18} className="shrink-0 text-blue-900" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-800">{folder.name}</span>
                        {q2 && path && <span className="block truncate text-xs text-slate-500">{path}</span>}
                      </span>
                      <span className="shrink-0 text-xs text-slate-400">{data.counts[folder.id] ? `${data.counts[folder.id]} deck${data.counts[folder.id] === 1 ? '' : 's'}` : ''}</span>
                    </button></li>
                  );
                })}
                {rows.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No folder matches “{pickQuery.trim()}”.</li>}
              </ul>
            </div>
          </div>
        );
      })()}

      {canEdit && drag?.kind === 'deck' && (
        <aside aria-label="Deck drop destinations"
          className="fixed bottom-4 right-4 z-40 flex max-h-[65vh] w-72 max-w-[calc(100vw-2rem)] flex-col rounded-2xl border border-slate-300 bg-white p-3 shadow-lift">
          <h4 className="px-2 pb-2 text-sm font-semibold text-slate-900">Drop deck into</h4>
          {here !== UNFILED && (
            <div {...target(UNFILED)} className={`mb-2 rounded-lg border border-dashed border-slate-300 px-2 py-2 text-sm font-semibold ${lit(UNFILED)}`}>
              <span className="block">Not filed</span>
              <span className="block text-xs font-normal text-slate-600">Remove all folder placements in this view</span>
            </div>
          )}
          <ul className="min-h-0 overflow-y-auto">
            {flatten(folders).filter(({ folder }) => folder.id !== here).map(({ folder }) => (
              <li key={folder.id} {...target(folder.id)} className={`rounded-lg px-2 py-2 text-sm text-slate-800 ${lit(folder.id)}`}>
                {label(folder)}
              </li>
            ))}
          </ul>
        </aside>
      )}

      {here && decks === undefined && <p className="mt-5 text-slate-500" role="status">Loading…</p>}
      {here && decks === null && <p className="mt-5 text-slate-500">This folder's decks can't be listed here.</p>}
      {here && sorted && sorted.length > 1 && (
        <div className={phone ? "mt-3 flex flex-wrap items-center justify-between gap-2 text-sm" : "mt-5 flex flex-wrap items-center gap-3 text-sm"}>
          <label className="inline-flex items-center gap-2 font-semibold text-slate-700">
            {!phone && "Sort by"}
            <select value={`${effSort.key}:${effSort.dir}`} aria-label="Sort the decks"
              onChange={(e) => { const [key, dir] = e.target.value.split(':') as [SortKey, SortDir]; setSortChosen(true); setSort({ key, dir }); }}
              className={phone ? "h-11 w-36 rounded-xl border border-slate-200 px-2 text-sm" : "rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-800 shadow-card"}>
              {canEdit && realHere && <option value="mine:asc">My order</option>}
              <option value="made:desc">Newest first</option>
              <option value="made:asc">Oldest first</option>
              <option value="edited:desc">Last edited, newest first</option>
              <option value="name:asc">Title, A to Z</option>
              <option value="name:desc">Title, Z to A</option>
              {!(effSort.key === 'mine' || ['made', 'edited', 'name'].includes(effSort.key)) && <option value={`${effSort.key}:${effSort.dir}`}>{effSort.key === 'band' ? 'Band' : 'Slides'}</option>}
            </select>
          </label>
        {phone && realHere && <button className={tap + " px-1"} disabled={busy} onClick={() => setOrdering(true)}><List size={18}/>Arrange decks</button>}
          {canEdit && !phone && realHere && <span className="text-slate-500">{effSort.key === 'mine' ? 'Drag a deck to where you want it. Your order is kept when you sort another way.' : 'Choose My order to arrange the decks yourself; your order is saved.'}</span>}
        </div>
      )}
      {phone && here && sorted && <>

        {ordering && realHere && <MobileOrder title="Deck order" items={sorted} close={() => setOrdering(false)} save={async ids => {
          const failure = await sendFolderOp({ op: "orderDecks", folder: realHere, ids });
          if (!failure) { setSortChosen(true); setSort({ key: "mine", dir: "asc" }); setNotice("Deck order saved"); setError(null); bump(); }
          return failure;
        }} />}
        {sorted.length > 0 && mobileList(sorted)}
        <div className="h-28" />
      </>}
      {here && !phone && !asCards && sorted && sorted.length > 0 && (
        <DeckList decks={sorted} canEdit={canEdit} sortKey={effSort.key} sortDir={effSort.dir} onSort={onSort} onRemove={realHere ? (id) => void unfileDeck(id) : undefined} onFile={canEdit ? (d) => startFiling(d) : undefined} onMove={canEdit ? (d) => { setMoving({ kind: 'decks', ids: [d.id], title: d.title }); setPickQuery(''); } : undefined} selected={picked} onToggle={togglePick} ordering={effSort.key === 'mine' && !!realHere} dragId={drag?.kind === 'deck' ? drag.id : null} onReorder={(id, before) => void reorderDecks(id, before)} onToggleAll={() => setPicked((s) => sorted.every((d) => s.has(d.id)) ? new Set() : new Set(sorted.map((d) => d.id)))} folderName={here === UNFILED ? 'Not filed' : byId.get(here)?.name} {...dragProps} />
      )}
      {here && cards.length > 0 && (
        <>
          <h4 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">Decks <span className="font-normal normal-case text-slate-400">most recently made first</span></h4>
          {cardGrid(cards, here === UNFILED ? 'Not filed' : byId.get(here)?.name, true)}
        </>
      )}
    </div>
  );
}

function Crumb({ children, current, onClick, extra }: { children: ReactNode; current: boolean; onClick: () => void; extra: Record<string, unknown> & { className?: string } }) {
  const { className, ...rest } = extra;
  return <button onClick={onClick} aria-current={current ? 'page' : undefined} {...rest} className={`rounded-lg px-2 py-1 font-semibold ${current ? 'text-slate-900' : 'text-blue-900 hover:bg-slate-100'} ${className ?? ''}`}>{children}</button>;
}

/** A folder as a tile: opens on a click; with edit controls it can be dragged (before or after another, or into one), and a ⋯ menu renames, moves, reorders and deletes it. */
function Tile({ f, row, touch, canEdit, first, last, decks, folders, lit, dropProps, onOpen, onAct, onMoveTo, onDragStart, onDragEnd, onDelete }: {
  f: Folder; row?: boolean; touch?: boolean; canEdit: boolean; first: boolean; last: boolean; decks: number; folders: number; lit: string;
  dropProps: Record<string, unknown>; onOpen: () => void; onAct: (op: FolderOp) => Promise<string | null>; onMoveTo: () => void; onDragStart: () => void; onDragEnd: () => void; onDelete: () => void;
}) {
  const [renaming, setRenaming] = useState(false);
  const [menu, setMenu] = useState(false);
  const commit = (v: string) => { setRenaming(false); if (v.trim() && v.trim() !== f.name) void onAct({ op: 'rename', id: f.id, name: v }); };
  const item = 'flex min-h-11 w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent';
  const pick = (fn: () => void) => () => { setMenu(false); fn(); };
  return (
    <div {...dropProps} draggable={canEdit && !touch && !renaming} onDragStart={canEdit ? (e) => { setMenu(false); e.dataTransfer.setData('text/plain', `folder:${f.id}`); e.dataTransfer.effectAllowed = 'move'; onDragStart(); } : undefined} onDragEnd={canEdit ? onDragEnd : undefined}
      data-folder={f.id} className={`relative flex items-center gap-2 border border-slate-300 bg-white shadow-card transition-colors ${row ? 'rounded-xl px-2 py-2' : 'rounded-2xl p-3'} ${canEdit ? 'cursor-grab active:cursor-grabbing' : ''} ${lit}`}>
      {canEdit && !touch && <GripVertical size={16} className="shrink-0 text-slate-300" aria-hidden />}
      <FolderIcon size={22} className="shrink-0 text-blue-900" />
      {renaming
        ? <input autoFocus defaultValue={f.name} maxLength={60} aria-label="Folder name" onBlur={(e) => commit(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') commit((e.target as HTMLInputElement).value); if (e.key === 'Escape') setRenaming(false); }} className="min-w-0 flex-1 rounded-lg border border-blue-400 px-2 py-1 text-base font-semibold outline-none" />
        : <button onClick={onOpen} className="min-w-0 flex-1 text-left" aria-label={`Open ${f.name}`}>
            <span className="block truncate text-base font-semibold text-slate-900">{f.name}</span>
            <span className="block text-xs text-slate-500">{[`${decks} deck${decks === 1 ? '' : 's'}`, folders ? `${folders} folder${folders === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · ')}</span>
          </button>}
      {canEdit && !renaming && (
        <div className="relative shrink-0">
          <button className={touch ? tap : iconBtn} onClick={() => setMenu((m) => !m)} aria-label={`Actions for ${f.name}`} aria-expanded={menu} title="Actions"><MoreHorizontal size={18} /></button>
          {menu && (
            <>
              <button className={touch ? "fixed inset-0 z-[55] bg-slate-900/40" : "fixed inset-0 z-10 cursor-default"} aria-label="Close the menu" onClick={() => setMenu(false)} tabIndex={-1} />
              <div role="menu" className={touch ? "fixed inset-x-2 bottom-3 z-[60] max-h-[80dvh] overflow-auto rounded-2xl border bg-white p-2 shadow-lift" : "absolute right-0 top-full z-20 mt-1 w-48 overflow-hidden rounded-xl border border-slate-300 bg-white py-1 shadow-lift"}>
                <button role="menuitem" className={item} onClick={pick(() => setRenaming(true))}><Pencil size={14} />Rename</button>
                <button role="menuitem" className={item} onClick={pick(onMoveTo)}><FolderInput size={14} />Move into…</button>
                <button role="menuitem" className={item} disabled={first} onClick={pick(() => void onAct({ op: 'reorder', id: f.id, direction: 'up' }))}><ChevronLeft size={14} />Move earlier</button>
                <button role="menuitem" className={item} disabled={last} onClick={pick(() => void onAct({ op: 'reorder', id: f.id, direction: 'down' }))}><ChevronRight size={14} />Move later</button>
                <div className="my-1 border-t border-slate-200" />
                <button role="menuitem" className={`${item} text-red-600 hover:bg-red-50`} onClick={pick(onDelete)}><Trash2 size={14} />Delete folder</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
