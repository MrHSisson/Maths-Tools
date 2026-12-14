// One small agent-facing command. No saves to the shared service or repo decks.
import {existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync} from "node:fs";
import {spawn} from "node:child_process";
import {parseArgs} from "node:util";
import {resolve} from "node:path";
import {review, reviewSheet, specDefaults, snapshots, rank} from "./deckStyle.mjs";
import {parseSheet} from "../api/_worksheet.ts";
import {lookup} from "./representations.mjs";

const help = `npm run -s lesson -- plan "topic and method" [--live] [--like ID] [--full]
npm run -s lesson -- find "representation or teaching purpose"
npm run -s lesson -- preset FILE.json | preset --live ["exact name"]
npm run -s lesson -- audit [--full]
npm run -s lesson -- check INPUT [--sheet FILE] [--route "A > B"]
npm run -s lesson -- proof INPUT [--sheet FILE] [--route "A > B"]
INPUT is a deck ID, .build.ts, .brief.md, deck JSON or worksheet JSON. Local output only.`;
const read=f=>JSON.parse(readFileSync(f,"utf8"));
const node=process.execPath;
const baseEnv={...process.env};
baseEnv.BROWSERSLIST_IGNORE_OLD_DATA="true";
if (!baseEnv.CHROMIUM_PATH && existsSync("/usr/bin/chromium")) baseEnv.CHROMIUM_PATH="/usr/bin/chromium";
let dir;
const notes=[];
const passed=[];

function run(label,exe,args,env={}) {
  return new Promise((ok,fail)=>{
    const child=spawn(exe,args,{env:{...baseEnv,...env},stdio:["ignore","pipe","pipe"]});
    let log="";
    for (const stream of [child.stdout,child.stderr]) stream.on("data",chunk=>{log+=chunk;});
    child.once("error",fail);
    child.once("close",code=>{
      writeFileSync(dir+"/"+label+".log",log);
      const lines=log.split(/\r?\n/).filter(Boolean);
      if(code!==0) {
        const reason=lines.find(l=>/PROBLEM:|^BAD|^slide \d+|Error:|^Error /.test(l))??lines.at(-1)??"see log";
        return fail(new Error(label+" failed · "+reason.slice(0,220)));
      }
      notes.push(...lines.filter(l=>/^\s*warning:/i.test(l)));
      passed.push(label);ok();
    });
  });
}

