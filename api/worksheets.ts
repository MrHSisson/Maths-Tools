import { getDb, ensureSchema } from "./_db.js";
import { hasDevSession, matchesSecret } from "./_devSession.js";
import { parseSheet } from "./_worksheet.js";
import { validFolderId } from "./_folders.js";

const reply = (body: unknown,status=200) => Response.json(body,{status,headers:{"cache-control":"private, no-store"}});
const allowed = (req:Request) => hasDevSession(req) || matchesSecret(req.headers.get("x-admin-key"),process.env.DEVELOPING_TOOLS_API_KEY);
const valid = (id:unknown):id is string => typeof id==="string" && /^[a-z0-9-]{1,80}$/.test(id);
const summary = `id, version, folder, updated_at AS "updatedAt", data->>'title' AS title, jsonb_array_length(data->'items') AS parts`;

export async function GET(req:Request) {
  if (!allowed(req)) return reply({error:"Sign in to open shared worksheets."},401);
  const id = new URL(req.url).searchParams.get("id");
  if (id!==null && !valid(id)) return reply({error:"Invalid worksheet ID."},400);
  try {
    const db=getDb();
    await ensureSchema(db);
    if (id) {
      const [record]=await db.query(`SELECT ${summary}, data FROM maths.worksheets WHERE id=$1`,[id]);
      return record ? reply(record) : reply({error:"Worksheet not found."},404);
    }
    const worksheets=await db.query(`SELECT ${summary} FROM maths.worksheets ORDER BY updated_at DESC, id`);
    const folders=await db.query("SELECT id, name, tree, parent, position FROM maths.deck_folders WHERE tree IN ('class','topic')");
    const decks=await db.query("SELECT id,title FROM maths.decks ORDER BY lower(title),id");
    const links=await db.query("SELECT worksheet_id AS sheet, deck_id AS deck FROM maths.worksheet_decks");
    return reply({worksheets,folders,decks,links});
  } catch { return reply({error:"Shared worksheets are unavailable."},503); }
}

export async function POST(req:Request) {
  if (!allowed(req)) return reply({error:"Sign in to save shared worksheets."},401);
  const body=await req.json().catch(()=>null);
  // Links are independent of worksheet content, version and folder membership.
  if (body && typeof body==="object" && "linked" in body) {
    if (!valid(body.id) || !valid(body.deck) || typeof body.linked!=="boolean" || "data" in body || "move" in body)
      return reply({error:"Choose a worksheet and a deck."},400);
    try {
      const db=getDb();
      await ensureSchema(db);
      await db.query(body.linked
        ? "INSERT INTO maths.worksheet_decks (worksheet_id,deck_id) VALUES ($1,$2) ON CONFLICT DO NOTHING"
        : "DELETE FROM maths.worksheet_decks WHERE worksheet_id=$1 AND deck_id=$2",[body.id,body.deck]);
      return reply({linked:body.linked});
    } catch(err) {
      return (err as {code?:string}).code==="23503" ? reply({error:"Deck or worksheet unavailable. Refresh the library."},404)
        : reply({error:"Could not change this link."},503);
    }
  }
  if (!valid(body?.id) || !Number.isSafeInteger(body.version) || body.version<0 ||
      (body.folder!==null && !validFolderId(body.folder))) return reply({error:"Check the worksheet ID, version and folder."},400);
  if (body.move===true) {
    if (!body.version || "data" in body) return reply({error:"A move needs an existing sheet and no content."},400);
    try {
      const db=getDb();
      await ensureSchema(db);
      const [record]=await db.query(`UPDATE maths.worksheets SET folder=$2, version=version+1, updated_at=$3
        WHERE id=$1 AND version=$4 RETURNING ${summary}`,[body.id,body.folder,new Date().toISOString(),body.version]);
      return record ? reply(record) : reply({error:"This sheet changed. Refresh before moving it."},409);
    } catch (err) {
      return (err as {code?:string}).code==="23503" ? reply({error:"Folder unavailable. Refresh the library."},400)
        : reply({error:"Could not move the worksheet."},503);
    }
  }
  let data:string;
  try {
    data=JSON.stringify(body.data);
    if (data.length>500000) return reply({error:"Worksheet too large."},413);
    const sheet=parseSheet(data);
    if (!sheet.title.trim()) return reply({error:"Name the worksheet before saving."},400);
  } catch { return reply({error:"Invalid worksheet content."},400); }
  try {
    const db=getDb();
    await ensureSchema(db);
    const args=[body.id,body.folder,new Date().toISOString(),data];
    const [saved]=body.version===0
      ? await db.query(`INSERT INTO maths.worksheets (id,folder,updated_at,data) VALUES ($1,$2,$3,$4::jsonb)
          ON CONFLICT (id) DO NOTHING RETURNING ${summary}`,args)
      : await db.query(`UPDATE maths.worksheets SET folder=$2,updated_at=$3,data=$4::jsonb,version=version+1
          WHERE id=$1 AND version=$5 RETURNING ${summary}`,[...args,body.version]);
    return saved ? reply(saved) : reply({error:"This copy has changed. Open the latest version or save a separate copy."},409);
  } catch (err) {
    if ((err as {code?:string}).code==="23503") return reply({error:"Folder unavailable. Refresh the library."},400);
    return reply({error:"Could not save. Your local draft is unchanged."},503);
  }
}
