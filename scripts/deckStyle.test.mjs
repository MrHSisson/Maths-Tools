import {test} from "node:test";
import assert from "node:assert/strict";
import {guide,rank,reference,review,reviewSheet,snapshots} from "./deckStyle.mjs";
const decks=snapshots();
const lookup=id=>decks.find(d=>d.id===id);
test("finds a method, respects a named exemplar and excludes the draft",()=>{
  assert.equal(rank(decks,"column multiplication partitioning")[0].id,"column-multiplication");
  assert.equal(rank(decks,"sharing ratio bar model")[0].id,"ratio-sharing");
  assert.equal(rank(decks,"ratio","column-multiplication")[0].id,"column-multiplication");
  assert.ok(!rank(decks,"ratio",null,"ratio-sharing").some(r=>r.id==="ratio-sharing"));
  assert.deepEqual(rank(decks,"zzzz"),[]);
});
test("reads the whole printed sheet rather than just the displayed group",()=>{
  assert.deepEqual(reference(lookup("ratio-sharing"),"").sheets[0].parts,[9,9,9,10]);
  const terms=reference(lookup("collecting-like-terms-practice"),"");
  assert.equal(terms.cues.length,4);
  assert.deepEqual(terms.sheets.map(s=>s.parts.reduce((a,b)=>a+b)),[48,32]);
});
test("detects missing or reversed stages, cue overruns and repeated prompts",()=>{
  const draft=lookup("ratio-sharing");
  assert.deepEqual(review(draft,[],["Sharing a total","A known share","A difference"]),[]);
  assert.match(review(draft,[],["Mixed","A known share"]).join(" "),/order/);
  const terms=lookup("collecting-like-terms-practice");
  assert.deepEqual(review(terms),[]);
  const item={question:"Solve",answer:"x"};
  const warnings=review(terms,[],[],{sections:[{}],items:[item,item]});
  assert.match(warnings.join(" "),/Slide 8/);
  assert.match(warnings.join(" "),/repeated/);
});
test("a new live lesson is discoverable with no registry entry and few reads",async()=>{
  let reads=0;
  const fresh={id:"fresh",title:"Polar coordinates",slides:lookup("column-multiplication").slides};
  const live={index:async()=>[...decks,{...fresh,slides:fresh.slides.length}],read:async id=>{reads++;return id==="fresh"?fresh:lookup(id);}};
  assert.match(await guide({query:"polar coordinates",live}),/Polar coordinates/);
  assert.ok(reads>0 && reads<=3);
});
import {parseDefaults,specDefaults} from "./deckStyle.mjs";
test("reuses an existing plan and allows a new reference without changing the deck schema",()=>{
  const d=lookup("collecting-like-terms-practice");
  const route=specDefaults(d.id).route.split(" > ");
  assert.equal(route.length,8);
  assert.deepEqual(review(d,[],route),[]);
  assert.equal(parseDefaults("<!-- reference-deck: new-deck -->").like,"new-deck");
  assert.deepEqual(specDefaults("../anything"),{});
});
test("compact planning reads one example and keeps the route",async()=>{
  const reads=[];
  const live={index:async()=>decks,read:async id=>{reads.push(id);return lookup(id);}};
  const options={query:"sharing in a ratio bar model",live,route:["Two parts","Three parts"]};
  const short=await guide(options);
  assert.deepEqual(reads,["ratio-sharing"]);
  assert.match(short,/Two parts → Three parts/);
  reads.length=0;
  const full=await guide({...options,full:true});
  assert.ok(reads.length>1 && reads.length<=3);
  assert.ok(short.length<full.length);
});

test("distinguishes different diagrams but catches rotated repeats",()=>{
  const item=(a,rotation=0)=>({question:"Find x",answer:String(120-a),
    diagram:{kind:"triangle",model:{mode:"interior",a,b:60,rotation}}});
  assert.deepEqual(reviewSheet({items:[item(40),item(45),item(40,90)]}),
    ["Compare repeated worksheet prompts 1 and 3."]);
});

test("checks graph answers independently and recognises intentional grid changes",()=>{
  const item={line:{slope:2,intercept:1},question:"$y=2x+1$",answer:"Through $(1,3)$ and $(-1,-1)$."};
  const check=(...items)=>reviewSheet({items});
  assert.deepEqual(check(item,{...item,line:{...item.line,grid:"sketch"}}),[]);
  assert.match(check(item,{...item,line:{...item.line,grid:"grid"}}).join(),/repeated/);
  assert.match(check({...item,question:"$y=2x-1$"}).join(),/equation/);
  for(const answer of ["Through $(0,1)$ and $(1,2)$.","Through $(0,1)$ and $(0,1)$."])
    assert.match(check({...item,answer}).join(),/distinct points/);
  assert.deepEqual(check({...item,question:"Explain the gradient.",answer:"Two units up per unit across."}),[]);
});

test("accepts equivalent linear equations including zero and unit gradients",()=>{
  const items=[[0,3,"3"],[-1,0,"-x"],[1,0,"1x+0"],[0,0,"0x"]].map(([slope,intercept,rhs])=>({
    line:{slope,intercept},question:"$y="+rhs+"$",answer:"See graph."
  }));
  assert.deepEqual(reviewSheet({items}),[]);
});
