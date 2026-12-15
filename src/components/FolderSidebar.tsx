import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Folder as FolderIcon, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { flatten, pathTo, UNFILED, type Folder } from "../decks/folders";

const key = "mt-decks-folders-closed";
export function initiallyCollapsed() {
  try { return localStorage.getItem(key) === "1"; } catch { return false; }
}

export function FolderSidebar({ folders, counts, root, here, unfiled, collapsed, toggle, open }: {
  folders: Folder[]; counts: Record<string, number>; root: string; here: string | null; unfiled: number;
  collapsed: boolean; toggle: (value: boolean) => void; open: (id: string | null) => void;
}) {
  const [expanded, setExpanded] = useState(() => new Set(pathTo(folders, here ?? "").map(f => f.id)));
  const capacity = () => Math.max(2, Math.floor((window.innerHeight - 300) / 36));
  const [size, setSize] = useState(capacity);
  const [page, setPage] = useState<number | null>(null);
  useEffect(() => {
    const resize = () => { setSize(capacity()); setPage(null); };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => {
    setExpanded(current => new Set([...current, ...pathTo(folders, here ?? "").map(f => f.id)]));
    setPage(null);
  }, [here, folders]);
  const parents = new Set(folders.map(f => f.parent));
  const visible = flatten(folders).filter(({ folder }) => pathTo(folders, folder.id).slice(0,-1).every(f => expanded.has(f.id)));
  const pages = Math.ceil(visible.length / size);
  const current = Math.max(0, Math.min(pages - 1, page ?? Math.floor(visible.findIndex(r => r.folder.id === here) / size)));
  const icon = "grid h-9 w-8 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-200 disabled:opacity-30";
  const row = "flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 text-left text-sm text-slate-700 hover:bg-white aria-[current=page]:bg-blue-100 aria-[current=page]:font-semibold aria-[current=page]:text-blue-900";
  const title = collapsed ? "Show folders" : "Collapse folders";
  return <nav aria-label="Folder tree" className="sticky top-24 hidden rounded-xl border border-slate-200 bg-slate-50 p-1.5 lg:block">
    <div className="flex items-center">
      {!collapsed && <button className={row + " h-9 font-semibold"} aria-current={here === null ? "page" : undefined} onClick={() => open(null)}>{root}</button>}
      <button className={icon} aria-expanded={!collapsed} title={title} aria-label={title} onClick={() => {
        toggle(!collapsed);
        try { localStorage.setItem(key, collapsed ? "0" : "1"); } catch { /* preference stays in memory */ }
      }}>{collapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}</button>
    </div>
    {!collapsed && <>
      <button className={row + " mb-1 h-9 w-full"} aria-current={here === UNFILED ? "page" : undefined} onClick={() => open(UNFILED)}>Not filed <span className="ml-auto text-xs">{unfiled}</span></button>
      <div className="border-t border-slate-200 pt-1">
        {visible.slice(current*size, (current+1)*size).map(({folder: f, depth}) => {
          const active = expanded.has(f.id);
          return <div key={f.id} className="flex h-9" style={{paddingLeft: Math.min(depth, 5)*12}}>
            {parents.has(f.id) ? <button className={icon} aria-label={`${active ? "Collapse" : "Expand"} ${f.name}`} aria-expanded={active} onClick={() => {
              const next = new Set(expanded);
              if (active) next.delete(f.id); else next.add(f.id);
              setExpanded(next); setPage(current);
            }}>{active ? <ChevronDown size={16}/> : <ChevronRight size={16}/>}</button> : <span className={icon}><FolderIcon size={14}/></span>}
            <button className={row} title={pathTo(folders,f.id).map(node => node.name).join(" › ")} aria-current={here === f.id ? "page" : undefined} onClick={() => open(f.id)}>
              <span className="flex-1 truncate">{f.name}</span>{!!counts[f.id] && <span className="text-xs text-slate-500">{counts[f.id]}</span>}
            </button>
          </div>;
        })}
      </div>
      {pages > 1 && <div className="flex items-center justify-between border-t text-xs text-slate-600">
        <button className={icon} aria-label="Previous folders" disabled={!current} onClick={() => setPage(current-1)}><ChevronLeft size={16}/></button>
        {current+1} / {pages}
        <button className={icon} aria-label="Next folders" disabled={current+1 >= pages} onClick={() => setPage(current+1)}><ChevronRight size={16}/></button>
      </div>}
    </>}
  </nav>;
}
