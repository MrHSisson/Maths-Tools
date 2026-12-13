import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {findRoutes,lookup,routes} from "./representations.mjs";
import {sharingSheet,parseSheet} from "../src/worksheets/model.ts";
const deck=JSON.parse(readFileSync("src/decks/data/ratio-sharing.json","utf8"));
test("routes resolve to actual files and builder members",()=>{
  const builder=readFileSync("src/decks/builder.ts","utf8");
  for(const [id,,api,path,print] of routes) {
    assert.ok(existsSync("src/"+path),id);
    for(const [,group,key] of [api,print].join(" ").matchAll(/([QS])\.(\w+)/g))
      assert.match(builder.split("export const "+group+" = {")[1].split("\n};")[0],new RegExp("\\b"+key+":"));
  }
});
test("find returns a short relevant example or an explicit miss",()=>{
  assert.equal(findRoutes("sharing in a ratio bar model")[0][0],"sharing");
  assert.equal(findRoutes("place value")[0][0],"placeValue");
  assert.match(lookup("sharing"),/rsh-wb-a/);
  assert.match(lookup("unknown"),/No indexed/);
  for(const [id] of routes) assert.ok(lookup(id).includes(id));
});
test("one selected slide retains the completed row values in order",()=>{
  const sheet=sharingSheet(deck,"rsh-wb-a");
  assert.equal(sheet.items.length,5);
  assert.deepEqual(sheet.items[0].bars[0],{name:"Amy",units:3,unitLabel:"£11",total:"£33"});
  assert.deepEqual(parseSheet(JSON.stringify(sheet)),sheet);
  assert.equal(sharingSheet(deck,"does-not-exist").items.length,0);
});
test("reject incomplete models and conflicting graphs",()=>{
  const sheet=sharingSheet(deck,"rsh-wb-a");
  const item=sheet.items[0];
  for(const patch of [{line:{slope:1,intercept:0}},{bars:[]},{bars:[item.bars[0],{...item.bars[1],units:-1}]}])
    assert.throws(()=>parseSheet(JSON.stringify({...sheet,items:[{...item,...patch}]})),/Sharing bars/);
});
