import { FurtherMathsProgress, layerLabels, topicLayers } from "./FurtherMathsProgress";
import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, createContext, useContext, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, BookOpen, ArrowRight, Check, ChevronDown, ChevronRight, Home, LayoutGrid, ListChecks, Map as MapIcon, Maximize2, Presentation, Search, Sparkles, Minimize2, MoreHorizontal, Pin, Plus, Wrench, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { structureSections, cardDotRows, chapterDeliverableIds, hubTitles, knowledgeParts, playbookParents, studioRows, chapterMatrix, matrixHubs, regularHubs, furtherHubs, READ_COLUMNS, isPlaybookNode, playbookNodeId, routesById, contextualTools, treeForRoot, type VisiblePlanTree } from "./catalogue";
import { branchClassifications, deletePlanTask, descendants, makeNode, type BranchClassification, type PlanNode, type ProjectPlan, type TaskList } from "../../api/_projectPlan";
import { chapterTopics, readerTopics } from "../../api/_knowledgeTopics";
import { TextbookChapters } from "./TextbookChapters";
import { useProjectPlan } from "./useProjectPlan";
import { FEATURES, TOOLS } from "../admin/facts";
import { ToolsSection } from "../admin/ToolsSection";
import { DecksSection } from "../admin/DecksSection";
import { Dot } from "../admin/ui";
import { PlanReference, isPlanReference } from "./PlanReference";
import { Blocks, inline, type Section } from "../admin/DevelopmentsPage";
import docs from "../generated/adminDocs.json";
import { PAGE_BG } from "../shared/colors";

const KnowledgeReader = lazy(() => import("../knowledge/KnowledgeReader"));
const control = "rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 disabled:opacity-40";
const input = "min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";
const iconButton = "inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30";
const treeTabs = ["site", "developments"] as const;
const treeLabels = { site: "Structure", developments: "Playbooks" };
const featureViews = [
  { id: "feature-tracker", label: "Tracker" },
  { id: "feature-guide", label: "Guide" },
  { id: "build-guide", label: "Build guide" },
  { id: "techniques-guide", label: "Techniques" },
] as const;
const viewControl = "min-h-11 shrink-0 whitespace-nowrap border-b-2 border-transparent px-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 aria-pressed:border-teal-700 aria-pressed:font-semibold aria-pressed:text-teal-900";
const menuAction = "flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left text-sm font-medium hover:bg-slate-100";

type Save = (plan: ProjectPlan) => Promise<boolean>;

/** the views of the full-screen plan: the three lists that open a card beside them, and the two wide ones */
type FsView = "site" | "developments" | "tasks" | "features" | "decks" | "workbench";
const fsNav: { view: FsView | "knowledge"; label: string; Icon: typeof MapIcon }[] = [
  { view: "site", label: "Structure", Icon: MapIcon },
  { view: "tasks", label: "To-Do's", Icon: LayoutGrid },
  { view: "developments", label: "Playbooks", Icon: ListChecks },
  { view: "knowledge", label: "Knowledge Base", Icon: BookOpen },
  { view: "features", label: "Features", Icon: Sparkles },
  { view: "decks", label: "Decks", Icon: Presentation },
  { view: "workbench", label: "Workbench", Icon: Wrench },
];
const WorkbenchBody = lazy(() => import("../tools/TeacherTools/Workbench").then(m => ({ default: m.WorkbenchBody })));

function indexPlan(nodes: PlanNode[]) {
  const deckItems = descendants(nodes, "project:decks");
  const children = new Map<string | null, PlanNode[]>();
  const byId = new Map<string, PlanNode>();
  for (const node of nodes) {
    byId.set(node.id, node);
    if (deckItems.has(node.id)) continue;
    const siblings = children.get(node.parent) ?? [];
    siblings.push(node);
    children.set(node.parent, siblings);
  }

  const progress = new Map<string, { total: number; done: number }>();
  function count(node: PlanNode) {
    // chapter rollouts are pathway work, listed on the Pathways tab; they never count as tasks in the tree
    const counts = node.kind === "task" && !chapterDeliverableIds.has(node.id);
    let total = Number(counts);
    let done = Number(counts && node.done);
    for (const child of children.get(node.id) ?? []) {
      const result = count(child);
      total += result.total;
      done += result.done;
    }
    const result = { total, done };
    progress.set(node.id, result);
    return result;
  }
  for (const root of children.get(null) ?? []) count(root);
  return { children, byId, progress, deckItems };
}

type PlanIndex = ReturnType<typeof indexPlan>;

function branchChildren(index: PlanIndex, id: string): PlanNode[] {
  return (index.children.get(id) ?? []).flatMap(child =>
    child.kind === "branch" ? [child] : branchChildren(index, child.id),
  );
}

function cardTasks(index: PlanIndex, id: string): PlanNode[] {
  return (index.children.get(id) ?? []).filter(child => child.kind === "task" && !chapterDeliverableIds.has(child.id));
}

const listOf = (node: PlanNode): TaskList => node.list ?? "progression";
const listLabels: Record<TaskList, { title: string; add: string; empty: string }> = {
  fix: { title: "Fixes", add: "Add fix", empty: "Nothing wrong here that we know of." },
  progression: { title: "Progressions", add: "Add progression", empty: "Nothing planned for here yet." },
};

function overviewLines(overview: string) {
  return overview.split(/\r?\n/).map(line => line.trim().replace(/^[-*•]\s+/, "")).filter(Boolean);
}

function Overview({ text }: { text: string }) {
  const lines = overviewLines(text);
  if (!lines.length) return null;
  return <ul className="list-disc space-y-1 break-words pl-4 text-sm text-slate-700">
    {lines.map((line, index) => <li key={index}>{line}</li>)}
  </ul>;
}

/** A slim bar and "done/total": fixed widths, so a column of them lines up whatever the numbers. */
function ProgressBar({ done, total, label = "Checklist progress" }: { done: number; total: number; label?: string }) {
  if (!total) return null;
  return <span role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}
    aria-valuetext={`${done} of ${total} complete`} className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs tabular-nums text-slate-600">
    <span aria-hidden="true" className="block h-1.5 w-14 overflow-hidden rounded-full bg-slate-200">
      <span className={`block h-full rounded-full ${done === total ? "bg-emerald-600" : "bg-teal-700"}`} style={{ width: `${done / total * 100}%` }} />
    </span>
    <span aria-hidden="true" className="w-8 text-right">{done}/{total}</span>
  </span>;
}

const classificationLabels: Record<BranchClassification, string> = {
  subtool: "Subtool",
  "planned-feature": "Feature · Planned",
  "live-feature": "Feature · Live",
};

function ClassificationOptions() {
  return <>
    <option value="branch">Branch</option>
    {branchClassifications.map(classification => (
      <option key={classification} value={classification}>{classificationLabels[classification]}</option>
    ))}
  </>;
}

function ItemName({ node }: { node: PlanNode }) {
  return <span className="min-w-0 break-words">
    {node.title}
    {node.classification && <span className="block text-xs font-normal text-slate-600">
      {classificationLabels[node.classification]}
    </span>}
  </span>;
}

function AddItem({ parent, plan, save, branch = false, tree, close, subtask = false, list, label, inline = false }: {
  parent: string | null; plan: ProjectPlan; save: Save; branch?: boolean; tree?: VisiblePlanTree; close?: () => void; subtask?: boolean; list?: TaskList; label?: string;
  /** just the form, opened by a button elsewhere (a card part's + button): no type choice, a task in `list` */
  inline?: boolean;
}) {
  const [title, setTitle] = useState("");
  const [open, setOpen] = useState(!!close);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    const type = new FormData(event.currentTarget).get("type");
    const classification = branchClassifications.find(candidate => candidate === type);
    const node = makeNode(crypto.randomUUID(), parent, title.trim(), branch || classification || type === "branch" ? "branch" : "task");
    if (classification) node.classification = classification;
    if (node.kind === "task" && !subtask && list) node.list = list;
    if (parent === null && tree) node.tree = tree;
    if (await save({ ...plan, nodes: [...plan.nodes, node] })) {
      setTitle("");
      close?.();
    }
  }
  return <div>
    {!close && <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-teal-800 hover:underline"
      aria-expanded={open} onClick={() => setOpen(value => !value)}>
      <Plus size={16} aria-hidden /> {label ?? (branch ? tree === "developments" ? "Add playbook card" : "Add area" : "Add task")}
    </button>}
    {open && <form onSubmit={submit} className="flex flex-wrap items-center gap-2 pb-2">
      <input className={`${input} flex-1 basis-36`} aria-label={branch ? "New project branch" : subtask ? "New subtask" : "New checklist item"} placeholder={branch ? "New project branch" : subtask ? "New subtask" : "New checklist item"} maxLength={120} value={title} onChange={event => setTitle(event.target.value)} required autoFocus />
      {close && !subtask && !inline && <select className={input} aria-label="Item type" name="type" defaultValue="branch">
        <ClassificationOptions />
      </select>}
      <button className={control} disabled={!title.trim()}>Add</button>
      {close && <button type="button" className={control} onClick={close}>Cancel</button>}
    </form>}
  </div>;
}

/** One row of the tree. Every row has the same chevron slot (empty when there is nothing inside), the same height and one fixed indent per level, so titles always line up. */
function MapNode({ node, index, select, expandedIds, toggle, area = false, showSummary = false }: {
  node: PlanNode; index: PlanIndex; select: (id: string) => void;
  expandedIds: ReadonlySet<string>; toggle: (id: string) => void; area?: boolean; showSummary?: boolean;
}) {
  const expanded = expandedIds.has(node.id);
  const children = branchChildren(index, node.id);
  const summary = showSummary ? overviewLines(node.overview)[0] : undefined;
  return <li className={`min-w-0 ${area ? "overflow-hidden rounded-xl border border-slate-300 bg-white shadow-card" : ""}`}>
    <div className={`relative flex min-h-11 min-w-0 items-center gap-1 pr-3 ${area ? "hover:bg-slate-50" : "hover:bg-slate-50/70"}`} style={{ paddingLeft: 4 }}>
      {children.length > 0
        ? <button type="button" className={`${iconButton} relative z-[1] size-9`} aria-label={`${expanded ? "Collapse" : "Expand"} ${node.title}`}
          aria-expanded={expanded} onClick={() => toggle(node.id)}>
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
        : <span className="size-9 shrink-0" aria-hidden="true" />}
      <button type="button" className={`min-w-0 flex-1 break-words py-1.5 text-left text-sm hover:underline after:absolute after:inset-0 ${area ? "font-semibold" : "font-medium"}`}
        onClick={() => select(node.id)}>
        <ItemName node={node} />
      </button>
    </div>
    {summary && <p className="line-clamp-2 break-words pb-2 pr-3 text-xs text-slate-600" style={{ paddingLeft: 44 }}>{summary}</p>}
    {expanded && children.length > 0 && <ul className={area ? "border-t border-slate-200 px-1 py-1" : "ml-5 border-l border-slate-300 pl-1"}>
      {children.map(child => <MapNode key={child.id} node={child} index={index} select={select} expandedIds={expandedIds} toggle={toggle} />)}
    </ul>}
  </li>;
}

interface PlaybookDoc { id: string; title: string; stage?: string; updated: string; sections: Section[] }
const playbookDocs = [...docs.playbooks as unknown as PlaybookDoc[]].sort((a, b) => a.title.localeCompare(b.title));

