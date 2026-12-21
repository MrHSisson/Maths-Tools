import { readFile } from "node:fs/promises";
import { hasDevSession } from "./_devSession.js";

const folder = "specs/knowledge/mechanics/MC-work-energy-and-power";
const documents = new Map([
  ["mathematics", "Mathematics"], ["specification", "Specification"],
  ["consolidation", "Choosing the model"], ["question-styles", "Question types"],
  ["mechanics-mc-question-styles", "Cambridge styles"], ["textbooks", "Textbook comparison"],
  ["exercises", "Exercise lookup"], ["assessment", "Marking evidence"],
  ["chains", "Assessment map"], ["index", "Question index"],
  ["provenance", "Paper matches"], ["reports", "Examiner findings"],
  ["evidence", "Source register"], ["review", "Review history"],
  ["methodology", "Methodology"], ["workflow", "Workflow"],
]);
const related = new Map([
  ["mechanics-mc-question-styles", "specs/corpus/mechanics-mc-question-styles.md"],
  ["methodology", "specs/knowledge/methodology.md"], ["workflow", "specs/knowledge/workflow.md"],
]);
const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };

export async function GET(req: Request) {
  if (!hasDevSession(req)) return new Response(null, { status: 401, headers });
  const id = new URL(req.url).searchParams.get("section") ?? "mathematics";
  if (!documents.has(id)) return new Response(null, { status: 404, headers });
  const [markdown, record] = await Promise.all([
    readFile(related.get(id) ?? `${folder}/${id}.md`, "utf8"),
    readFile(`${folder}/handoff.json`, "utf8"),
  ]);
  const { qualification, scope, sources, limits, extraction, abstraction } = JSON.parse(record);
  const reviews = [extraction, abstraction].map(receipt => {
    if (!receipt) return null;
    const { by, date, verdict, scope, commit, report } = receipt;
    return { by, date, verdict, scope, commit, report };
  });
  return Response.json({ id, markdown, sections: [...documents], qualification, scope, sources, limits, reviews }, { headers });
}
