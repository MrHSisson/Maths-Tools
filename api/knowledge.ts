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
  const id = params.get("section") ?? entry.sections[0][0];
  if (!entry.sections.some(([key]) => key === id)) return new Response(null, { status: 404, headers });
  const folder = entry.folder ?? `specs/knowledge/reruns/${topic}`;
  const [markdown, record] = await Promise.all([
    readFile(`${folder}/${id}.md`, "utf8"),
    readFile(`${folder}/sources.json`, "utf8"),
  ]);
  const { qualification, sources } = JSON.parse(record);
  const { title, status, sections } = entry;
  return Response.json({ topic, title, id, markdown, sections, qualification, status, sources }, { headers });
}