async function main() {
  const {positionals:[mode,input,...extra],values:opts}=parseArgs({allowPositionals:true,options:{
    live:{type:"boolean"},full:{type:"boolean"},like:{type:"string"},sheet:{type:"string"},route:{type:"string"},help:{type:"boolean"}
  }});

  if (opts.help || !mode) return console.log(help);
  if(mode==="preset"){
    if(extra.length||opts.sheet||opts.full||opts.like||opts.route)throw Error(help);
    const {readPreset}=await import("../src/representations/presets.ts");
    if(!opts.live){
      if(!input)throw Error(help);
      return console.log(JSON.stringify(readPreset("",readFileSync(input,"utf8")).model));
    }
    const key=process.env.DEVELOPING_TOOLS_API_KEY;
    if(!key)throw Error("Set DEVELOPING_TOOLS_API_KEY or pass an exported preset file without --live.");
    const response=await fetch("https://maths-tools-phi.vercel.app/api/presets",{
      headers:{"x-admin-key":key},redirect:"error",signal:AbortSignal.timeout(10000)
    });
    if(!response.ok||!response.headers.get("content-type")?.includes("json"))throw Error("Shared presets unavailable.");
    const rows=await response.json();
    if(!input)return console.log(rows.map(r=>JSON.stringify(r.data.title)).join("\n")||"No shared presets.");
    const row=rows.find(r=>r.data.title===input);
    if(!row)throw Error("Preset not found. List names with preset --live.");
    return console.log(JSON.stringify(readPreset(row.id,JSON.stringify(row.data)).model));
  }
  if (mode==="audit" && !input) return console.log((await import("./representationAudit.mjs")).audit(opts.full));
  if (mode==="find" && input) return console.log(lookup([input,...extra].join(" ")));
  if (!input || extra.length || !["plan","check","proof"].includes(mode)) throw new Error(help);
  if (mode==="plan") {
    if(opts.sheet||opts.route) throw new Error(help);
    const args=["scripts/deck.mjs","style",input];
    if(opts.like) args.push("--like",opts.like);
    if(opts.live) args.push("--live");
    if(opts.full) args.push("--full");
    return new Promise((ok,fail)=>{
      const child=spawn(node,args,{stdio:"inherit"});
      child.once("error",fail);
      child.once("close",code=>code===0?ok():fail(new Error("Could not load references.")));
    });
  }
  if(opts.live||opts.full) throw new Error("Use --live or --full with plan.");
  const file=existsSync(input)?resolve(input):resolve("src/decks/data",input+".json");
  if(!existsSync(file)) throw new Error("Missing input "+input);
  const json=file.endsWith(".json")?read(file):null;
  if(!json && !/\.(build\.ts|brief\.md)$/.test(file)) throw new Error(help);
  const standalone=json && !Array.isArray(json.slides);
  if(standalone && (opts.sheet || opts.route || opts.like)) throw new Error("Pass the worksheet alone or use a deck as INPUT.");
  const handout=standalone?file:opts.sheet;
  const sheet=handout?parseSheet(readFileSync(handout,"utf8")):undefined;
  mkdirSync(".deck-work",{recursive:true});
  dir=mkdtempSync(".deck-work/lesson-");
  const draft=resolve(dir,"deck.json");
  const sheetPath=resolve(dir,"sheet.json");
  if(sheet) writeFileSync(sheetPath,JSON.stringify(sheet,null,2));
  let deck;
  if (!standalone) {
    if(json) {
      writeFileSync(draft,JSON.stringify(json));
      // Validate this exact file, including editor changes, without rebuilding.
      const {createServer}=await import("vite");
      const vite=await createServer({server:{middlewareMode:true,hmr:false},logLevel:"silent"});
      try {
        const {checkDeckContent}=await vite.ssrLoadModule("/src/decks/deckChecks.ts");
        const report=await checkDeckContent(json);
        writeFileSync(dir+"/content.log",JSON.stringify(report,null,2));
        if(report.problems.length) throw new Error(report.problems[0]);
        notes.push(...report.warnings);passed.push("content");
      } finally {await vite.close();}
    } else await run("build",node,["scripts/deck.mjs","build",file,"--out",draft,"--no-push","--lesson-run"]);
    deck=read(draft);
    if(!/^[a-z0-9-]{1,80}$/.test(deck.id)) throw new Error("Invalid deck ID.");
    const defaults=specDefaults(deck.id);
    const route=(opts.route??defaults.route??"").split(">").map(x=>x.trim()).filter(Boolean);
    const corpus=snapshots();
    const like=opts.like??defaults.like;
    const match=rank(corpus,deck.title,like,deck.id)[0];
    if(like && match?.id!==like) notes.push("Check reference "+like+" against local snapshots.");
    notes.push(...review(deck,corpus.filter(d=>d.id===match?.id),route,sheet));
  } else notes.push(...reviewSheet(sheet));
  if(mode==="check") {
    if(sheet) await run("worksheet",node,["scripts/worksheet.mjs","check",sheetPath]);
  } else {
    const {createServer}=await import("vite");
    const server=await createServer({server:{host:"127.0.0.1",port:0,hmr:false},logLevel:"error"});
    try {
      await server.listen();
      const port=server.httpServer.address().port;
      const env={SMOKE_URL:"http://127.0.0.1:"+port,DECK_FILE:draft,REVIEW_OUT:resolve(dir,"slides"),REVIEW_KINDS:""};
      const stage=(name,script)=>run(name,node,["scripts/"+script+".mjs",deck.id],env);
      const jobs=[];
      if(deck) {
        const elements=deck.slides.flatMap(s=>s.els);
        jobs.push(()=>stage("layout","deckLayoutSmoke"));
        if(elements.some(e=>e.kind==="worksheet"&&e.pin)) jobs.push(()=>stage("print","deckPrintSmoke"));
        if(elements.some(e=>e.kind==="depth"||e.items?.some(q=>q.source?.kind==="depth")))
          jobs.push(()=>run("depth",node,["scripts/depthSlideAudit.mjs"],{...env,DEPTH_DECK:deck.id}));
      }
      if(sheet) jobs.push(()=>run("worksheet","python3",["scripts/worksheet-proof.py",sheetPath,dir+"/worksheet","--port",String(port)]));
      if(deck) jobs.push(()=>stage("slides","deckReview"));
      // One server, at most two concurrent browser jobs. Wait for both before closing.
      const errors=[];
      async function worker() {
        while(jobs.length && !errors.length) {
          try {await jobs.shift()();} catch(error) {errors.push(error);}
        }
      }
      await Promise.all([worker(),worker()]);
      if(errors.length) throw errors[0];
    } finally {await server.close();}
  }
  console.log([deck && deck.slides.length+" slides",sheet && sheet.items.length+" items",passed.join(" + ")+" passed"].filter(Boolean).join(" · "));
  console.log(mode==="proof"?"Inspect proofs in "+dir:"Checked without rendering · "+dir);
}
try {await main();}
catch(error) {
  console.error(error.message.slice(0,350));
  if(dir) console.error("Logs · "+dir);
  process.exitCode=1;
} finally {
  if(dir && notes.length) {
    writeFileSync(dir+"/review-notes.txt",notes.join("\n"));
    console.log(notes.length+(notes.length===1?" review note · ":" review notes · ")+notes.slice(0,2).map(x=>x.trim().slice(0,130)).join(" / "));
  }
}