const playbookStages = [
  { key: "active", label: "Active", note: "what sessions are for now" },
  { key: "ongoing", label: "Ongoing", note: "in use, topped up when touched" },
  { key: "established", label: "Established", note: "settled and in use" },
  { key: "conceptual", label: "Conceptual", note: "an idea, not started" },
];

/** The plain text of a playbook's first section's first paragraph, for the closed row. */
function playbookSummary(book: PlaybookDoc): string {
  const first = book.sections.find(section => /^intention/i.test(section.title))?.blocks.find(block => block.t === "p");
  return first && first.t === "p" ? first.s.replace(/[`*]/g, "") : "";
}

/** The open items on a playbook's card (fixes and progressions, subtasks not counted). */
function playbookOpenCount(index: PlanIndex, book: PlaybookDoc): number {
  return cardTasks(index, playbookNodeId(book.id)).filter(task => !task.done).length;
}

/** The parts of an umbrella playbook in the list: a fold that opens to show them, each a row of its own. */
function partsOf(parent: string) {
  return playbookDocs.filter(book => playbookParents[book.id] === parent)
    .sort((a, b) => knowledgeParts.indexOf(a.id) - knowledgeParts.indexOf(b.id));
}

function PlaybookPartsList({ parts, row, open, toggle }: { open: boolean; toggle: () => void; parts: PlaybookDoc[]; row: (book: PlaybookDoc, part?: boolean) => ReactNode }) {
  if (parts.length === 0) return null;
  return <div className="border-t border-slate-200">
    <button type="button" className="flex min-h-9 w-full items-center gap-1 pl-3 text-left text-xs font-medium text-slate-600 hover:bg-slate-50" aria-expanded={open} onClick={toggle}>
      {open ? <ChevronDown size={14} aria-hidden /> : <ChevronRight size={14} aria-hidden />}{parts.length} parts
    </button>
    {open && parts.map(part => <div key={part.id} className="border-t border-slate-200">{row(part, true)}</div>)}
  </div>;
}

/** The playbooks, one card each, grouped by stage. A row shows what it is for and how much is open; opening it opens its card. */
function Playbooks({ index, select, expandedIds, toggle }: { expandedIds: ReadonlySet<string>; toggle: (id: string) => void; index: PlanIndex; select: (id: string) => void }) {
  return <section aria-label="Playbooks" className="space-y-2">
    <h3 className="border-b border-slate-200 py-2 text-sm font-semibold text-slate-900">Playbooks</h3>
    <p className="text-xs text-slate-600">Open a playbook for agreed rules, the workflow and its actions.</p>
    {playbookStages.map(stage => {
      const books = playbookDocs.filter(book => !playbookParents[book.id] && (playbookStages.some(item => item.key === book.stage) ? book.stage : "ongoing") === stage.key);
      const row = (book: PlaybookDoc, part = false) => {
        const summary = playbookSummary(book);
        const open = playbookOpenCount(index, book);
        return <button type="button" className={`flex min-h-11 w-full items-start gap-1 py-1 pr-3 text-left hover:bg-slate-50 ${part ? "pl-6" : "pl-3"}`} onClick={() => select(playbookNodeId(book.id))}>
          <span className="min-w-0 flex-1 py-1.5">
            <span className={`block break-words text-sm ${part ? "font-medium" : "font-semibold"}`}>{book.title}</span>
            {summary && <span className="mt-0.5 line-clamp-2 block text-xs font-normal text-slate-600">{summary}</span>}
          </span>
          <span className="mt-2 flex shrink-0 flex-col items-end gap-1">
            {open > 0 && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{open} open</span>}
          </span>
          <ChevronRight size={16} className="mt-3 shrink-0 text-slate-500" aria-hidden />
        </button>;
      };
      const stageId = `stage:${stage.key}`;
      const expanded = expandedIds.has(stageId);
      return books.length > 0 && <div key={stage.key} className="space-y-2">
        <h4>
          <button type="button" className="flex min-h-11 w-full items-center gap-2 border-b border-slate-300 text-left text-xs text-slate-600 hover:bg-slate-100"
            aria-expanded={expanded} onClick={() => toggle(stageId)}>
            {expanded ? <ChevronDown size={16} aria-hidden /> : <ChevronRight size={16} aria-hidden />}
            <span className="shrink-0 font-semibold uppercase tracking-wide text-slate-800">{stage.label} ({books.length})</span>
            <span className="text-slate-500">{stage.note}</span>
          </button>
        </h4>
        {expanded && <ul className="space-y-2">{books.map(book => <li key={book.id} className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-card">
          {row(book)}
          <PlaybookPartsList parts={partsOf(book.id)} row={row}
            open={expandedIds.has(playbookNodeId(book.id))} toggle={() => toggle(playbookNodeId(book.id))} />
        </li>)}</ul>}
      </div>;
    })}
  </section>;
}

/** A playbook's own words (intention, decisions and rules, routines), read from docs/playbooks. "For agents" is folded away. */
function PlaybookIntro({ book }: { book: PlaybookDoc }) {
  const section = book.sections.find(item => /^intention/i.test(item.title));
  return section ? <p className="mt-2 text-base leading-relaxed text-slate-900">{section.blocks.map(block => block.t === "p" ? block.s.replace(/[`*]/g, "") : "").join(" ")}</p> : null;
}

function PlaybookBody({ book }: { book: PlaybookDoc }) {
  return <Collapsible title="Decisions and workflow" label="Decisions and workflow">
    <PlaybookSections book={book} />
  </Collapsible>;
}

const referenceNames: Record<string, string> = {
  "specs/README.md": "Four layers and tracking",
  "specs/sources.md": "Source inventory",
  "CLAUDE.md": "Project rules",
};

function RepoLink({ path, children }: { path: string; children: ReactNode }) {
  const revision = import.meta.env.VITE_VERCEL_GIT_COMMIT_SHA || "main";
  const kind = path.endsWith("/") ? "tree" : "blob";
  return <a href={`https://github.com/MrHSisson/Maths-Tools/${kind}/${revision}/${path}`}
    target="_blank" rel="noreferrer" className="break-words text-teal-800 underline underline-offset-2">{children}</a>;
}

