import { useMemo, useState, type DragEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CopyPlus, Folder as FolderIcon, FolderInput, FolderPlus, LayoutGrid, List, Pencil, Search, Trash2, X } from 'lucide-react';
import { FIRST_DIR, UNFILED, flatten, pathTo, sendFolderOp, setDeckFolders, sortDecks, useFolderDecks, useReload, useSearch, useTree, type Folder, type FolderDeck, type FolderOp, type SortDir, type SortKey, type Tree } from '../decks/folders';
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
 *  `canEdit` (signed in, not on a phone, which only previews) folders can be made, renamed, moved, reordered and deleted, and a card or a folder can be dragged onto
 *  a folder or a breadcrumb. `publicMode` is what anyone sees: the topic tree's published decks only, read-only. */
export default function FolderView({ tree, canEdit: editable, publicMode = false }: { tree: Tree; canEdit: boolean; publicMode?: boolean }) {
  const canEdit = editable && !publicMode;
  const [params, setParams] = useSearchParams();
  const [reload, bump] = useReload();
  const data = useTree(tree, reload, publicMode);
  const [drag, setDrag] = useState<Drag>(null);
  const [over, setOver] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [placing, setPlacing] = useState<{ id: string; title: string } | null>(null);       // a deck being put in a second folder: browse, then Place here
  const [notice, setNotice] = useState<string | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());       // decks ticked in the list, to move together
  const [moving, setMoving] = useState<{ ids: string[]; title: string } | null>(null);       // the folder picker is open for these decks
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
  const asCards = layout === 'cards';
  const decks = useFolderDecks(here, tree, reload, publicMode, asCards);       // the list needs no pictures, so none are read for it
  const sorted = useMemo(() => (decks ? sortDecks(decks, sort.key, sort.dir) : decks), [decks, sort]);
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
  const finishDrag = () => { setDrag(null); setOver(null); };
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
    setMoving(null); setPickQuery(''); setError(null);
    for (const id of ids) {
      const others = (data.byDeck[id] ?? []).filter((f) => f !== realHere);
      const failure = await setDeckFolders(id, tree, destination === null ? [] : [...new Set([...others, destination])]);
      if (failure) { setError(failure); break; }
    }
    setPicked(new Set());
    setNotice(`${ids.length} deck${ids.length === 1 ? '' : 's'} moved to ${destination === null ? 'Not filed' : byId.get(destination)?.name ?? 'the folder'}.`);
    bump();
  };
  const togglePick = (id: string) => setPicked((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const unfileDeck = (deckId: string) => saveFiling(deckId, (data.byDeck[deckId] ?? []).filter((f) => f !== realHere));
  /** Start putting a deck in a second folder: the search is cleared so the folders can be browsed, and a bar says what to do. */
  const startPlacing = (d: { id: string; title: string }) => { setPlacing({ id: d.id, title: d.title }); setNotice(null); setQuery(''); setError(null); };
  const placeHere = async () => {
    if (!placing || !realHere) return;
    const name = byId.get(realHere)?.name ?? 'this folder';
    const e = await setDeckFolders(placing.id, tree, [...new Set([...(data.byDeck[placing.id] ?? []), realHere])]);
    setError(e);
    if (!e) { setNotice(`“${placing.title}” is now in ${name} as well.`); setPlacing(null); }
    bump();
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

  const onSort = (key: SortKey) => setSort((x) => (x.key === key ? { key, dir: x.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: FIRST_DIR[key] }));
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
    badge: d.published ? undefined : 'Not published', notes: [`made ${dateOf(d.madeAt)}`, `edited ${dateOf(d.editedAt)}`, d.published ? 'published' : 'not published'],
    action: canEdit ? (
      <>
        <Link to={`/decks/${d.id}?edit=1`} draggable={false} aria-label={`Edit ${d.title}`} title="Edit this deck" className={iconBtn}><Pencil size={16} /></Link>
        <button onClick={() => { setMoving({ ids: [d.id], title: d.title }); setPickQuery(''); }} aria-label={`Move ${d.title} to a folder`} title="Move to a folder" className={iconBtn}><FolderInput size={16} /></button>
        <button onClick={() => startPlacing(d)} aria-label={`Repeat ${d.title} in another folder`} title="Repeat in another folder" className={iconBtn}><CopyPlus size={16} /></button>
        {inFolder && realHere && <button onClick={() => void unfileDeck(d.id)} aria-label={`Take ${d.title} out of ${byId.get(realHere)?.name}`} title="Take out of this folder" className={`${iconBtn} hover:bg-red-50 hover:text-red-600`}><X size={16} /></button>}
      </>
    ) : undefined,
  });
  const cards = (asCards ? sorted ?? [] : []).map((d) => toCard(d, true));
  const dragProps = { onDragStart: (id: string) => setDrag({ kind: 'deck', id }), onDragEnd: finishDrag };
  const cardGrid = (list: GalleryDeck[], where?: string) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map((d) => <DeckCard key={d.id} d={d} admin={canEdit} where={where} {...(where ? dragProps : {})} />)}</div>
  );
  const folderMatches = q ? folders.filter((f) => f.name.toLowerCase().includes(q.toLowerCase())).slice(0, 12) : [];

  const controls = (
    <div className="flex flex-wrap items-center gap-2">
      <label className="flex min-w-[12rem] flex-1 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 sm:max-w-md">
        <Search size={16} className="shrink-0 text-slate-400" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }} maxLength={80} placeholder="Search every deck" aria-label="Search decks" className="w-full bg-transparent text-sm outline-none" />
        {query && <button onClick={() => setQuery('')} aria-label="Clear the search" className="text-slate-400 hover:text-slate-700"><X size={14} /></button>}
      </label>
      <span role="group" aria-label="Show decks as" className="inline-flex overflow-hidden rounded-xl border border-slate-300 bg-white shadow-card">
        {([['list', 'List', List], ['cards', 'Previews', LayoutGrid]] as const).map(([l, name, Icon]) => (
          <button key={l} onClick={() => setLayout(l)} aria-pressed={layout === l} title={`${name} view`} aria-label={`${name} view`}
            className={`grid h-9 w-10 place-items-center ${layout === l ? 'bg-blue-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}><Icon size={16} /></button>
        ))}
      </span>
    </div>
  );
  if (q) {
    return (
      <div className="mt-6">
        {controls}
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
        {results && results.length > 0 && (asCards
          ? <div className="mt-4">{cardGrid(results.map((d) => toCard(d, false)))}</div>
          : <DeckList decks={sortedResults ?? []} canEdit={canEdit} sortKey={sort.key} sortDir={sort.dir} onSort={onSort} pathOf={pathText} onRepeat={canEdit ? (d) => startPlacing(d) : undefined} onMove={canEdit ? (d) => { setMoving({ ids: [d.id], title: d.title }); setPickQuery(''); } : undefined} />)}
      </div>
    );
  }

  return (
    <div className="mt-6">
      {controls}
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
          <input name="name" autoFocus maxLength={60} placeholder={realHere ? `A folder inside ${byId.get(realHere)?.name}` : 'A new top-level folder'} aria-label="New folder name" className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm" />
          <button className="rounded-lg bg-blue-900 px-3 py-1.5 text-sm font-semibold text-white">Add</button>
        </form>
      )}
      {canEdit && placing && (
        <div role="status" className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-blue-300 bg-blue-50 px-4 py-3 text-sm text-blue-950">
          <CopyPlus size={18} className="shrink-0 text-blue-900" />
          <span className="min-w-0 flex-1">
            Repeating <strong>“{placing.title}”</strong>. Open the folder where it should also appear, then press Place here.
            {!realHere && <span className="text-blue-800"> {here === UNFILED ? 'Not filed is not a folder: open a folder.' : 'Open a folder first.'}</span>}
          </span>
          <button onClick={() => void placeHere()} disabled={!realHere || (data.byDeck[placing.id] ?? []).includes(realHere ?? '')} className="rounded-xl bg-blue-900 px-3 py-1.5 font-semibold text-white disabled:opacity-40">
            {realHere && (data.byDeck[placing.id] ?? []).includes(realHere) ? 'Already here' : realHere ? `Place here (${byId.get(realHere)?.name})` : 'Place here'}
          </button>
          <button onClick={() => setPlacing(null)} className="rounded-xl border border-blue-300 bg-white px-3 py-1.5 font-semibold text-blue-950 hover:bg-blue-100">Cancel</button>
        </div>
      )}
      {notice && !placing && <p className="mt-3 text-sm font-semibold text-emerald-700" role="status">{notice}</p>}
      {error && <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>}

      {(tiles.length > 0 || (!here && (data.unfiled > 0 || canEdit))) && (
        <div className={asCards ? 'mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4' : 'mt-5 flex flex-col gap-2'}>
          {tiles.map((f, i) => (
            <Tile key={f.id} f={f} row={!asCards} canEdit={canEdit} first={i === 0} last={i === tiles.length - 1} decks={subtreeDecks(f.id)} folders={folders.filter((x) => x.parent === f.id).length}
              moveTargets={folders.filter((x) => !inSubtree(x.id, f.id) && x.id !== f.parent)}
              label={label} lit={lit(f.id)} dropProps={target(f.id)} onOpen={() => go(f.id)} onAct={act}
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

      {canEdit && picked.size > 0 && !moving && (
        <div role="status" className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl flex-wrap items-center gap-3 rounded-2xl border border-blue-300 bg-white px-4 py-3 shadow-lift">
          <span className="flex-1 text-sm font-semibold text-slate-900">{picked.size} deck{picked.size === 1 ? '' : 's'} selected</span>
          <button onClick={() => { setMoving({ ids: [...picked], title: `${picked.size} deck${picked.size === 1 ? '' : 's'}` }); setPickQuery(''); }} className="inline-flex items-center gap-1.5 rounded-xl bg-blue-900 px-3 py-1.5 text-sm font-semibold text-white"><FolderInput size={15} />Move to…</button>
          <button onClick={() => setPicked(new Set())} className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Clear</button>
        </div>
      )}
      {canEdit && moving && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" role="dialog" aria-modal="true" aria-label={`Move ${moving.title} to a folder`} onClick={() => setMoving(null)}>
          <div className="flex max-h-[80vh] w-full max-w-md flex-col rounded-2xl border border-slate-300 bg-white p-4 shadow-lift" onClick={(e) => e.stopPropagation()}>
            <h4 className="truncate text-base font-semibold text-slate-900">Move “{moving.title}” to…</h4>
            <input autoFocus value={pickQuery} onChange={(e) => setPickQuery(e.target.value)} placeholder="Search folders" aria-label="Search folders" className="mt-3 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-400" />
            <ul className="mt-3 min-h-0 flex-1 overflow-y-auto">
              {here !== UNFILED && <li><button onClick={() => void moveDecks(moving.ids, null)} className="w-full rounded-lg border border-dashed border-slate-300 px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50">Not filed <span className="font-normal text-slate-500">(take out of every folder)</span></button></li>}
              {flatten(folders).filter(({ folder }) => folder.id !== realHere && (!pickQuery.trim() || label(folder).toLowerCase().includes(pickQuery.trim().toLowerCase()))).map(({ folder, depth }) => (
                <li key={folder.id}><button onClick={() => void moveDecks(moving.ids, folder.id)} style={{ paddingLeft: `${0.75 + (pickQuery.trim() ? 0 : depth) * 1}rem` }} className="flex w-full items-center gap-2 rounded-lg py-2 pr-3 text-left text-sm text-slate-800 hover:bg-blue-50"><FolderIcon size={15} className="shrink-0 text-blue-900" /><span className="truncate">{pickQuery.trim() ? label(folder) : folder.name}</span></button></li>
              ))}
            </ul>
            <button onClick={() => setMoving(null)} className="mt-3 self-end rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
          </div>
        </div>
      )}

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
      {here && !asCards && sorted && sorted.length > 0 && (
        <DeckList decks={sorted} canEdit={canEdit} sortKey={sort.key} sortDir={sort.dir} onSort={onSort} onRemove={realHere ? (id) => void unfileDeck(id) : undefined} onRepeat={canEdit ? (d) => startPlacing(d) : undefined} onMove={canEdit ? (d) => { setMoving({ ids: [d.id], title: d.title }); setPickQuery(''); } : undefined} selected={picked} onToggle={togglePick} onToggleAll={() => setPicked((s) => sorted.every((d) => s.has(d.id)) ? new Set() : new Set(sorted.map((d) => d.id)))} folderName={here === UNFILED ? 'Not filed' : byId.get(here)?.name} {...dragProps} />
      )}
      {here && cards.length > 0 && (
        <>
          <h4 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">Decks <span className="font-normal normal-case text-slate-400">most recently made first</span></h4>
          {cardGrid(cards, here === UNFILED ? 'Not filed' : byId.get(here)?.name)}
        </>
      )}
    </div>
  );
}

function Crumb({ children, current, onClick, extra }: { children: ReactNode; current: boolean; onClick: () => void; extra: Record<string, unknown> & { className?: string } }) {
  const { className, ...rest } = extra;
  return <button onClick={onClick} aria-current={current ? 'page' : undefined} {...rest} className={`rounded-lg px-2 py-1 font-semibold ${current ? 'text-slate-900' : 'text-blue-900 hover:bg-slate-100'} ${className ?? ''}`}>{children}</button>;
}

/** A folder as a tile: opens on a click; with edit controls it renames, moves, reorders, deletes, and takes a dragged card or folder. */
function Tile({ f, row, canEdit, first, last, decks, folders, moveTargets, label, lit, dropProps, onOpen, onAct, onDragStart, onDragEnd, onDelete }: {
  f: Folder; row?: boolean; canEdit: boolean; first: boolean; last: boolean; decks: number; folders: number; moveTargets: Folder[]; label: (f: Folder) => string; lit: string;
  dropProps: Record<string, unknown>; onOpen: () => void; onAct: (op: FolderOp) => Promise<string | null>; onDragStart: () => void; onDragEnd: () => void; onDelete: () => void;
}) {
  const [renaming, setRenaming] = useState(false);
  const commit = (v: string) => { setRenaming(false); if (v.trim() && v.trim() !== f.name) void onAct({ op: 'rename', id: f.id, name: v }); };
  return (
    <div {...dropProps} draggable={canEdit} onDragStart={canEdit ? (e) => { e.dataTransfer.setData('text/plain', `folder:${f.id}`); e.dataTransfer.effectAllowed = 'move'; onDragStart(); } : undefined} onDragEnd={canEdit ? onDragEnd : undefined}
      data-folder={f.id} className={`border border-slate-300 bg-white shadow-card transition-colors ${row ? 'flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl px-3 py-2' : 'rounded-2xl p-3'} ${lit}`}>
      <div className={`flex items-center gap-2 ${row ? 'min-w-[12rem] flex-1' : ''}`}>
        <FolderIcon size={22} className="shrink-0 text-blue-900" />
        {renaming
          ? <input autoFocus defaultValue={f.name} maxLength={60} aria-label="Folder name" onBlur={(e) => commit(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') commit((e.target as HTMLInputElement).value); if (e.key === 'Escape') setRenaming(false); }} className="min-w-0 flex-1 rounded-lg border border-blue-400 px-2 py-1 text-base font-semibold outline-none" />
          : <button onClick={onOpen} className="min-w-0 flex-1 text-left" aria-label={`Open ${f.name}`}>
              <span className="block truncate text-base font-semibold text-slate-900">{f.name}</span>
              <span className="block text-xs text-slate-500">{[`${decks} deck${decks === 1 ? '' : 's'}`, folders ? `${folders} folder${folders === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · ')}</span>
            </button>}
      </div>
      {canEdit && (
        <div className={`flex flex-wrap items-center gap-0.5 ${row ? '' : 'mt-2 border-t border-slate-200 pt-2'}`}>
          <button className={iconBtn} disabled={first} onClick={() => void onAct({ op: 'reorder', id: f.id, direction: 'up' })} aria-label={`Move ${f.name} earlier`} title="Move earlier"><ChevronLeft size={15} /></button>
          <button className={iconBtn} disabled={last} onClick={() => void onAct({ op: 'reorder', id: f.id, direction: 'down' })} aria-label={`Move ${f.name} later`} title="Move later"><ChevronRight size={15} /></button>
          <button className={iconBtn} onClick={() => setRenaming(true)} aria-label={`Rename ${f.name}`} title="Rename"><Pencil size={14} /></button>
          <select value="" aria-label={`Move ${f.name} into another folder`} title="Move into…" onChange={(e) => { const v = e.target.value; if (v) void onAct({ op: 'move', id: f.id, parent: v === '__top' ? null : v }); }}
            className="min-w-0 max-w-[7.5rem] flex-1 rounded-lg border border-slate-300 bg-white px-1 py-1 text-xs text-slate-600">
            <option value="">Move into…</option>
            {f.parent !== null && <option value="__top">Top level</option>}
            {moveTargets.map((t) => <option key={t.id} value={t.id}>{label(t)}</option>)}
          </select>
          <button className={`${iconBtn} hover:bg-red-50 hover:text-red-600`} onClick={onDelete} aria-label={`Delete ${f.name}`} title="Delete the folder"><Trash2 size={14} /></button>
        </div>
      )}
    </div>
  );
}
