import { it, expect, vi, afterAll, beforeAll } from "vitest";
import { makeTestDb } from "./testDb";
import { setDb } from "../../api/_db";
import { GET, POST } from "../../api/worksheets";
import { mixedSample } from "../worksheets/model";

let db:Awaited<ReturnType<typeof makeTestDb>>;
const url="https://example.org/api/worksheets";
const headers={"x-admin-key":"test-key"};
const read=(query="")=>GET(new Request(url+query,{headers}));
const save=(version:number,folder:string|null,data:unknown=mixedSample())=>POST(new Request(url,{method:"POST",headers,body:JSON.stringify({id:"graphs",version,folder,data})}));
beforeAll(async()=>{
  vi.stubEnv("DEVELOPING_TOOLS_API_KEY","test-key");
  db=await makeTestDb();
  setDb(db);
},30000);
afterAll(async()=>{setDb(null);vi.unstubAllEnvs();await db.raw.close();});
it("protects worksheet content and writes",async()=>{
  expect((await GET(new Request(url))).status).toBe(401);
  expect((await POST(new Request(url,{method:"POST"}))).status).toBe(401);
});
it("rejects bad input and missing folders",async()=>{
  expect((await save(0,null,{})).status).toBe(400);
  expect((await save(0,"missing")).status).toBe(400);
},20000);
it("files an editable sheet, rejects stale writes and keeps it when a folder goes away",async()=>{
  await read();
  await db.query("INSERT INTO maths.deck_folders(id,tree,name) VALUES ('nine','class','Year 9')");
  expect(await (await save(0,null)).json()).toMatchObject({version:1,parts:13});
  expect((await save(0,null)).status).toBe(409);
  expect(await (await save(1,"nine")).json()).toMatchObject({version:2,folder:"nine"});
  expect((await save(1,null)).status).toBe(409);
  const list=await (await read()).json();
  expect(list.worksheets[0]).not.toHaveProperty("data");
  expect(list.folders[0].name).toBe("Year 9");
  await db.query("DELETE FROM maths.deck_folders WHERE id='nine'");
  expect(await (await read("?id=graphs")).json()).toMatchObject({version:2,folder:null,data:mixedSample()});
},20000);
it("moves without sending or replacing worksheet content",async()=>{
  await read();
  await db.query("INSERT INTO maths.deck_folders(id,tree,name) VALUES ('algebra','topic','Algebra')");
  const send=(version:number,extra={})=>POST(new Request(url,{method:"POST",headers,
    body:JSON.stringify({id:"graphs-two",move:true,folder:"algebra",version,...extra})}));
  const create=await POST(new Request(url,{method:"POST",headers,body:JSON.stringify({id:"graphs-two",version:0,folder:null,data:mixedSample()})}));
  expect(create.status).toBe(200);
  expect((await send(1,{data:{}})).status).toBe(400);
  expect(await (await send(1)).json()).toMatchObject({version:2,folder:"algebra"});
  expect((await send(1)).status).toBe(409);
  expect((await (await read("?id=graphs-two")).json()).data).toEqual(mixedSample());
},20000);