function PlaybookSections({ book }: { book: PlaybookDoc }) {
  return <div className="space-y-3 pb-2 text-sm leading-relaxed text-slate-700">
    {book.sections.filter(section => section.title !== "Intention").map(({ title, blocks }) => {
      if (title === "For agents") return <details key={title} className="border-t border-slate-200">
        <summary className="cursor-pointer py-2 font-medium">{title}</summary>
        <Blocks blocks={blocks} />
        {!book.id.startsWith("knowledge-") && <RepoLink path={`docs/playbooks/history/${book.id}.md`}>Earlier notes (historical)</RepoLink>}
      </details>;
      if (title === "References") return <details key={title} className="border-t border-slate-200">
        <summary className="cursor-pointer py-2 font-medium">{title}</summary>
        <ul>{blocks.flatMap(block => block.t === "ul" ? block.items : []).map(item => {
          const path = item.replace(/`/g, "");
          const related = playbookDocs.find(other => path === `docs/playbooks/${other.id}.md`);
          return <li key={path} className="py-1 [overflow-wrap:anywhere]"><RepoLink path={path}>{related?.title ?? referenceNames[path] ?? path}</RepoLink></li>;
        })}</ul>
      </details>;
      const List = title === "Workflow" ? "ol" : "ul";
      return <div key={title}>
        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600">{title}</h4>
        {blocks.map((block, i) => block.t === "ul"
          ? <List key={i} className={`space-y-1 pl-5 ${List === "ol" ? "list-decimal" : "list-disc"}`}>
            {block.items.map((item, j) => <li key={j}>{inline(item)}</li>)}
          </List>
          : <Blocks key={i} blocks={[block]} />)}
      </div>;
    })}
    <p className="text-xs text-slate-500">Updated {book.updated}</p>
  </div>;
}

/** Every chapter of a hub against every deliverable: a green dot where it is done, a grey ring where it is not. Read-only; a row or a dot opens the chapter's card, where the dots are set. */
function ChapterMatrix({ hubs, index, select }: { hubs: string[]; index: PlanIndex; select: (id: string) => void }) {
  const { columns: delivery, rows } = chapterMatrix(hubs);
  const columns = [...delivery.slice(0, READ_COLUMNS), ...layerLabels.map(title => ({ key: title, short: title, title })), ...delivery.slice(READ_COLUMNS)];
  const cells = rows.flatMap(row => row.cells);
  const done = cells.filter(cell => index.byId.get(cell.id)?.done).length;
  const edge = (i: number) => i === READ_COLUMNS || i === layerLabels.length + READ_COLUMNS ? "border-l border-slate-200" : "";
  // the Knowledge Base card shows both courses, so each table says which it is; A-Level Maths starts closed until something is recorded
  const regular = hubs.every(hub => (regularHubs as string[]).includes(hub));
  const title = hubs.length > 1 ? `${regular ? "A-Level Maths" : "Further Maths"} at a glance` : "Chapters at a glance";
  return <Collapsible title={title} label={title} defaultOpen={!regular || done > 0} action={<span className="px-2 text-xs tabular-nums text-slate-600">Read &amp; built {done}/{cells.length}</span>}>
    <table className="w-full table-fixed border-collapse">
      <colgroup><col className="w-[30%] [@container(min-width:480px)]:w-auto" />{columns.map(column => <col key={column.key} className="[@container(min-width:480px)]:w-8" />)}</colgroup>
      <thead>
        <tr className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          <td />
          <th scope="colgroup" colSpan={READ_COLUMNS} className="border-b border-slate-300 pb-0.5 text-center font-semibold">Read</th>
          <th scope="colgroup" colSpan={layerLabels.length} className="border-b border-slate-300">Layers</th>
          <th scope="colgroup" colSpan={delivery.length - READ_COLUMNS} className="border-b border-slate-300 pb-0.5 text-center font-semibold">Built</th>
        </tr>
        <tr>
          <th scope="col" className="text-left align-bottom text-xs font-semibold text-slate-600"><span className="[@container(max-width:309px)]:hidden">Chapter</span><span className="[@container(min-width:310px)]:hidden">Code</span></th>
          {columns.map((column, i) => <th key={column.key} scope="col" title={column.title} className={`h-20 px-0 align-bottom ${edge(i)}`}>
            <span className="mx-auto block h-full whitespace-nowrap pb-1 text-[11px] font-semibold text-slate-600 [rotate:180deg] [writing-mode:vertical-rl]">{column.short}</span>
          </th>)}
        </tr>
      </thead>
      {hubs.map(hub => <tbody key={hub}>
        {hubs.length > 1 && <tr><th scope="rowgroup" colSpan={columns.length + 1} className="border-t border-slate-300 pb-0.5 pt-2 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">{hubTitles[hub] ?? hub}</th></tr>}
        {rows.filter(row => row.hub === hub).map(row => {
          const [code, ...name] = row.chapter.split(" · ");
          const flags = row.cells.map(cell => !!index.byId.get(cell.id)?.done);
          flags.splice(READ_COLUMNS, 0, ...topicLayers(code).map(cell => cell.on));
          const part = row.cells.map(cell => !!index.byId.get(cell.id)?.partial);
          part.splice(READ_COLUMNS, 0, ...topicLayers(code).map(() => false));
          return <tr key={row.id} className="border-t border-slate-200 hover:bg-slate-50">
            <th scope="row" className="py-0 pr-1 text-left font-normal">
              <button type="button" title={row.chapter} className="flex min-h-11 w-full flex-col items-start justify-center py-1 text-left [@container(min-width:400px)]:flex-row [@container(min-width:400px)]:items-center [@container(min-width:400px)]:justify-start [@container(min-width:400px)]:gap-1.5" onClick={() => select(row.id)}>
                <span className="shrink-0 text-xs font-semibold text-slate-900">{code}</span>
                <span className="min-w-0 [@container(max-width:309px)]:sr-only [overflow-wrap:anywhere] text-xs leading-tight text-slate-600">{name.join(" · ")}</span>
              </button>
            </th>
            {columns.map((column, i) => <td key={column.key} className={`p-0 text-center ${edge(i)}`}>
              <button type="button" tabIndex={-1} className="grid h-11 w-full place-items-center" onClick={() => select(row.id)}>
                <Dot on={flags[i]} partial={part[i]} label={column.title} />
              </button>
            </td>)}
          </tr>;
        })}
      </tbody>)}
    </table>
    <p className="pt-2 text-xs text-slate-500">Green means recorded, amber partly. Extraction shows a first pass. Ideas are optional. Tap a chapter for records or to edit Read and Built.</p>
  </Collapsible>;
}

/** The parts of an umbrella playbook, each with how far its chapters have got; tap one to open it. */
function PlaybookParts({ parent, index, select }: { parent: string; index: PlanIndex; select: (id: string) => void }) {
  const parts = partsOf(parent);
  return <Collapsible title="Parts" label="Parts" defaultOpen={false}>
    <ul className="divide-y divide-slate-200">{parts.map(book => {
      const cells = chapterMatrix(matrixHubs[book.id] ?? []).rows.flatMap(row => row.cells);
      const done = cells.filter(cell => index.byId.get(cell.id)?.done).length;
      return <li key={book.id}>
        <button type="button" className="flex min-h-11 w-full items-center gap-2 text-left hover:bg-slate-50" onClick={() => select(playbookNodeId(book.id))}>
          <span className="min-w-0 flex-1 text-sm font-medium">{book.title}</span>
          {cells.length > 0 && <span className="text-xs tabular-nums text-slate-600">{done}/{cells.length}</span>}
          <ChevronRight size={16} className="shrink-0 text-slate-500" aria-hidden />
        </button>
      </li>;
    })}</ul>
  </Collapsible>;
}

/** The Studio migration: every Decision and Mechanics tool, with a green dot if it is on the Studio and a grey ring if it is still on the Shell. Read from the code, so nothing is ticked by hand. */
function StudioMatrix({ index, select }: { index: PlanIndex; select: (id: string) => void }) {
  const hubs = [...new Set(studioRows.map(row => row.hubTitle))];
  return <Collapsible title="Shell or Studio" label="Shell or Studio" defaultOpen action={<span className="px-2 text-xs tabular-nums text-slate-600">{studioRows.filter(row => row.studio).length}/{studioRows.length}</span>}>
    {hubs.map(hub => <div key={hub}>
      <h5 className="pb-0.5 pt-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500">{hub}</h5>
      <ul className="divide-y divide-slate-200 border-t border-slate-200">{studioRows.filter(row => row.hubTitle === hub).map(row => <li key={row.id}>
        <button type="button" className="flex min-h-11 w-full items-center gap-2 text-left hover:bg-slate-50" disabled={!index.byId.has(row.id)} onClick={() => select(row.id)}>
          <span className="min-w-0 flex-1 text-xs leading-tight text-slate-800">{row.name}</span>
          <span className="flex shrink-0 items-center gap-2 pr-2 text-[11px] font-medium text-slate-500">{row.studio ? "Studio" : "Shell"}<Dot on={row.studio} label="the Studio" /></span>
        </button>
      </li>)}</ul>
    </div>)}
    <p className="pt-2 text-xs text-slate-500">Green means the tool is on the Studio; grey means it is still on the Shell.</p>
  </Collapsible>;
}

/** A card's own row of dots (a chapter's progress, a tool's Studio migration or the devices it works on), each tapped to set it. */
function CardDots({ id, dots, plan, index, save }: { id: string; dots: ReturnType<typeof cardDotRows>[number]; plan: ProjectPlan; index: PlanIndex; save: Save }) {
  const { cells } = dots;
  const progress = dots.title === "Progress";
  const group = (label: string, items: typeof cells) => (
    <ul className={`grid gap-1 ${label === "Read" ? "grid-cols-2 border-b border-slate-200" : label === "Devices" ? "grid-cols-2" : "grid-cols-4"}`} aria-label={label}>{items.map(cell => {
      const node = index.byId.get(cell.id);
      return node && <li key={cell.id}>
        <button type="button" role="checkbox" aria-checked={node.done ? true : node.partial ? "mixed" : false} title={node.overview || cell.title}
          className="flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-lg hover:bg-slate-50"
          onClick={() => void save(updateNode(plan, node.id, node.done ? { done: false, partial: false } : node.partial ? { done: true, partial: false } : { partial: true }))}>
          <Dot on={node.done} partial={node.partial} label={cell.title} />
          <span className={`text-[11px] font-medium leading-tight ${node.done ? "text-slate-900" : "text-slate-500"}`}>{cell.short}</span>
        </button>
      </li>;
    })}</ul>
  );
  return <Collapsible title={dots.title} label={dots.title} defaultOpen action={<span className="px-2 text-xs tabular-nums text-slate-600">{cells.filter(cell => index.byId.get(cell.id)?.done).length}/{cells.length}</span>}>
    {progress ? <>
      {group("Read", cells.slice(0, READ_COLUMNS))}
      <FurtherMathsProgress id={id} />
      {group("Built", cells.slice(READ_COLUMNS))}
    </> : group(dots.title, cells)}
    <p className="pt-1 text-xs text-slate-500">{dots.note} Tap again to go from amber (partly) to green, then to clear.</p>
  </Collapsible>;
}

/** Depth's rollout: which question-generator tools have a Depth bank. Read from the tools themselves, so it ticks itself as banks land. */
function DepthRollout({ index, select }: { index: PlanIndex; select: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const tools = TOOLS.filter(tool => tool.shell === "ToolShell" && tool.kind === "tool" && tool.enabled && tool.subject === "GCSE Maths");
  const done = tools.filter(tool => tool.depth).length;
  return <Collapsible title="Rollouts" label="Rollouts" defaultOpen={false}>
    <div>
      <button type="button" className="flex min-h-11 w-full items-center gap-1 text-left" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
        {expanded ? <ChevronDown size={16} className="shrink-0 text-slate-500" aria-hidden /> : <ChevronRight size={16} className="shrink-0 text-slate-500" aria-hidden />}
        <span className="min-w-0 flex-1 text-sm font-medium">Depth banks</span>
        <ProgressBar done={done} total={tools.length} label="Depth banks rollout progress" />
      </button>
      {expanded && <ul className="grid gap-x-4 pb-2 pl-5 pt-1 [@container(min-width:420px)]:grid-cols-2">
        {tools.map(tool => <li key={tool.id} className="flex min-h-10 min-w-0 items-center gap-1">
          <span className="grid size-8 shrink-0 place-items-center" role="img" aria-label={tool.depth ? "Has a Depth bank" : "No Depth bank yet"}>
            {tool.depth ? <Check size={16} className="text-emerald-700" aria-hidden /> : <span className="size-2 rounded-full bg-slate-300" aria-hidden />}
          </span>
          {index.byId.has(tool.id)
            ? <button type="button" className={`min-h-10 min-w-0 break-words text-left text-sm hover:underline ${tool.depth ? "" : "text-slate-600"}`} onClick={() => select(tool.id)}>{tool.name}</button>
            : <span className="min-w-0 break-words text-sm">{tool.name}</span>}
        </li>)}
      </ul>}
    </div>
  </Collapsible>;
}

function ProjectMap({ plan, index, select, save, expandedIds, toggle, tree }: {
  plan: ProjectPlan; index: PlanIndex; select: (id: string) => void; save: Save;
  expandedIds: ReadonlySet<string>; toggle: (id: string) => void; tree: VisiblePlanTree;
}) {
  const roots = (index.children.get(null) ?? []).filter(node => node.kind === "branch" && node.id !== INBOX_ID && treeForRoot(node) === tree);
  const heading = treeLabels[tree];
  const visible = plan.nodes.filter(node => node.kind === "branch" && !index.deckItems.has(node.id));
  const pinned = visible.filter(node => node.pinned);
  const dependencies = visible.flatMap(node => node.needs
    .filter(id => !index.deckItems.has(id) && index.byId.get(id)?.kind === "branch").map(id => ({ node, prerequisite: index.byId.get(id)! })));
  return <div className="space-y-6">
    {tree === "developments" && <Playbooks index={index} select={select} expandedIds={expandedIds} toggle={toggle} />}
    {tree === "site" && <section aria-label="Project tree" className="space-y-2">
    <h3 className="border-b border-slate-200 py-2 text-sm font-semibold text-slate-900">{heading}</h3>
    {pinned.length > 0 && <section aria-label="Now" className="rounded-xl border border-teal-700/40 bg-white p-2">
      <h4 className="px-1 pb-1 text-xs font-semibold uppercase tracking-wide text-teal-900">Now</h4>
      {pinned.length > 0 && <ul className="divide-y divide-slate-200">{pinned.map(node => <li key={node.id}>
        <button type="button" className="flex min-h-11 w-full items-center gap-2 text-left text-sm text-teal-800 hover:underline"
          onClick={() => select(node.id)}>
          <Pin size={14} className="shrink-0" aria-hidden /> <ItemName node={node} />
        </button>
      </li>)}</ul>}
    </section>}
    {structureSections(roots).map(([subject, areas]) => <section key={subject} aria-label={subject}>
      <h4 className="mb-2 border-b border-slate-300 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-slate-700">{subject}</h4>
      <ul className="space-y-2">{areas.map(node => (
        <MapNode key={node.id} node={node} index={index} select={select} expandedIds={expandedIds} toggle={toggle} area />
      ))}</ul>
    </section>)}
    <AddItem key={tree} parent={null} plan={plan} save={save} branch tree={tree} />
    {dependencies.length > 0 && <details className="border-t border-slate-200 pt-2">
      <summary className="cursor-pointer py-2 text-sm font-medium">Dependencies ({dependencies.length})</summary>
      <ul className="divide-y divide-slate-200">{dependencies.map(({ node, prerequisite }) => (
        <li className="flex flex-wrap items-center gap-x-2 py-2 text-sm" key={`${node.id}:${prerequisite.id}`}>
          <button className="min-w-0 break-words text-left text-teal-800 hover:underline" onClick={() => select(prerequisite.id)}>{prerequisite.title}</button>
          <ArrowRight size={14} className="shrink-0" aria-label="before" />
          <button className="min-w-0 break-words text-left text-teal-800 hover:underline" onClick={() => select(node.id)}><ItemName node={node} /></button>
        </li>
      ))}</ul>
    </details>}
  </section>}
  </div>;
}

const subtasksOf = (index: PlanIndex, id: string) => (index.children.get(id) ?? []).filter(child => child.kind === "task");

/** Add a task from the Tasks tab: it must be attached to a card, so pick the card first. */
function AddTaskToCard({ plan, index, save }: { plan: ProjectPlan; index: PlanIndex; save: Save }) {
  const [open, setOpen] = useState(false);
  const [card, setCard] = useState("");
  const [title, setTitle] = useState("");
  const [list, setList] = useState<TaskList>("progression");
  const cards = plan.nodes.filter(node => node.kind === "branch" && !index.deckItems.has(node.id) && !isPlaybookNode(node));
  const match = cards.filter(node => node.title.toLowerCase() === card.trim().toLowerCase());
  const target = match.length === 1 ? match[0] : undefined;
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!target || !title.trim()) return;
    const node = { ...makeNode(crypto.randomUUID(), target.id, title.trim(), "task"), list };
    if (await save({ ...plan, nodes: [...plan.nodes, node] })) { setTitle(""); setOpen(false); }
  }
  return <div>
    <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-teal-800 hover:underline" aria-expanded={open} onClick={() => setOpen(value => !value)}>
      <Plus size={16} aria-hidden /> Add task
    </button>
    {open && <form onSubmit={submit} className="grid gap-2 pb-2">
      <input className={input} aria-label="Card the task belongs to" placeholder="Which card? (a tool or sub-tool)" list="task-cards" value={card} onChange={event => setCard(event.target.value)} />
      <datalist id="task-cards">{cards.map(node => <option key={node.id} value={node.title} />)}</datalist>
      {card.trim() && !target && <p className="text-xs text-slate-600">{match.length > 1 ? "More than one card has that name. Open the card and add the task there." : "Pick a card from the list."}</p>}
      <input className={input} aria-label="New task" placeholder="New task" value={title} onChange={event => setTitle(event.target.value)} maxLength={120} />
      <div className="flex flex-wrap items-center gap-2">
        <select className={input} aria-label="List" value={list} onChange={event => setList(event.target.value === "fix" ? "fix" : "progression")}>
          <option value="progression">Progression</option>
          <option value="fix">Fix</option>
        </select>
        <button className={control} disabled={!target || !title.trim()}>Add</button>
        <button type="button" className={control} onClick={() => setOpen(false)}>Cancel</button>
      </div>
    </form>}
  </div>;
}

const INBOX_ID = "inbox";

/** Quick capture: type a line and move on, with no card to pick. Items sit on a Unsorted card (the Inbox branch) until Harry asks for them to be sorted onto real cards. */
function QuickCapture({ plan, save }: { plan: ProjectPlan; save: Save }) {
  const [text, setText] = useState("");
  async function add(event: FormEvent) {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;
    const base = plan.nodes.some(node => node.id === INBOX_ID) ? plan
      : { ...plan, nodes: [...plan.nodes, { ...makeNode(INBOX_ID, null, "Inbox", "branch", "Quick to-dos, not yet filed on a card."), tree: "developments" as const }] };
    const id = `task:inbox-${Date.now().toString(36)}`;
    const task: PlanNode = { ...makeNode(id, INBOX_ID, title, "task"), list: "progression" };
    if (await save({ ...base, nodes: [...base.nodes, task] })) setText("");
  }
  return <div className="space-y-1" aria-label="Quick to-dos">
    <form className="flex gap-2" onSubmit={add}>
      <input className={`${input} min-w-0 flex-1`} aria-label="Quick to-do" placeholder="Jot a to-do (no card needed)" value={text} onChange={event => setText(event.target.value)} />
      <button type="submit" className={control} disabled={!text.trim()}>Add</button>
    </form>
  </div>;
}

/** The quick to-dos not yet filed on a card, folded into a card of their own. */
function Unsorted({ plan, index, save }: { plan: ProjectPlan; index: PlanIndex; save: Save }) {
  const [shown, setShown] = useState(false);
  const items = (index.children.get(INBOX_ID) ?? []).filter(node => node.kind === "task");
  if (!items.length) return null;
  const open = items.filter(task => !task.done).length;
  const toggle = () => setShown(value => !value);
  // the same shell and header row as the strand cards below it
  return <div className="overflow-hidden rounded-xl border border-slate-300 bg-white px-3 py-1 shadow-card">
      <div className="relative flex min-h-11 min-w-0 items-center gap-1">
        <button type="button" className={`${iconButton} size-8`} aria-expanded={shown} aria-label={`${shown ? "Collapse" : "Expand"} Unsorted`} onClick={toggle}>
          {shown ? <ChevronDown size={14} aria-hidden /> : <ChevronRight size={14} aria-hidden />}
        </button>
        <button type="button" className="min-w-0 flex-1 break-words py-1 text-left text-sm font-semibold hover:underline" onClick={toggle}>Unsorted</button>
        {open > 0 && <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs tabular-nums text-slate-700" aria-label={`${open} open`}>{open}</span>}
      </div>
      {shown && <>
        <p className="text-xs text-slate-600">Ask Claude to file these on the right cards.</p>
        <Checklist children={items} plan={plan} save={save} index={index} />
      </>}
    </div>;
}

type TaskFilter = "all" | "fix" | "progression";
const taskFilters: { key: TaskFilter; label: string }[] = [
  { key: "all", label: "All" }, { key: "fix", label: "Fixes" }, { key: "progression", label: "Progressions" },
];

/** Tasks, in the shape of the tree: only the cards that hold tasks, each with its tasks (labelled Fix or Progression) first and the cards below it after. */
function Tasks({ plan, index, save, select }: { plan: ProjectPlan; index: PlanIndex; save: Save; select: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [scope, setScope] = useState<"tasks" | "playbooks">("tasks");
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => new Set(["stage:active", "playbook:a-level-further-maths"]));
  const needle = query.trim().toLowerCase();
  const matches = (node: PlanNode): boolean => {
    const parent = node.parent ? index.byId.get(node.parent)?.title : undefined;
    return node.title.toLowerCase().includes(needle) || !!parent?.toLowerCase().includes(needle) || subtasksOf(index, node.id).some(matches);
  };
  const passes = (node: PlanNode) => filter === "all" || listOf(node) === filter;
  const own = (id: string) => cardTasks(index, id).filter(task => matches(task) && passes(task));
  const siteRoots = (index.children.get(null) ?? []).filter(node => node.kind === "branch" && node.id !== INBOX_ID && treeForRoot(node) === "site");
  const playbookCards = (index.children.get(null) ?? []).filter(node => node.kind === "branch" && isPlaybookNode(node));
  const partOf = (node: PlanNode) => playbookParents[node.id.replace(/^playbook:/, "")];
  const playbookRoots = playbookCards.filter(node => !partOf(node));
  /** the cards below a card; a playbook's parts count as below its umbrella */
  const kidsOf = (id: string) => [...branchChildren(index, id), ...playbookCards.filter(card => partOf(card) && `playbook:${partOf(card)}` === id)];
  // a card is walked if it, or any card below it, has a matching task
  const shows = (id: string): boolean => own(id).length > 0 || kidsOf(id).some(child => shows(child.id));
  /** open tasks on a card and every card below it, so a closed row still says where the work is */
  const openCount = (id: string): number => own(id).filter(task => !task.done).length + kidsOf(id).reduce((sum, child) => sum + openCount(child.id), 0);
  const toggle = (id: string) => setOpened(current => { const next = new Set(current); if (!next.delete(id)) next.add(id); return next; });

  /** One card of the tree: its name, its own tasks, then the cards below it, each level set off by a thin vertical line instead of an indent. */
  const branch = (node: PlanNode): ReactNode => {
    if (!shows(node.id)) return null;
    const tasks = own(node.id);
    const kids = kidsOf(node.id).filter(child => shows(child.id));
    const isOpen = opened.has(node.id);
    const open = openCount(node.id);
    return <li key={node.id} className="min-w-0">
      <div className="relative flex min-h-11 min-w-0 items-center gap-1">
        <button type="button" className={`${iconButton} size-8`} aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} ${node.title}`} onClick={() => toggle(node.id)}>
          {isOpen ? <ChevronDown size={14} aria-hidden /> : <ChevronRight size={14} aria-hidden />}
        </button>
        <button type="button" className="min-w-0 flex-1 break-words py-1 text-left text-sm font-semibold hover:underline" onClick={() => select(node.id)}><ItemName node={node} /></button>
        {open > 0 && <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs tabular-nums text-slate-700" aria-label={`${open} open`}>{open}</span>}
      </div>
      {isOpen && <>
        {tasks.length > 0 && <Checklist children={tasks} plan={plan} save={save} index={index} showList />}
        {kids.length > 0 && <ul className="ml-2 border-l border-slate-300 pl-2">{kids.map(branch)}</ul>}
      </>}
    </li>;
  };
  const roots = (scope === "tasks" ? siteRoots : playbookRoots).filter(node => shows(node.id));
  const nothing = roots.length === 0;
  return <section className="space-y-2" aria-label="To-Do's">
    <div className="flex flex-wrap items-center justify-between gap-x-2 border-b border-slate-200">
      <h3 className="text-sm font-semibold">To-Do's</h3>
      <AddTaskToCard plan={plan} index={index} save={save} />
    </div>
    <QuickCapture plan={plan} save={save} />
    <div className="flex rounded-lg bg-slate-100 p-0.5" role="group" aria-label="Scope">
      {(["tasks", "playbooks"] as const).map(item => <button key={item} type="button" className={`min-h-9 flex-1 rounded-md px-3 text-sm ${scope === item ? "bg-white font-semibold text-slate-900 shadow-card" : "text-slate-600 hover:text-slate-900"}`}
        aria-pressed={scope === item} onClick={() => setScope(item)}>{item === "tasks" ? "Tasks" : "Playbooks"}</button>)}
    </div>
    <div className="relative">
      <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
      <input className={`${input} w-full pl-9`} aria-label="Search tasks" placeholder="Search tasks" value={query} onChange={event => setQuery(event.target.value)} />
    </div>
    <div className="flex items-center gap-4 border-b border-slate-200" role="group" aria-label="Show">
      {taskFilters.map(item => <button key={item.key} type="button" className={`-mb-px min-h-9 border-b-2 text-sm ${filter === item.key ? "border-teal-700 font-semibold text-slate-900" : "border-transparent text-slate-600 hover:text-slate-900"}`}
        aria-pressed={filter === item.key} onClick={() => setFilter(item.key)}>{item.label}</button>)}
    </div>
    <Unsorted plan={plan} index={index} save={save} />
    {nothing && <p className="py-2 text-sm text-slate-600">{needle || filter !== "all" ? "No matching tasks." : "No tasks yet."}</p>}
    <ul className="space-y-2">{roots.map(node => <li key={node.id} className="overflow-hidden rounded-xl border border-slate-300 bg-white px-3 py-1 shadow-card"><ul>{branch(node)}</ul></li>)}</ul>
  </section>;
}

function updateNode(plan: ProjectPlan, id: string, patch: Partial<PlanNode>): ProjectPlan {
  return { ...plan, nodes: plan.nodes.map(node => node.id === id ? { ...node, ...patch } : node) };
}

/** a task and the subtasks under it (they have no card of their own: a task only expands to show them) */
function deleteTaskAndSubtasks(plan: ProjectPlan, index: PlanIndex, id: string): ProjectPlan {
  const ids: string[] = [];
  const walk = (node: string) => { for (const sub of subtasksOf(index, node)) walk(sub.id); ids.push(node); };
  walk(id);
  return ids.reduce((next, task) => deletePlanTask(next, task), plan);
}

/** Membership is independent of the ownership tree. Never walk shared links recursively. */
function Locations({ node, plan, index, save }: { node: PlanNode; plan: ProjectPlan; index: PlanIndex; save: Save }) {
  const [query, setQuery] = useState("");
  const locations = node.sharedIn ?? [];
  const bookParent = playbookParents[node.id.replace(/^playbook:/, "")];
  const cards = plan.nodes.filter(item => item.kind === "branch" && !index.deckItems.has(item.id)
    && item.id !== node.id && item.id !== node.parent && item.id !== playbookNodeId(bookParent));
  const name = (item: PlanNode) => [isPlaybookNode(item) ? "Playbook" : item.parent && index.byId.get(item.parent)?.title, item.title].filter(Boolean).join(" · ");
  const matches = cards.filter(item => !locations.includes(item.id) && name(item).toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a,b) => a.title.localeCompare(b.title));
  function set(sharedIn: string[]) {
    void save(updateNode(plan, node.id, { sharedIn }));
  }
  return <div className="space-y-2 py-2 text-sm">
    <p className="text-xs text-slate-600">Changes appear everywhere. Removing a location keeps the original and its work.</p>
    {cards.filter(item => locations.includes(item.id)).map(item => <div key={item.id} className="flex items-center justify-between gap-2">
      <span className="break-words">{name(item)}</span>
      <button type="button" className={control} aria-label={`Unlink from ${name(item)}`} onClick={() => set(locations.filter(id => id !== item.id))}>Unlink</button>
    </div>)}
    <input className={`${input} w-full`} aria-label="Find another location" placeholder="Find a card or playbook" value={query} onChange={e => setQuery(e.target.value)} />
    <div className="max-h-48 overflow-auto">
      {matches.map(item => <button type="button" key={item.id} className="flex min-h-11 w-full items-center gap-2 text-left text-teal-800 hover:bg-teal-50"
        onClick={() => set([...locations, item.id])}><Plus size={15} className="shrink-0" aria-hidden />{name(item)}</button>)}
      {!matches.length && <p>No matching locations</p>}
    </div>
  </div>;
}

type TaskMode = { id: string; type: "rename" | "add" | "delete" | "share" };

function Checklist({ children, plan, save, index, context, showList = false }: {
  children: PlanNode[]; plan: ProjectPlan; save: Save; index: PlanIndex;
  context?: ReadonlyMap<string, PlanNode>; showList?: boolean;
}) {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set(["stage:active", "playbook:a-level-further-maths"]));
  const [menu, setMenu] = useState<string>();
  const [menuPos, setMenuPos] = useState<{ top?: number; bottom?: number; right: number }>({ right: 8 });
  const [mode, setMode] = useState<TaskMode>();
  useEffect(() => {
    if (!menu) return;
    const close = (event: PointerEvent) => { if (!(event.target as Element).closest("[data-task-menu]")) setMenu(undefined); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menu]);
  const toggle = (id: string, force?: boolean) => setExpanded(current => {
    const next = new Set(current);
    if (force ?? !next.has(id)) next.add(id);
    else next.delete(id);
    return next;
  });
  const complete = children.filter(node => node.done);
  const open = children.filter(node => !node.done);

  function row(node: PlanNode, depth: number): ReactNode {
    const parentTitle = depth === 0 && node.parent ? context?.get(node.parent)?.title : undefined;
    const subs = subtasksOf(index, node.id);
    const isOpen = expanded.has(node.id);
    const editing = mode?.id === node.id ? mode.type : undefined;
    const doneSubs = subs.filter(sub => sub.done).length;
    return <li key={node.id} className="min-w-0">
      <div className="flex min-w-0 items-center gap-1">
        <label className="grid size-11 shrink-0 cursor-pointer place-items-center">
          <input type="checkbox" className="size-4 accent-teal-700" checked={node.done} aria-label={node.title} onChange={event => void save(updateNode(plan, node.id, { done: event.target.checked }))} />
        </label>
        {editing === "rename" ? <form className="flex min-w-0 flex-1 flex-wrap items-center gap-2 py-1" onSubmit={async event => {
          event.preventDefault();
          const title = String(new FormData(event.currentTarget).get("title")).trim();
          if (title && await save(updateNode(plan, node.id, { title }))) setMode(undefined);
        }}>
          <input className={`${input} flex-1 basis-32`} name="title" aria-label="Task name" defaultValue={node.title} maxLength={120} required autoFocus />
          <button className={control}>Save</button>
          <button type="button" className={control} onClick={() => setMode(undefined)}>Cancel</button>
        </form> : <>
          <span className={`min-w-0 flex-1 break-words py-1.5 text-sm ${node.done && depth > 0 ? "text-slate-500 line-through" : ""}`}>
            {showList && depth === 0 && <span className="mr-2 text-xs font-medium uppercase tracking-wide text-slate-500">{listOf(node) === "fix" ? "Fix" : "Progression"}</span>}
            {node.title}
            {!!node.sharedIn?.length && <span className="block text-xs text-teal-800">Shared · {[node.parent, ...node.sharedIn].map(id => id && index.byId.get(id)?.title).filter(Boolean).join(" · ")}</span>}
            {parentTitle && <span className="block break-words text-xs text-slate-600 no-underline">{parentTitle}{" · "}{node.parent && isPlaybookNode({ id: node.parent }) ? `Action ${listLabels[listOf(node)].title.replace(/s$/, "").toLowerCase()}` : listLabels[listOf(node)].title.replace(/s$/, "")}</span>}
          </span>
          {subs.length > 0 && <button type="button" className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg px-2 text-xs tabular-nums text-slate-700 hover:bg-slate-100"
            aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} subtasks of ${node.title}`} onClick={() => toggle(node.id)}>
            {doneSubs}/{subs.length} {isOpen ? <ChevronDown size={14} aria-hidden /> : <ChevronRight size={14} aria-hidden />}
          </button>}
          <div className="relative shrink-0" data-task-menu>
            <button type="button" className={`${iconButton} size-9`} aria-label={`Actions for ${node.title}`} aria-expanded={menu === node.id}
              onClick={event => {
                const rect = event.currentTarget.getBoundingClientRect();
                const room = window.innerHeight - rect.bottom;
                setMenuPos({ right: Math.max(8, window.innerWidth - rect.right), ...(room < 340 && rect.top > room ? { bottom: window.innerHeight - rect.top + 4 } : { top: rect.bottom + 4 }) });
                setMenu(current => current === node.id ? undefined : node.id);
              }}><MoreHorizontal size={18} aria-hidden /></button>
            {menu === node.id && <div style={menuPos} className="fixed z-50 max-h-[70vh] w-52 overflow-y-auto rounded-xl border border-slate-300 bg-white p-1 shadow-lift">
              <button type="button" className={menuAction} onClick={() => { setMenu(undefined); setMode({ id: node.id, type: "rename" }); }}>Rename</button>
              {depth === 0 && <button type="button" className={menuAction} onClick={() => { setMenu(undefined); toggle(node.id, true); setMode({ id: node.id, type: "add" }); }}>Add subtask</button>}
              {depth === 0 && <button type="button" className={menuAction} aria-pressed={node.pinned} onClick={() => { setMenu(undefined); void save(updateNode(plan, node.id, { pinned: !node.pinned })); }}>
                <Pin size={17} fill={node.pinned ? "currentColor" : "none"} aria-hidden /> {node.pinned ? "Take off Now" : "Put on Now"}
              </button>}
              {depth === 0 && <button type="button" className={menuAction} onClick={() => { setMenu(undefined); void save(updateNode(plan, node.id, { list: listOf(node) === "fix" ? "progression" : "fix" })); }}>
                Move to {listLabels[listOf(node) === "fix" ? "progression" : "fix"].title}
              </button>}
              <button type="button" className={menuAction} onClick={() => { setMenu(undefined); setMode({ id: node.id, type: "share" }); }}>Share across cards</button>
              <button type="button" className={`${menuAction} text-red-700`} onClick={() => { setMenu(undefined); setMode({ id: node.id, type: "delete" }); }}>Delete task</button>
            </div>}
          </div>
        </>}
      </div>
      {editing === "share" && <div className="ml-5 border-l pl-3">
        <Locations node={node} plan={plan} index={index} save={save} />
        <button type="button" className={control} onClick={() => setMode(undefined)}>Close locations</button>
      </div>}
      {editing === "delete" && <div className="ml-11 space-y-2 pb-2">
        <p className="text-sm">Delete this task everywhere{subs.length > 0 ? ` and its ${subs.length} ${subs.length === 1 ? "subtask" : "subtasks"}` : ""}?</p>
        <div className="flex gap-2">
          <button type="button" className={control} onClick={() => setMode(undefined)} autoFocus>Cancel</button>
          <button type="button" className="min-h-11 rounded-lg bg-red-700 px-3 text-sm font-semibold text-white hover:bg-red-800"
            onClick={async () => { if (await save(deleteTaskAndSubtasks(plan, index, node.id))) setMode(undefined); }}>Delete permanently</button>
        </div>
      </div>}
      {isOpen && (subs.length > 0 || editing === "add") && <div className="ml-5 border-l border-slate-300 pl-1">
        {subs.length > 0 && <ul>{subs.map(sub => row(sub, depth + 1))}</ul>}
        {editing === "add" && <AddItem parent={node.id} plan={plan} save={save} subtask close={() => setMode(undefined)} />}
      </div>}
    </li>;
  }
  return <>
    {open.length > 0 && <ul className="divide-y divide-slate-200">{open.map(task => row(task, 0))}</ul>}
    {complete.length > 0 && <details className="border-t border-slate-200">
      <summary className="min-h-11 cursor-pointer py-3 text-sm text-slate-600">Show completed ({complete.length})</summary>
      <ul className="divide-y divide-slate-200">{complete.map(task => row(task, 0))}</ul>
    </details>}
  </>;
}

function EditItem({ node, plan, index, save, close, organise }: {
  node: PlanNode; plan: ProjectPlan; index: PlanIndex; save: Save; close: () => void; organise: boolean;
}) {
  const [needs, setNeeds] = useState(node.needs);
  const [prerequisite, setPrerequisite] = useState("");
  const shownNeeds = needs.filter(id => !index.deckItems.has(id));
  const blocked = descendants(plan.nodes, node.id);
  const visible = plan.nodes.filter(candidate => !index.deckItems.has(candidate.id));
  const label = "grid gap-1 text-sm";
  const disclosure = "min-h-11 cursor-pointer py-3 text-sm font-medium";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (organise) {
      const classification = branchClassifications.find(candidate => candidate === data.get("type"));
      const location = String(data.get("parent"));
      const newTree = treeTabs.find(tree => location === `tree:${tree}`);
      const parent = newTree ? null : location || null;
      const tree = newTree && (node.parent !== null || newTree !== treeForRoot(node)) ? newTree : node.tree;
      if (await save(updateNode(plan, node.id, { classification, parent, needs, tree, sharedIn: node.sharedIn?.filter(id => id !== parent) }))) close();
      return;
    }
    const title = String(data.get("title")).trim();
    const overview = String(data.get("overview")).trim();
    const lines = overviewLines(overview);
    if (overview !== node.overview && (lines.length > 3 || lines.some(line => line.length > 120))) {
      const field = form.elements.namedItem("overview") as HTMLTextAreaElement;
      field.setCustomValidity("Use up to three lines, 120 characters each.");
      field.reportValidity();
      return;
    }
    if (title && await save(updateNode(plan, node.id, { title, overview }))) close();
  }

  return <form className="grid min-w-0 gap-3 py-2" onSubmit={submit}>
    {!organise ? <>
      <label className={label}>Name
        <input className={input} name="title" defaultValue={node.title} required maxLength={120} autoFocus />
      </label>
      <label className={label}>Overview
        <textarea className={input} name="overview" defaultValue={node.overview} rows={3} maxLength={500} onInput={event => event.currentTarget.setCustomValidity("")} />
        <span className="text-xs text-slate-600">Up to three short lines, one bullet per line.</span>
      </label>
    </> : <>
      {node.kind === "branch" && <label className={label}>Item type
        <select className={input} name="type" defaultValue={node.classification ?? "branch"}>
          <ClassificationOptions />
        </select>
      </label>}
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        <details>
          <summary className={disclosure}>Change location</summary>
          <label className={`${label} pb-3`}>Move under
            <select className={`${input} w-full`} name="parent" defaultValue={node.parent ?? `tree:${treeForRoot(node)}`}>
              {treeTabs.map(tree => <option key={tree} value={`tree:${tree}`}>{treeLabels[tree]} tree</option>)}
              {visible.filter(candidate => !blocked.has(candidate.id)).map(candidate => (
                <option key={candidate.id} value={candidate.id}>{candidate.title}</option>
              ))}
            </select>
          </label>
        </details>
        <details>
          <summary className={disclosure}>Dependencies{shownNeeds.length ? ` (${shownNeeds.length})` : ""}</summary>
          <ul className="divide-y divide-slate-200">
            {shownNeeds.map(id => {
              const dependency = plan.nodes.find(candidate => candidate.id === id);
              return <li key={id} className="flex items-center justify-between gap-2 text-sm">
                <span className="min-w-0 break-words">{dependency?.title}</span>
                <button type="button" className={iconButton} aria-label={`Remove dependency on ${dependency?.title}`}
                  onClick={() => setNeeds(current => current.filter(value => value !== id))}><X size={14} /></button>
              </li>;
            })}
          </ul>
          <div className="flex gap-2 pb-3">
            <select className={`${input} flex-1`} aria-label="Prerequisite" value={prerequisite} onChange={event => setPrerequisite(event.target.value)}>
              <option value="">Choose an item</option>
              {visible.filter(candidate => candidate.id !== node.id && !needs.includes(candidate.id)).map(candidate => (
                <option key={candidate.id} value={candidate.id}>{candidate.title}</option>
              ))}
            </select>
            <button type="button" className={control} disabled={!prerequisite} onClick={() => {
              setNeeds(current => [...current, prerequisite]);
              setPrerequisite("");
            }}>Add</button>
          </div>
        </details>
      </div>
    </>}
    <div className="flex items-center gap-2">
      <button type="submit" className="min-h-11 rounded-lg bg-teal-800 px-4 text-sm font-semibold text-white hover:bg-teal-900">Save</button>
      <button type="button" className="min-h-11 px-3 text-sm text-slate-700 hover:underline" onClick={close}>Cancel</button>
    </div>
  </form>;
}

const toolFactsById = new Map(TOOLS.map(tool => [tool.id, tool]));

/** A tool card's feature grid: a green dot for each feature the tool has, grey for each it lacks. */
function ToolFeatures({ id }: { id: string }) {
  const tool = toolFactsById.get(id);
  if (!tool || tool.kind !== "tool" || tool.subject !== "GCSE Maths") return null;
  return <Collapsible title="Has" label="Has" defaultOpen={false}>
    <ul className="grid gap-x-4 pl-2 text-sm text-slate-700 [@container(min-width:260px)]:grid-cols-2">
      {FEATURES.map(feature => <li key={feature.key} className="flex min-w-0 items-center gap-2 py-1">
        <span className="flex shrink-0"><Dot on={!!tool[feature.key]} label={feature.label} /></span>
        <span className={tool[feature.key] ? "" : "text-slate-500"}>{feature.label}</span>
      </li>)}
    </ul>
  </Collapsible>;
}

const StartClosed = createContext(false);

/** A heading you can fold: a chevron, the title, and room for a small button at the right. No small print in the header. */
function Collapsible({ title, label, defaultOpen = true, action, bare = false, children }: { title: string; label: string; defaultOpen?: boolean; action?: ReactNode; bare?: boolean; children: ReactNode }) {
  // on a playbook's card every section starts closed; the lists inside an opened section keep their own start
  const closed = useContext(StartClosed) && !bare;
  const [open, setOpen] = useState(defaultOpen && !closed);
  return <section aria-label={label} className={bare ? "border-t border-slate-200 first:border-t-0" : "mt-3 rounded-xl border border-slate-300 bg-white px-2 shadow-card [container-type:inline-size]"}>
    <div className="flex min-h-11 items-center">
      <button type="button" className="flex min-h-11 min-w-0 flex-1 items-center gap-1 text-left" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        {open ? <ChevronDown size={18} className="shrink-0 text-slate-500" aria-hidden /> : <ChevronRight size={18} className="shrink-0 text-slate-500" aria-hidden />}
        <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
      </button>
      {action}
    </div>
    {open && <div className="mt-1 border-t border-slate-200 px-1 pb-2 pt-2">{children}</div>}
  </section>;
}

/** One part of a card (Fixes, Progressions, Sub-tree): a folding heading with a + button; the add form opens under it. */
function Part({ title, label, defaultOpen, add, onAdd, bare, children }: {
  title: string; label: string; defaultOpen?: boolean; children: ReactNode; bare?: boolean;
  /** the label for the + button; with `form` it opens that form under the heading */
  add: string; onAdd?: () => void;
}) {
  return <Collapsible title={title} label={label} defaultOpen={defaultOpen} bare={bare}
    action={<button type="button" className={`${iconButton} size-9 text-teal-800`} aria-label={add} onClick={onAdd}><Plus size={18} aria-hidden /></button>}>
    {children}
  </Collapsible>;
}

/** A card's list part with its own + form: Fixes or Progressions. */
function ListPart({ node, list, items, plan, save, index }: { node: PlanNode; list: TaskList; items: PlanNode[]; plan: ProjectPlan; save: Save; index: PlanIndex }) {
  const [adding, setAdding] = useState(false);
  const text = listLabels[list];
  return <Part key={adding ? "adding" : "list"} title={text.title} label={`${text.title} on ${node.title}`} add={text.add} defaultOpen={items.length > 0 || adding} bare
    onAdd={() => setAdding(value => !value)}>
    {items.length === 0 && !adding && <p className="px-1 py-1 text-sm text-slate-500">{text.empty}</p>}
    {adding && <AddItem parent={node.id} plan={plan} save={save} list={list} inline close={() => setAdding(false)} />}
    {items.length > 0 && <Checklist children={items} plan={plan} save={save} index={index} />}
  </Part>;
}

function NodeDetail({ node, index, plan, save, select, back, backLabel, expandedIds, toggle, close, readTopic }: {
  node: PlanNode; index: PlanIndex; plan: ProjectPlan; save: Save; select: (id: string) => void;
  back: () => void; backLabel: string; expandedIds: ReadonlySet<string>; toggle: (id: string) => void;
  close: () => void; readTopic: (topic: string) => void;
}) {
  const topic = node.id === "playbook:knowledge-base" ? "MC" : node.id.startsWith("spec:") ? node.id.slice(5) : "";
  const [action, setAction] = useState<"edit" | "organise" | "add">();
  const editButton = useRef<HTMLButtonElement>(null);
  function closeEditor() {
    setAction(undefined);
    requestAnimationFrame(() => editButton.current?.focus());
  }
  const parents: PlanNode[] = [];
  let parent = node.parent ? index.byId.get(node.parent) : undefined;
  while (parent) {
    parents.unshift(parent);
    parent = parent.parent ? index.byId.get(parent.parent) : undefined;
  }
  const branches = branchChildren(index, node.id);
  const shared = plan.nodes.filter(item => !index.deckItems.has(item.id) && item.sharedIn?.includes(node.id));
  const tasks = [...cardTasks(index, node.id), ...shared.filter(item => item.kind === "task")];
  const playbook = isPlaybookNode(node) ? playbookDocs.find(book => playbookNodeId(book.id) === node.id) : undefined;
  const lowest = node.classification === "subtool" || !!playbook; // a sub-tool or a playbook card is the lowest level: it holds fixes and progressions, never a tree
  const subtoolRoute = node.classification === "subtool" ? routesById.get(node.id) : undefined;
  const shownNeeds = node.needs.filter(id => !index.deckItems.has(id));
  return <section className="relative min-w-0">
    <nav aria-label="Project branch" className="flex flex-wrap items-center gap-x-2 text-xs text-slate-600">
      <button className="min-h-11 text-teal-800 hover:underline" onClick={back}>{backLabel}</button>
      {parents.map(item => <span className="inline-flex min-w-0 items-center gap-1" key={item.id}>
        <ChevronRight className="shrink-0" size={12} aria-hidden />
        <button className="min-h-11 break-words text-left hover:underline" onClick={() => select(item.id)}>{item.title}</button>
      </span>)}
      {playbook && playbookParents[playbook.id] && <span className="inline-flex min-w-0 items-center gap-1">
        <ChevronRight className="shrink-0" size={12} aria-hidden />
        <button className="min-h-11 break-words text-left hover:underline" onClick={() => select(playbookNodeId(playbookParents[playbook.id]))}>{playbookDocs.find(book => book.id === playbookParents[playbook.id])?.title}</button>
      </span>}
    </nav>
    <div className="flex items-start justify-between gap-2">
      <h3 className="min-w-0 break-words py-2 text-lg font-semibold leading-snug"><ItemName node={node} /></h3>
      {!action && <div className="flex shrink-0 items-center gap-1">
        {!playbook && <button ref={editButton} type="button" className="min-h-11 rounded-lg px-2 text-sm font-medium text-teal-800 hover:bg-teal-50"
          onClick={() => setAction("edit")}>Edit</button>}
        <details>
          <summary className={`${iconButton} cursor-pointer list-none [&::-webkit-details-marker]:hidden`} aria-label="Task actions">
            <MoreHorizontal size={20} aria-hidden />
          </summary>
          <div className="absolute right-3 z-10 w-52 max-w-full rounded-xl border border-slate-300 bg-white p-1 shadow-lift">
            <button type="button" className={menuAction} onClick={() => setAction("organise")}>Location and links</button>
            <button className={menuAction} aria-pressed={node.pinned} onClick={() => void save(updateNode(plan, node.id, { pinned: !node.pinned }))}>
              <Pin size={17} fill={node.pinned ? "currentColor" : "none"} aria-hidden /> {node.pinned ? "Unpin" : "Pin"}
            </button>
          </div>
        </details>
      </div>}
    </div>
    {action === "add" && !lowest ? <AddItem parent={node.id} plan={plan} save={save} branch close={closeEditor} />
      : action ? <EditItem key={JSON.stringify([node.title, node.overview, node.classification, node.parent, node.needs])}
        node={node} plan={plan} index={index} save={save} close={closeEditor} organise={action === "organise"} /> : <StartClosed.Provider value={!!playbook}>
      {playbook ? <PlaybookIntro book={playbook} /> : <Overview text={node.overview} />}
      <div className="flex flex-wrap items-center gap-x-3">
        {subtoolRoute && <Link className={control} to={subtoolRoute} onClick={close}>Open subtool</Link>}
      </div>
      {shared.filter(item => item.kind === "branch").map(item =>
        <button type="button" key={item.id} className="my-2 flex min-h-11 w-full items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 text-left text-sm font-medium text-teal-900" onClick={() => select(item.id)}>
          <span className="flex-1">{item.title}</span><span className="text-xs">Shared</span><ChevronRight size={16} aria-hidden />
        </button>)}
      {!!node.sharedIn?.length && <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-600">Also appears in
        {node.sharedIn.map(id => index.byId.has(id) && <button type="button" key={id} className="min-h-11 text-teal-800 underline" onClick={() => select(id)}>{index.byId.get(id)?.title}</button>)}
      </div>}
      <details key={node.id} className="border-b border-slate-200">
        <summary className="cursor-pointer py-3 text-xs font-medium text-teal-800">Share across cards</summary>
        <Locations node={node} plan={plan} index={index} save={save} />
      </details>
      {shownNeeds.length > 0 && <div className="mt-2 text-sm">
        <p className="font-medium">Depends on</p>
        <ul className="list-disc pl-5">{shownNeeds.map(id => (
          <li key={id}><button className="min-h-11 break-words text-left text-teal-800 hover:underline" onClick={() => select(id)}>{index.byId.get(id)?.title}</button></li>
        ))}</ul>
      </div>}
      {/^spec:[A-S]$/.test(node.id) && <TextbookChapters letter={topic} />}
      {chapterTopics(topic).map(key => <button key={key} type="button" onClick={() => readTopic(key)} className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-left text-sm font-semibold text-teal-800 hover:bg-teal-50"><BookOpen size={17} />Read {topic} · {readerTopics.get(key)!.title}<ChevronRight className="ml-auto" size={16} /></button>)}
      {playbook?.id === "knowledge-base" && <PlaybookParts parent={playbook.id} index={index} select={select} />}
      {playbook && <PlaybookBody book={playbook} />}
      {playbook?.id === "depth" && <DepthRollout index={index} select={select} />}
      {cardDotRows(node.id).map(dots => <CardDots key={dots.title} id={node.id} dots={dots} plan={plan} index={index} save={save} />)}
      {(playbook?.id === "a-level-further-maths" || playbook?.id === "knowledge-base") && <ChapterMatrix hubs={furtherHubs} index={index} select={select} />}
      {(playbook?.id === "a-level-maths" || playbook?.id === "knowledge-base") && <ChapterMatrix hubs={regularHubs} index={index} select={select} />}
      {playbook?.id === "studio-migration" && <StudioMatrix index={index} select={select} />}
      {playbook && playbook.id !== "knowledge-base" && Object.values(playbookParents).includes(playbook.id) && <PlaybookParts parent={playbook.id} index={index} select={select} />}
      {playbook && matrixHubs[playbook.id] && <ChapterMatrix hubs={matrixHubs[playbook.id]} index={index} select={select} />}
      <Collapsible title="Actions" label={`Actions on ${node.title}`} defaultOpen={tasks.length > 0}>
        {(["fix", "progression"] as const).map(list => <ListPart key={list} node={node} list={list}
          items={tasks.filter(task => listOf(task) === list)} plan={plan} save={save} index={index} />)}
      </Collapsible>
      {!lowest && <Part title="Sub-tree" label={`Branches in ${node.title}`} add="Add branch" onAdd={() => setAction("add")}>
        {branches.length === 0 && <p className="px-1 py-1 text-sm text-slate-500">No branches below this card yet.</p>}
        {branches.length > 0 && <ul className="divide-y divide-slate-200">
          {branches.map(child => <MapNode key={child.id} node={child} index={index} select={select} expandedIds={expandedIds} toggle={toggle} />)}
        </ul>}
      </Part>}
      <ToolFeatures id={node.id} />
    </StartClosed.Provider>}
  </section>;
}

interface PanelProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  panelWidth: number;
  fullscreen: boolean;
  /** a phone: a pop-up over the page rather than the whole screen */
  popup: boolean;
  canDock: boolean;
  minWidth: number;
  maxWidth: number;
  setFullscreen: (next: boolean) => void;
  onResize: (width: number) => void;
}

function PanelDivider({ width, min, max, onResize }: {
  width: number; min: number; max: number; onResize: (width: number) => void;
}) {
  const drag = useRef<{ id: number; offset: number }>();
  return <div role="separator" tabIndex={0} title="Drag to resize the Project dashboard"
    aria-label="Resize Project dashboard" aria-orientation="vertical" aria-controls="project-plan-panel"
    aria-valuemin={min} aria-valuemax={max} aria-valuenow={width} aria-valuetext={`${width} pixels`}
    className="absolute inset-y-0 left-full z-20 w-3 touch-none cursor-col-resize select-none outline-none after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-slate-400 hover:after:bg-slate-600 focus-visible:after:bg-teal-700"
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return;
      drag.current = { id: event.pointerId, offset: width - event.clientX };
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerMove={event => {
      if (drag.current?.id === event.pointerId) onResize(event.clientX + drag.current.offset);
    }}
    onLostPointerCapture={event => {
      if (drag.current?.id === event.pointerId) drag.current = undefined;
    }}
    onKeyDown={event => {
      const widths: Record<string, number> = { ArrowLeft: width - 24, ArrowRight: width + 24, Home: min, End: max };
      const next = widths[event.key];
      if (next === undefined) return;
      event.preventDefault();
      onResize(next);
    }} />;
}

function KnowledgeMenu({ read }: { read: (topic: string) => void }) {
  return <section aria-label="Knowledge Base topics" className="mx-auto w-full max-w-2xl overflow-y-auto overscroll-contain p-4">
    <h3 className="border-b border-slate-200 py-2 text-sm font-semibold text-slate-900">Knowledge Base</h3>
    {[["AQA · A-Level Further Maths", furtherHubs], ["AQA · A-Level Maths", regularHubs]].map(([title, hubs]) => <div key={title as string}>
      <h4 className="border-b border-slate-300 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-700">{title}</h4>
      {(hubs as string[]).map(hub => <KnowledgeHub key={hub} hub={hub} read={read} />)}
    </div>)}
  </section>;
}

/** One strand's topics: a row per chapter, which opens its record when there is one to read. */
function KnowledgeHub({ hub, read }: { hub: string; read: (topic: string) => void }) {
  const { rows } = chapterMatrix([hub]);
  const available = rows.flatMap(row => chapterTopics(row.id.slice(5)));
  return <Collapsible label={hubTitles[hub]} title={hubTitles[hub]} defaultOpen={available.length > 0}
    action={<span className="pr-1 text-xs text-slate-500">{available.length} available</span>}>
    <ul className="divide-y divide-slate-200">{rows.map(row => {
      const keys = chapterTopics(row.id.slice(5));
      // a chapter with more than one record lists them under its name, one row each
      const several = keys.length > 1;
      return <li key={row.id}>
        {several && <p className="px-1 pt-2 text-sm font-medium text-slate-900">{row.chapter}</p>}
        {(keys.length ? keys : [""]).map(key => <button key={key} type="button" disabled={!key} onClick={() => read(key)}
          className={"flex min-h-11 w-full items-center justify-between gap-2 rounded-md py-2 pr-1 text-left text-sm font-medium text-teal-800 enabled:hover:bg-teal-50 disabled:font-normal disabled:text-slate-500 " + (several ? "pl-4" : "pl-1")}>
          {several ? readerTopics.get(key)!.title : row.chapter}
          {key ? <ChevronRight size={16} aria-hidden className="shrink-0" /> : <span className="shrink-0 text-xs">Not available</span>}
        </button>)}
      </li>;
    })}</ul>
  </Collapsible>;
}

export default function ProjectPlanPanel({ open, setOpen, panelWidth, fullscreen, canDock, popup, minWidth, maxWidth, setFullscreen, onResize }: PanelProps) {
  // Keep the underlying card mounted so returning from the reader preserves its position.
  const [knowledge, setKnowledge] = useState<{ topic?: string; fromCard?: boolean } | null>(null);
  const reading = knowledge !== null;
  function leaveReader() {
    setKnowledge(current => current?.topic && !current.fromCard ? {} : null);
  }
  const { pathname, key: pageKey } = useLocation();
  const { search } = useLocation();
  const tool = contextualTools.find(item => item.path.toLowerCase() === pathname.replace(/\/$/, "").toLowerCase());
  const [selection, setSelection] = useState<{ route: string; id: string | null }>();
  const closeButton = useRef<HTMLButtonElement>(null);
  const { plan, saving, error, loadFailed, save, reload } = useProjectPlan(open);

  const index = useMemo(() => indexPlan(plan?.nodes ?? []), [plan?.nodes]);
  // in a sub-tool the panel opens the sub-tool's own card, so whatever is added belongs to it
  const subKey = tool ? new URLSearchParams(search).get("tool") : null;
  const hereId = subKey && tool && index.byId.has(`subtool:${tool.id}:${subKey}`) ? `subtool:${tool.id}:${subKey}` : tool?.id;
  const selectedId = selection?.route === pageKey ? selection.id : hereId;
  const selected = selectedId ? index.byId.get(selectedId) : undefined;
  const features = featureViews.some(view => view.id === selectedId);
  const [tree, setTree] = useState<VisiblePlanTree>("site");
  const [trackerOpened, setTrackerOpened] = useState(false);
  const returnView = useRef<string | null>(null);
  const backTo = returnView.current;
  const backLabel = backTo === "all-tasks" ? "To-Do's" : backTo ? index.byId.get(backTo)?.title ?? "Project dashboard" : tree === "developments" ? "Playbooks" : "Project dashboard";
  const referenceFrom = useRef<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const positions = useRef(new Map<string, number>());
  const viewKey = `${pageKey}:${tree}:${selectedId ?? "overview"}`;
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<string>>(() => new Set(["stage:active", "playbook:a-level-further-maths"]));
  const [fsView, setFsView] = useState<FsView>("site");
  const wasFullscreen = useRef(false);

  // Side panel and full screen are one panel in two shapes, so what you were looking at carries over: the same list, the same open card.
  useEffect(() => {
    if (fullscreen === wasFullscreen.current) return;
    wasFullscreen.current = fullscreen;
    if (fullscreen) {
      setFsView(features ? "features" : selectedId === "all-tasks" ? "tasks" : tree);
      if (features) setTrackerOpened(true);
      return;
    }
    if (fsView === "site" || fsView === "developments") setTree(fsView);
    if (!selected) select(fsView === "tasks" ? "all-tasks" : fsView === "features" ? "feature-tracker" : null);
  }, [fullscreen]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: runs only when the panel changes between side panel and full screen, reading the view it was in at that moment

  function openFsView(next: FsView) {
    setFsView(next);
    if (next === "site" || next === "developments") { setTree(next); if (selectedId && !selected) select(null); }
    else if (next === "features") { setTrackerOpened(true); select("feature-tracker"); }
    else if (selectedId && !selected) select(null);
  }

  function toggleBranch(id: string) {
    setExpandedIds(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function select(requested: string | null) {
    // a task has no card of its own: a link to one opens the card that holds it
    let id = requested;
    for (let node = id ? index.byId.get(id) : undefined; node?.kind === "task"; node = node.parent ? index.byId.get(node.parent) : undefined) id = node.parent;
    if (scroller.current) positions.current.set(viewKey, scroller.current.scrollTop);
    if (isPlanReference(id)) {
      referenceFrom.current = selectedId ?? null;
    } else if (!selected && !isPlanReference(selectedId)) {
      returnView.current = selectedId ?? null;
    }
    if (id === "feature-tracker") setTrackerOpened(true);
    setSelection({ route: pageKey, id });
  }

  function selectTree(next: VisiblePlanTree) {
    setTree(next);
    select(null);
  }

  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = positions.current.get(viewKey) ?? 0;
  }, [viewKey, open]);

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        if (reading) { leaveReader(); return; }
        if (fullscreen) {
          setFullscreen(false);
          return;
        }
        setOpen(false);
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open, setOpen, fullscreen, setFullscreen, reading]);

  const sideBody = (
      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-3 py-3 [overflow-wrap:anywhere] sm:px-4 sm:[scrollbar-gutter:stable]" key={pathname}>
        {error && <div role="alert" className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm">
          {error} <button className="ml-1 underline" onClick={reload}>Reload plan</button>
        </div>}
        {!plan && !error && <p role="status" className="text-sm text-slate-600">Loading project dashboard…</p>}
        {saving && <p role="status" className="mb-2 text-xs text-slate-600">Saving…</p>}
        {plan && <fieldset disabled={saving || loadFailed} className="min-w-0">
          {features && <nav aria-label="Feature views" className="mb-3 flex flex-wrap gap-x-2 border-b border-slate-200">
            {featureViews.map(view => <button key={view.id} type="button" className={viewControl}
              aria-pressed={selectedId === view.id} onClick={() => select(view.id)}>{view.label}</button>)}
          </nav>}
          {trackerOpened && <section hidden={selectedId !== "feature-tracker"} className="space-y-2">
            <ToolsSection compact phone={panelWidth === 0} onOpen={select} />
          </section>}
          {selected ? <NodeDetail key={selected.id} node={selected} index={index} plan={plan} save={save} select={select} back={() => select(returnView.current)} backLabel={backLabel} expandedIds={expandedIds} toggle={toggleBranch} close={() => setOpen(false)} readTopic={topic => setKnowledge({ topic, fromCard: true })} />
            : selectedId === "feature-tracker" ? null
            : isPlanReference(selectedId) ? <>
              {(!features || (referenceFrom.current && index.byId.has(referenceFrom.current))) && <button className="min-h-11 text-sm text-teal-800 hover:underline" onClick={() => select(referenceFrom.current)}>Back</button>}
              <PlanReference key={selectedId} view={selectedId} />
            </>
            : selectedId === "all-tasks" ? <Tasks plan={plan} index={index} save={save} select={select} />
            : <ProjectMap key="map" plan={plan} index={index} select={select} save={save} expandedIds={expandedIds} toggle={toggleBranch} tree={tree} />}
        </fieldset>}
      </div>
  );
  const openCard = (id: string) => { setFsView("site"); setTree("site"); select(id); };
  const activeView = reading ? "knowledge" : fsView;
  const fullNav = (
      <nav aria-label="Project dashboard sections" className="flex w-48 shrink-0 flex-col gap-1 border-r border-slate-200 bg-white p-3">
        {fsNav.map(({ view, label, Icon }) => <button key={view} type="button" aria-current={activeView === view ? "page" : undefined} onClick={() => {
          if (view === "knowledge") { setKnowledge({}); return; }
          setKnowledge(null);
          openFsView(view);
        }}
          className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold ${activeView === view ? "bg-slate-100 text-teal-900" : "text-slate-600 hover:bg-slate-50"}`}>
          <Icon size={18} aria-hidden />{label}
        </button>)}
        {tool && hereId && <button type="button" className="mt-auto flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-teal-800 hover:bg-teal-50"
          onClick={() => { setKnowledge(null); setFsView("site"); setTree("site"); select(hereId); }}>{hereId === tool.id ? "This tool" : "This sub-tool"}</button>}
      </nav>
  );
  const fullBody = (
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {error && <div role="alert" className="m-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm">
          {error} <button className="ml-1 underline" onClick={reload}>Reload plan</button>
        </div>}
        {!plan && !error && <p role="status" className="p-4 text-sm text-slate-600">Loading project dashboard…</p>}
        {saving && <p role="status" className="px-4 pt-2 text-xs text-slate-600">Saving…</p>}
        {plan && <fieldset disabled={saving || loadFailed} className="flex min-h-0 min-w-0 flex-1">
          {(fsView === "site" || fsView === "developments" || fsView === "tasks") && <>
            <div className="min-h-0 w-[26rem] max-w-[40%] shrink-0 overflow-y-auto border-r border-slate-200 p-4 [scrollbar-gutter:stable]">
              {fsView === "tasks" ? <Tasks plan={plan} index={index} save={save} select={select} />
                : <ProjectMap key={fsView} plan={plan} index={index} select={select} save={save} expandedIds={expandedIds} toggle={toggleBranch} tree={fsView} />}
            </div>
            <div className="min-h-0 min-w-0 flex-1 overflow-y-auto p-5 [scrollbar-gutter:stable]">
              {selected
                ? <div className="mx-auto max-w-3xl"><NodeDetail key={selected.id} node={selected} index={index} plan={plan} save={save} select={select} back={() => select(null)} backLabel={backLabel} expandedIds={expandedIds} toggle={toggleBranch} close={() => setOpen(false)} readTopic={topic => setKnowledge({ topic, fromCard: true })} /></div>
                : <p className="mt-16 text-center text-sm text-slate-500">Choose a card on the left to open it here.</p>}
            </div>
          </>}
          {fsView === "features" && <div className="min-h-0 min-w-0 flex-1 overflow-y-auto p-5 [scrollbar-gutter:stable]">
            <nav aria-label="Feature views" className="mb-3 flex gap-2 border-b border-slate-200">
              {featureViews.map(view => <button key={view.id} type="button" className={viewControl}
                aria-pressed={selectedId === view.id} onClick={() => select(view.id)}>{view.label}</button>)}
            </nav>
            {trackerOpened && <section hidden={selectedId !== "feature-tracker"} className="space-y-2">
              <ToolsSection phone={false} onOpen={openCard} />
            </section>}
            {isPlanReference(selectedId) && <PlanReference key={selectedId} view={selectedId} />}
          </div>}
          {fsView === "decks" && <div className="min-h-0 min-w-0 flex-1 overflow-y-auto p-5 [scrollbar-gutter:stable]"><DecksSection /></div>}
          {fsView === "workbench" && <div className="min-h-0 min-w-0 flex-1 overflow-y-auto p-5 [scrollbar-gutter:stable]">
            <div className="mx-auto max-w-4xl">
              <p className="text-sm text-slate-500">Internal pages for building the site. Not shown to teachers.</p>
              <Suspense fallback={<p role="status" className="mt-4 text-sm text-slate-600">Loading…</p>}><WorkbenchBody /></Suspense>
            </div>
          </div>}
        </fieldset>}
      </div>
  );

  return <div className="print:hidden">
    {open && popup && <div className="fixed inset-0 z-[2009] bg-slate-900/40" aria-hidden onClick={() => setOpen(false)} />}
    {open && <aside id="project-plan-panel" aria-label="Project dashboard"
      className={`fixed z-[2010] flex flex-col ${popup ? "inset-x-0 bottom-0 top-2 overflow-hidden rounded-t-2xl border-t border-slate-300" : "inset-y-0 left-0 w-full"} ${panelWidth || fullscreen ? "" : "bg-slate-50 shadow-lift"}`}
      style={panelWidth ? { width: panelWidth, backgroundColor: PAGE_BG } : fullscreen ? { backgroundColor: PAGE_BG } : undefined}>
      <header className="border-b border-slate-200 bg-white px-3 sm:px-4">
        <div className="flex items-center gap-1 pt-1">
          <h2 className="mr-auto text-lg font-semibold">Project dashboard</h2>
          <a href="/audit" className="mr-1 whitespace-nowrap rounded-full bg-blue-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-800">Audit tools</a>
          {pathname !== "/" && <Link to="/" className={iconButton} aria-label="Site home"><Home size={17} /></Link>}
          {canDock && <button type="button" className={iconButton}
            aria-label={fullscreen ? "Return to side panel" : "Expand Project dashboard to full screen"}
            title={fullscreen ? "Return to side panel" : "Full screen"}
            onClick={() => setFullscreen(!fullscreen)}>{fullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</button>}
          <button ref={closeButton} className={iconButton} aria-label="Close project dashboard" onClick={() => {
            setOpen(false);
              }}><X size={19} /></button>
        </div>
        {!fullscreen && <nav aria-label="Project dashboard views" className={`-mx-2 flex flex-wrap items-center justify-between [container-type:inline-size] [&>button]:px-1 [&>button]:text-xs [@container(min-width:430px)]:[&>button]:text-sm ${hereId ? "[@container(max-width:459px)]:[&>button]:flex-1 [@container(max-width:459px)]:[&>button]:basis-[27%]" : "[@container(max-width:339px)]:[&>button]:flex-1 [@container(max-width:339px)]:[&>button]:basis-[30%]"}`}>
          <button className={viewControl} aria-pressed={!reading && !selectedId && tree === "site"} onClick={() => { setKnowledge(null); selectTree("site"); }}>Structure</button>
          <button className={viewControl} aria-pressed={!reading && selectedId === "all-tasks"} onClick={() => { setKnowledge(null); select("all-tasks"); }}>To-Do's</button>
          <button className={viewControl} aria-pressed={!reading && !selectedId && tree === "developments"} onClick={() => { setKnowledge(null); selectTree("developments"); }}>Playbooks</button>
          <button className={viewControl} aria-pressed={reading} onClick={() => setKnowledge({})}>Knowledge Base</button>
          <button className={viewControl} aria-pressed={!reading && features} onClick={() => { setKnowledge(null); select("feature-tracker"); }}>Features</button>
          {hereId && <button className={viewControl} aria-pressed={!reading && selectedId === hereId} onClick={() => { setKnowledge(null); select(hereId); }}>{hereId === tool?.id ? "This tool" : "This sub-tool"}</button>}
        </nav>}
      </header>
      <div className="flex min-h-0 flex-1">
        {fullscreen && fullNav}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {knowledge && <div className={knowledge.topic ? "hidden" : "contents"}>
            <KnowledgeMenu read={topic => setKnowledge({ topic })} />
          </div>}
          {knowledge?.topic && <>
            <button className="flex min-h-11 items-center gap-2 border-b border-slate-200 bg-white px-4 text-sm font-semibold text-teal-800 hover:bg-teal-50" onClick={leaveReader}>
              <ArrowLeft size={16} aria-hidden />Back to {knowledge.fromCard ? selected?.title ?? "project dashboard" : "topics"}
            </button>
            <Suspense fallback={<p role="status" className="p-4 text-sm">Loading reader…</p>}><KnowledgeReader key={knowledge.topic} topic={knowledge.topic} /></Suspense>
          </>}
          <div className={reading ? "hidden" : "contents"}>{fullscreen ? fullBody : sideBody}</div>
        </div>
      </div>
      {panelWidth > 0 && <PanelDivider width={panelWidth} min={minWidth} max={maxWidth} onResize={onResize} />}
    </aside>}
  </div>;
}
