import { useEffect, useRef, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import { flatten, pathTo, setDeckFolders, updateLibrary, useTree, type Tree } from '../decks/folders';

const trees = ['class', 'topic'] as const;
const names = { class: 'Classes', topic: 'Topics' };
const same = (a: string[], b: string[]) => a.length === b.length && a.every(id => b.includes(id));

export function DeckFiling({ deck, initial, close, bulk }: {
  bulk?: string[]; deck: { id: string; title: string }; initial: Tree; close: (changed: boolean) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [reload, setReload] = useState(0);
  const data = { class: useTree('class', reload), topic: useTree('topic', reload) };
  const [active, setActive] = useState(initial);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState<Partial<Record<Tree, string[]>>>({});
  const [accepted, setAccepted] = useState<Partial<Record<Tree, string[]>>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const base = (tree: Tree) => bulk ? [] : accepted[tree] ?? data[tree]?.byDeck[deck.id] ?? [];
  const selection = (tree: Tree) => draft[tree] ?? base(tree);
  const pending = trees.filter(tree => !same(selection(tree), base(tree)));
  const cancel = () => {
    if (!busy && (!pending.length || window.confirm('Discard unsaved folder changes?'))) close(!!Object.keys(accepted).length);
  };
  const save = async () => {
    setBusy(true);
    setError('');
    if (bulk) {
      const failure = await updateLibrary(bulk, "folders", trees.flatMap(selection));
      if (failure) { setError(failure); setBusy(false); } else close(true);
      return;
    }
    for (const tree of pending) {
      const ids = selection(tree);
      const failure = await setDeckFolders(deck.id, tree, ids);
      if (failure) {
        setError(`${pending.indexOf(tree) ? "Classes saved. " : ""}${names[tree]} could not be saved. ${failure}`);
        setActive(tree); setQuery(''); setBusy(false);
        return;
      }
      setAccepted(prev => ({ ...prev, [tree]: ids }));
    }
    close(true);
  };
  const folders = data[active]?.folders ?? [];
  const rows = flatten(folders).map(({ folder }) => ({
    ...folder, path: pathTo(folders, folder.id).map(f => f.name).join(' › ')
  })).filter(row => row.path.toLowerCase().includes(query.trim().toLowerCase()));
  const selected = selection(active);
  return <dialog ref={ref} aria-label="File deck" onCancel={e => { e.preventDefault(); cancel(); }}
    className="m-auto w-[min(100%,38rem)] max-w-full rounded-2xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/40 max-sm:mb-0 max-sm:rounded-b-none">
    <div className="flex h-[min(84dvh,640px)] flex-col">
      <header className="flex items-center justify-between gap-2 px-5 pt-4">
        <div className="min-w-0"><h2 className="font-semibold">{bulk ? "Add to folders" : "File deck"}</h2><p className="truncate text-sm text-slate-500">{bulk ? `${bulk.length} selected · Existing folders kept` : deck.title}</p></div>
        {!bulk && <a href={"/worksheets?library&deck="+encodeURIComponent(deck.id)} target="_blank" rel="noopener"
          className="flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-blue-900">
          <FileText size={16}/>Worksheets</a>}
        <button aria-label="Close filing" className="grid h-11 w-11 shrink-0 place-items-center" disabled={busy} onClick={cancel}><X size={18}/></button>
      </header>
      {trees.some(key => data[key] === null) ? <div className="p-5" role="alert">Couldn’t load folders. <button className="font-semibold text-blue-900" onClick={() => setReload(n => n+1)}>Retry</button></div>
        : !data.class || !data.topic ? <p role="status" className="p-5">Loading folders…</p> : <>
        <div className="mx-4 mt-4 flex rounded-xl bg-slate-100 p-1">
          {trees.map(key => <button key={key} aria-pressed={key === active} disabled={busy} onClick={() => { setActive(key); setQuery(''); }}
            className="min-h-11 flex-1 rounded-lg text-sm font-semibold text-slate-600 aria-pressed:bg-white aria-pressed:text-blue-900 aria-pressed:shadow-sm">
            {names[key]} · {selection(key).length}
          </button>)}
        </div>
        <label className="mx-4 my-3 flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 px-3 text-slate-500 focus-within:border-blue-600">
          <Search size={16}/><input type="search" aria-label="Find folders" placeholder="Find folders" className="h-11 min-w-0 flex-1 text-base outline-none" value={query} onChange={e => setQuery(e.target.value)}/>
        </label>
        <div key={active} className="min-h-0 flex-1 overflow-auto overscroll-contain px-4">
          {!rows.length && <p className="p-3 text-sm text-slate-500">{query ? 'No matching folders' : 'No folders in this view yet'}</p>}
          {rows.map(row => <label key={row.id} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-slate-50 has-[:checked]:bg-blue-50">
            <input type="checkbox" className="h-5 w-5 shrink-0 accent-blue-900" disabled={busy} checked={selected.includes(row.id)}
              onChange={e => setDraft({ ...draft, [active]: e.target.checked ? [...selected, row.id] : selected.filter(id => id !== row.id) })}/>
            <span className="break-words">{row.path}</span>
          </label>)}
        </div>
        {error && <p role="alert" className="px-5 py-2 text-sm text-red-700">{error}</p>}
        <footer className="flex shrink-0 items-center justify-end gap-4 border-t px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm font-semibold">
          <button disabled={busy} onClick={cancel} className="min-h-11 text-slate-600">Cancel</button>
          <button disabled={!pending.length || busy} onClick={save} className="min-h-11 rounded-xl bg-blue-900 px-4 text-white disabled:opacity-40">{busy ? 'Saving…' : bulk ? 'Add to folders' : 'Save folders'}</button>
        </footer>
      </>}
    </div>
  </dialog>;
}
