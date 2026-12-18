import inventory from "../../specs/further-maths-progress.json";
import coverage from "../../specs/knowledge/coverage.md?raw";
import { chapterMatrix, matrixHubs } from "./catalogue";

interface Topic {
  chapters: number;
  current: number;
  legacy: number;
  gap?: string;
  ideas?: string;
  briefs?: string[];
}
const topics: Record<string, Topic> = inventory.topics;
const labels = ["Raw materials", "Pure abstraction", "Project implications and ideas", "Actual designs"];
const colours = {
  neutral: "bg-slate-100 text-slate-600",
  recorded: "bg-sky-50 text-sky-900",
  pending: "bg-amber-50 text-amber-900",
  reviewed: "bg-emerald-50 text-emerald-900",
};
type Tone = keyof typeof colours;
type Cell = { short: string; detail: string; tone: Tone; paths?: string[] };

// The extraction ledger owns review status. Reading ticks and shipped tools are independent.
export function extractionRows(source: string) {
  const result = new Map<string, Cell>();
  for (const line of source.split("\n")) {
    const cells = line.split("|").map(s => s.trim());
    const key = cells[1]?.match(/^\[?([DM][A-G])(?:\]\(([^)]+)\))?$/);
    if (!key) continue;
    const review = cells[9];
    const mapped = cells.slice(2,8).every((v,i) => v === (i === 0 ? "S" : "M"));
    const started = cells.slice(2,8).some(v => v !== "—");
    const reviewed = review === "reviewed";
    const changes = review === "changes";
    const pending = review === "pending";
    const short = reviewed ? "Reviewed" : changes ? "Corrections" : pending ? "Review due" : mapped ? "Mapped" : started ? "In progress" : "Unassessed";
    const detail = cells[8]?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    result.set(key[1], {
      short, tone: reviewed ? "reviewed" : pending || changes ? "pending" : started ? "recorded" : "neutral",
      detail: (detail && detail !== "—" ? detail + ". " : "") + (changes ? "Resolve the review findings and resubmit." : pending ? "Independent review pending." :
        reviewed ? "See the recorded review scope." : started ? "Check the outstanding source ranges." : "No assessment in the extraction ledger yet."),
      paths: key[2] && (pending || reviewed || changes) ? ["knowledge/" + key[2], "knowledge/" + key[2].replace(/README.md$/, "review.md")] : [key[2] ? "knowledge/" + key[2] : "knowledge/coverage.md"],
    });
  }
  return result;
}

const extraction = extractionRows(coverage);
export function topicLayers(code: string): Cell[] {
  const t = topics[code];
  if (!t) return [];
  return [
    { short: "Listed", tone: "recorded", paths: ["sources.md"],
      detail: t.chapters + " textbook PDFs. Question and scheme pairs · " + t.current + " current, " + t.legacy + " legacy." },
    extraction.get(code) ?? { short: "Unknown", detail: "Check the extraction ledger.", tone: "neutral" },
    t.ideas ? { short: "Ideas", detail: "Proposals only. No approval implied.", tone: "recorded", paths: [t.ideas] }
      : { short: "—", detail: "Optional. No ideas linked.", tone: "neutral" },
    t.briefs?.length ? { short: String(t.briefs.length), detail: "Linked briefs carry their own status.", tone: "recorded", paths: t.briefs }
      : { short: "—", detail: "No brief linked.", tone: "neutral" },
  ];
}

function RecordLink({ path }: { path: string }) {
  return <a className="inline-block break-all text-xs text-teal-800 underline underline-offset-2"
    href={"https://github.com/MrHSisson/Maths-Tools/blob/" + (import.meta.env.VITE_VERCEL_GIT_COMMIT_SHA || "main") + "/specs/" + path} target="_blank" rel="noreferrer">
    {path.endsWith("/README.md") ? path.split("/")[0] + " record" : path.split("/").pop()}
  </a>;
}

export function FurtherMathsProgress({ id, select }: { id: string; select: (id: string) => void }) {
  const all = id === "playbook:a-level-further-maths";
  const hubs = all ? Object.values(matrixHubs).flat() : id.startsWith("playbook:") ? matrixHubs[id.slice(9)] : undefined;
  const code = id.startsWith("spec:") ? id.slice(5) : "";
  if (!hubs && !topics[code]) return null;
  const rows = hubs ? chapterMatrix(hubs).rows : [];
  const cells = topicLayers(code);
  const pending = rows.filter(r => extraction.get(r.id.slice(5))?.short === "Review due").length;
  return <details key={id} open={all || !!code} className="mt-3 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800">
    <summary className="cursor-pointer py-3 font-semibold">Four layers
      {hubs && <span className="ml-2 text-xs font-normal text-slate-600">{pending} awaiting review</span>}
    </summary>
    {hubs ? <>
      <p className="mb-2 text-xs text-slate-600">Tap a topic for its records and next check. Ideas are optional. Design counts show linked briefs.</p>
      <table className="w-full table-fixed text-center text-xs">
        <thead><tr><th className="w-11 text-left">Topic</th>{["Raw","Extraction","Ideas","Briefs"].map(h =>
          <th key={h} className="break-words py-2 font-medium [&:nth-child(3)]:w-[32%]">{h}</th>)}</tr></thead>
        <tbody>{rows.map(row => {
          const key = row.id.slice(5);
          return <tr key={key} className="relative border-t border-slate-100">
            <th scope="row" className="text-left"><button type="button" aria-label={row.chapter} onClick={() => select(row.id)}
              className="min-h-11 text-teal-800 underline after:absolute after:inset-0">{key}{topics[key]?.gap && <span aria-label="Open gap" className="ml-1 text-amber-800">*</span>}</button></th>
            {topicLayers(key).map((cell,i) => <td key={labels[i]} className="px-px">
              <span className={"block break-words rounded py-1 " + colours[cell.tone]}>{cell.short}</span></td>)}
          </tr>;
        })}</tbody>
      </table>
      <p className="mt-2 text-xs text-slate-600">* Open gap · — No record linked. Unassessed means the ledger has no extraction assessment.</p>
      {all && <p className="mt-2 text-xs">Pure · topic inventory pending.</p>}
    </> : <>
      <ol className="divide-y divide-slate-100">{cells.map((cell,i) => <li key={labels[i]} className="py-2">
        <div className="flex flex-wrap items-center justify-between gap-1"><strong className="font-medium">{i+1}. {labels[i]}</strong>
          <span className={"rounded px-2 py-0.5 text-xs " + colours[cell.tone]}>{cell.short}</span></div>
        <p className="my-1 text-xs text-slate-600">{cell.detail}</p>
        <div className="flex flex-wrap gap-x-3">{cell.paths?.map(path => <RecordLink key={path} path={path} />)}</div>
      </li>)}</ol>
      {topics[code].gap && <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-950">{topics[code].gap}</p>}
    </>}
    <p className="py-3 text-xs text-slate-500">Repository snapshot · Drive inventory {inventory.inventoryDate}. Reading and delivery ticks are separate.</p>
  </details>;
}
