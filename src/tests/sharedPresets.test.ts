import {it,expect,vi} from "vitest";
import {makeTestDb} from "./testDb";
import {setDb} from "../../api/_db";
import {GET,POST} from "../../api/presets";
import {representationSheet} from "../representations/sheet";
import {representationItem,readPreset} from "../representations/presets";
import {diagramDefaults} from "../worksheets/model";

it("shares one diagram and rejects unauthorised, duplicate and stale changes",async()=>{
  const url="https://example.org/api/presets";
  const db=await makeTestDb();
  vi.stubEnv("DEVELOPING_TOOLS_API_KEY","test-key");
  setDb(db);
  try{
    const headers={"x-admin-key":"test-key"};
    const id=crypto.randomUUID();
    const save=(version:number,fields:object)=>POST(new Request(url,{method:"POST",headers,body:JSON.stringify({id,version,...fields})}));
    const list=async()=> (await GET(new Request(url,{headers}))).json();
    expect((await GET(new Request(url))).status).toBe(401);
    expect((await POST(new Request(url,{method:"POST"}))).status).toBe(401);
    const data=representationSheet(representationItem(diagramDefaults.triangle),"Angles");
    expect((await save(0,{data:{...data,items:[...data.items,...data.items]}})).status).toBe(400);
    expect((await save(0,{data})).status).toBe(200);
    expect((await save(0,{id:crypto.randomUUID(),data:{...data,title:" angles "}})).status).toBe(409);
    const [row]=await list();
    expect(readPreset(row.id,JSON.stringify(row.data)).model).toEqual(diagramDefaults.triangle);
    expect((await save(1,{data:{...data,title:"New"}})).status).toBe(200);
    expect((await save(1,{data})).status).toBe(409);
    expect((await save(1,{remove:true})).status).toBe(409);
    expect((await list())[0].data.title).toBe("New");
    expect((await save(2,{remove:true})).status).toBe(200);
    expect(await list()).toEqual([]);
  }finally{setDb(null);vi.unstubAllEnvs();await db.raw.close();}
},30000);
