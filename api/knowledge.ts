import { readFile } from "node:fs/promises";
import { hasDevSession } from "./_devSession.js";

import { readerTopics } from "./_knowledgeTopics.js";

const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };

export async function GET(req: Request) {
  if (!hasDevSession(req)) return new Response(null, { status: 401, headers });
  const params = new URL(req.url).searchParams;
  const topic = params.get("topic") ?? "MC";
  const entry = readerTopics.get(topic);
  if (!entry) return new Response(null, { status: 404, headers });
  const id = params.get("section") ?? "roadmap";
  if (!entry.sections.some(([key]) => key === id)) return new Response(null, { status: 404, headers });
  const [markdown, record] = await Promise.all([
    readFile(`specs/knowledge/reruns/${topic}/${id}.md`, "utf8"),
    readFile(`specs/knowledge/mechanics/${entry.handoff}/handoff.json`, "utf8"),
  ]);
  const { qualification, sources } = JSON.parse(record);
  const { title, status, sections } = entry;
  return Response.json({ topic, title, id, markdown, sections, qualification, status, sources }, { headers });
}
