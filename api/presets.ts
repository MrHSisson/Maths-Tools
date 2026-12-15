import {ensureSchema,getDb} from "./_db.js";
import {hasDevSession,matchesSecret} from "./_devSession.js";
import {parseSheet} from "./_worksheet.js";

const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{"cache-control":"private, no-store"}});
const allowed=(req:Request)=>hasDevSession(req)||matchesSecret(req.headers.get("x-admin-key"),process.env.DEVELOPING_TOOLS_API_KEY);
const denied=()=>reply({error:"Sign in to access shared presets."},401);

export async function GET(req:Request){
  if(!allowed(req))return denied();
  try{
    const db=getDb();
    await ensureSchema(db);
    return reply(await db.query("SELECT id,version,data FROM maths.representation_presets ORDER BY lower(data->>'title')"));
  }catch{return reply({error:"Shared presets are unavailable."},503);}
}

export async function POST(req:Request){
  if(!allowed(req))return denied();
  const body=await req.json().catch(()=>null);
  if(typeof body?.id!=="string" || !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(body.id) ||
     !Number.isSafeInteger(body.version)||body.version<0)
    return reply({error:"Invalid preset reference."},400);
  const {id,version}=body;
  let data:string|undefined;
  if(body.remove===true){
    if(!version || "data" in body)return reply({error:"Invalid removal."},400);
  }else{
    try{
      const raw=JSON.stringify(body.data);
      if(raw.length>20000)return reply({error:"Preset too large."},413);
      const sheet=parseSheet(raw);
      sheet.title=sheet.title.trim();
      if(!sheet.title || sheet.title.length>80 || sheet.items.length!==1 ||
         !(sheet.items[0].diagram || sheet.items[0].line))throw Error();
      data=JSON.stringify(sheet);
    }catch{return reply({error:"Choose one named representation."},400);}
  }
  try{
    const db=getDb();
    await ensureSchema(db);
    const [result]=data===undefined
      ? await db.query("DELETE FROM maths.representation_presets WHERE id=$1 AND version=$2 RETURNING id",[id,version])
      : version===0
        ? await db.query("INSERT INTO maths.representation_presets (id,data) VALUES ($1,$2::jsonb) RETURNING id,version,data",[id,data])
        : await db.query("UPDATE maths.representation_presets SET data=$3::jsonb, version=version+1 WHERE id=$1 AND version=$2 RETURNING id,version,data",[id,version,data]);
    return result?reply(result):reply({error:"This preset changed. Reopen Shared for the latest copy."},409);
  }catch(e){
    return (e as {code?:string}).code==="23505"?reply({error:"That shared name is taken. Choose another name."},409)
      :reply({error:"Could not change the shared preset."},503);
  }
}
