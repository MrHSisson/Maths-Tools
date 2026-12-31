import { get, head, put, BlobNotFoundError, BlobPreconditionFailedError } from "@vercel/blob";
import { hasDevSession, matchesSecret } from "./_devSession.js";
import { isAuditEntry, isAuditKey, type AuditStore } from "./_audit.js";

const path = "audit.json";
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const authorised = (req: Request) => hasDevSession(req) || matchesSecret(req.headers.get("x-admin-key"), process.env.DEVELOPING_TOOLS_API_KEY);

async function read(forWrite = false): Promise<{ store: AuditStore; etag?: string }> {
  try {
    const etag = forWrite ? (await head(path)).etag : undefined;
    const result = await get(path, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return { store: {} };
    return { store: (await new Response(result.stream).json()) as AuditStore, etag };
  } catch (error) {
    if (error instanceof BlobNotFoundError) return { store: {} };
    throw error;
  }
}

export async function GET(req: Request) {
  return authorised(req) ? json((await read()).store) : json({ error: "Not authorised." }, 401);
}

// One sub-tool is written at a time, so a phone and a laptop marking different sub-tools never overwrite each other.
export async function POST(req: Request) {
  if (!authorised(req)) return json({ error: "Not authorised." }, 401);
  let body: { id?: unknown; entry?: unknown };
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON." }, 400); }
  if (!isAuditKey(body.id) || !isAuditEntry(body.entry)) return json({ error: "Invalid audit entry." }, 400);
  for (let attempt = 0; attempt < 3; attempt++) {
    const current = await read(true);
    const store = { ...current.store, [body.id]: body.entry };
    try {
      await put(path, JSON.stringify(store), {
        access: "private", contentType: "application/json", addRandomSuffix: false,
        allowOverwrite: !!current.etag, ...(current.etag ? { ifMatch: current.etag } : {}),
      });
      return json(store);
    } catch (error) {
      if (!(error instanceof BlobPreconditionFailedError || (error instanceof Error && error.message.includes("already exists")))) throw error;
    }
  }
  return json({ error: "Another save was in progress. Try again." }, 409);
}
