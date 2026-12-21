import { chapterByCode, specification } from "../tools/ALevel/course";
import inventory from "../../specs/further-maths-progress.json";
import coverage from "../../specs/knowledge/coverage.md?raw";
import { Dot } from "../admin/ui";
interface Topic {
  chapters: number;
  current: number;
  legacy: number;
  gap?: string;
  ideas?: string;
  briefs?: string[];
}
const topics: Record<string, Topic> = inventory.topics;
export const layerLabels = ["Sources", "Extraction", "Ideas", "Designs"];

export function extractionRows(source: string) {
  const rows = new Map<string, { mapped: boolean; path?: string; review: string }>();
  for (const line of source.split("\n")) {
    const cells = line.split("|").map(s => s.trim());
    const key = cells[1]?.match(/^\[?([DM][A-G])(?:\]\(([^)]+)\))?$/);
    if (!key) continue;
    rows.set(key[1], {
      mapped: cells.slice(2, 8).join("") === "SMMMMM",
      path: key[2] && "knowledge/" + key[2],
      review: cells[9],
    });
  }
  return rows;
}

const extraction = extractionRows(coverage);
export function topicLayers(code: string) {
  if (chapterByCode.has(code)) {
    return layerLabels.map((_, i) => ({ on: false, paths: i === 0 ? ["knowledge/aqa-7357/README.md"] : [] }));
  }
  const t = topics[code];
  if (!t) return [];
  const row = extraction.get(code);
  const paths = [row?.path ?? "knowledge/coverage.md"];
  if (row?.path && ["pending", "changes", "reviewed"].includes(row.review)) {
    paths.push(row.path.replace(/README.md$/, "review.md"));
  }
  return [
    { on: t.chapters > 0 && t.current > 0, paths: ["sources.md"] },
    { on: !!row?.mapped, paths },
    { on: !!t.ideas, paths: t.ideas ? [t.ideas] : [] },
    { on: !!t.briefs?.length, paths: t.briefs ?? [] },
  ];
}

function RecordLink({ path }: { path: string }) {
  return <a className="inline-block break-all text-xs text-teal-800 underline underline-offset-2"
    href={"https://github.com/MrHSisson/Maths-Tools/blob/" + (import.meta.env.VITE_VERCEL_GIT_COMMIT_SHA || "main") + "/specs/" + path} target="_blank" rel="noreferrer">
    {path.endsWith("/README.md") ? path.split("/")[0] + " record" : path.split("/").pop()}
  </a>;
}

export function FurtherMathsProgress({ id }: { id: string }) {
  const code = id.startsWith("spec:") ? id.slice(5) : "";
  const cells = topicLayers(code);
  if (!cells.length) return null;
  const t = topics[code];
  return <div className="border-b border-slate-200 pb-2">
    <ul aria-label="Four layers" className="grid grid-cols-4">
      {cells.map((cell,i) => <li key={layerLabels[i]} className="flex flex-col items-center gap-1 py-2 text-[11px]">
        <Dot on={cell.on} label={layerLabels[i]} />{layerLabels[i]}
      </li>)}
    </ul>
    <details key={id} className="text-xs text-slate-600">
      <summary className="cursor-pointer py-1">Records and checks</summary>
      <RecordLink path="knowledge/workflow.md" />
      {extraction.get(code)?.path && <p>Resume with <code>node specs/knowledge/handoff.mjs {code}</code></p>}
      {chapterByCode.has(code) && <p>Specification indexed · <a className="text-teal-800 underline" href={specification(chapterByCode.get(code)!.statements[0].page)} target="_blank" rel="noreferrer">AQA 7357</a>. Textbooks and exam evidence have not been indexed for this chapter.</p>}
      {t && <p>{t.chapters} textbook PDFs · {t.current} current and {t.legacy} legacy pairs · {inventory.inventoryDate}</p>}
      {t?.gap && <p>{t.gap}</p>}
      {extraction.get(code)?.review === "pending" && <p>Independent review pending.</p>}
      <div className="flex flex-wrap gap-x-3">{cells.flatMap(cell => cell.paths).map(path => <RecordLink key={path} path={path} />)}</div>
    </details>
  </div>;
}
