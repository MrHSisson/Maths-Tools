// Teaching decisions are curated. Slide numbers, materials and comparisons are read
// from the corpus each run. A frequent layout is evidence, never a requirement.
import {lineIssues} from "../src/shared/grapher/lineLabels.ts";
import {existsSync,readFileSync,readdirSync} from "node:fs";

const examples = {
  "column-multiplication":["partitioning written algorithm regrouping column method fading","Column method, every step","Keep the calculation constant while shortening the method. Use fresh numbers when the pupil takes over."],
  "combining-ratios":["combining ratio table scale shared part whiteboards","Join the ratios","Ask which part must match. Reveal the scaling before asking for a combined ratio. Change the position of the common part later."],
  "ratio-sharing":["sharing ratio bar model known share difference misconception mixed","Who is right","Contrast two plausible readings of the given amount. Label the bar before calculating. Mix the cases once pupils can choose the first step."],
  "collecting-like-terms-practice":["algebra collecting like terms worksheet signed coefficients negative grouping practice","Writing a coefficient","Start with one kind of term. Change the sign before adding another variable. Pause at the exact worksheet range each stage has earned."],
  "expanding-single-brackets":["concrete pictorial abstract algebra bags sweets fading representation","Giving sweets away","Keep the meaning of the picture stable while introducing subtraction. Remove the picture before independent symbolic work."],
  "composite-shapes":["area composite geometry diagram shading split partition visual","Model M1","Show the split, then leave the choice of split to pupils. Keep the diagram in the same position on the worked copy."],
  "standard-form":["standard form conversion powers ten inverse","Large numbers to standard form","Separate direction of conversion from size. Reverse the process with large numbers before introducing small numbers."],
  "venn-hcf-lcm":["prime factors venn diagrams classification sorting","The parts of a Venn","Establish the regions with familiar objects before placing factors. Keep the diagram stable when support is removed."],
  "trig-modelling-1":["trigonometry modelling textbook worked example board work","Worked Example 7.7","Keep the textbook stem visible. Follow the model with board work that isolates the new decision."],
  "lp-simplex-process":["linear programming simplex algorithm decision mathematics table","The simplex rules","Track one problem across the changing tables. Attach each reveal to the decision it explains, then summarise the rules."],
};
const normal = s=>String(s??"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const stop=new Set("a an the of for at from do on with use first then lesson deck year to and in or how by into using practice questions maths worksheet".split(" "));
const tokens=s=>new Set(normal(s).split(" ").filter(w=>w.length>1&&!stop.has(w)).map(w=>w.replace(/s$/,"")));
const common=(a,b)=>[...a].filter(w=>b.has(w));
const read=path=>JSON.parse(readFileSync(path,"utf8"));
const base="src/decks/data";
export function snapshots() {
  return readdirSync(base).filter(f=>f.endsWith(".json")).map(f=>read(base+"/"+f));
}

// Optional metadata in the existing spec. Explicit CLI choices take precedence.
export function specDefaults(id) {
  if (!/^[a-z0-9-]{1,80}$/.test(id??"")) return {};
  const path="specs/decks/"+id+".md";
  if (!existsSync(path)) return {};
  return parseDefaults(readFileSync(path,"utf8"));
}

export function parseDefaults(text) {
  const route=text.match(/^<!-- teaching-order: (.+?) -->$/m)?.[1];
  const like=text.match(/^<!-- reference-deck: ([a-z0-9-]+) -->$/m)?.[1];
  return {route,like};
}

export function rank(decks,query,like,exclude) {
  const words=tokens(query);
  return decks.filter(d=>d.id!==exclude && (d.id===like || (Array.isArray(d.slides)?d.slides.length:d.slides)>=3))
    .map(d=>{
      const title=common(words,tokens([d.id,d.title,d.tool].join(" ")));
      const method=common(words,tokens(examples[d.id]?.[0]));
      const detail=common(words,tokens([d.summary,d.strand,d.pitch].join(" ")));
      const matches=[...new Set([...title,...method,...detail])];
      const score=d.id===like ? Infinity : title.length*5+method.length*3+detail.length;
      return {id:d.id,score,matches};
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,3);
}

function activity(s) {
  const els=s.els;
  const q=els.find(e=>e.kind==="questions");
  if (q) return "fixed ×"+q.items.length;
  const visual=els.find(e=>["generator","axes","quadratic","region","factorTree","grid","board","bar","ratioTable","venn","triangle","placeValue","areaModel","worksheet","numberLine","depth","inverseTrig","visualiser"].includes(e.kind));
  if (visual) return visual.kind;
  const steps=new Set(els.map(e=>e.step).filter(n=>n>0)).size;
  return [s.family,els.some(e=>e.kind==="image")?"picture":"",steps?steps+(steps===1?" reveal":" reveals"):""].filter(Boolean).join(", ");
}

function sheets(d) {
  return d.slides.flatMap((s,i)=>s.els.filter(e=>e.kind==="worksheet"&&e.pin).map(e=>{
    const type=["textbook","bookSheet","pictureSheet","vennSheet","authored"].find(k=>e[k])??"grid";
    const blocks=e.textbook?.blocks??e.bookSheet?.parts;
    const parts=blocks?.map(b=>(b.parts??b.items).length)??[e[type]?.items?.length??e.authored?.length??e.count];
    const first=e.textbook?.firstQuestion??1;
    return {slide:i+1,type,parts,first,groups:blocks?.length??0};
  }));
}

export function reference(d,query) {
  const exemplar=examples[d.id];
  const words=tokens(query);
  let centre=exemplar?d.slides.findIndex(s=>normal(s.title).includes(normal(exemplar[1]))):-1;
  if (centre<0) {
    const scores=d.slides.map(s=>common(words,tokens(s.title+" "+(s.brief??""))).length+(s.family==="teach"?1:0));
    centre=scores.indexOf(Math.max(...scores));
  }
  const start=Math.max(0,Math.min(centre-1,d.slides.length-6));
  const window=d.slides.slice(start,start+6).map((s,i)=>({number:start+i+1,title:s.title,role:activity(s)}));
  const script=["build.ts","brief.md","md"].map(ext=>"specs/decks/"+d.id+"."+ext).find(f=>existsSync(f));
  const cues=d.slides.flatMap((s,i)=>/worksheet.*questions?/i.test(s.title)?[(i+1)+" "+s.title]:[]);
  const worksheet=sheets(d);
  return {id:d.id,title:d.title,script,window,cues,principle:exemplar?.[2],sheets:worksheet};
}

const textLoad=s=>s.els.filter(e=>e.kind==="text").reduce((n,e)=>n+String(e.text??"").trim().split(/\s+/).length,0);
export function review(d,refs=[],route=[],sheet) {
  const notes=[];
  let after=0;
  for (const stage of route) {
    const index=d.slides.findIndex((s,i)=>i>=after && (s.id===stage || (normal(stage) && normal(s.title).includes(normal(stage)))));
    if (index<0) notes.push("Check the stated order. Could not find “"+stage+"” after slide "+after+".");
    else after=index+1;
  }
  const ranges=sheet ? [] : sheets(d).filter(x=>x.groups);
  const available=new Set();
  for (const s of ranges) for(let i=0;i<s.groups;i++) available.add(s.first+i);
  if (sheet?.sections) sheet.sections.forEach((_,i)=>available.add((sheet.firstQuestion??1)+i));
  const cues=[];
  const byFamily=new Map();
  for (const ref of refs) for (const slide of ref.slides) {
    if (!byFamily.has(slide.family)) byFamily.set(slide.family,[]);
    byFamily.get(slide.family).push(textLoad(slide));
  }
  for (const peers of byFamily.values()) peers.sort((a,b)=>a-b);
  d.slides.forEach((s,i)=>{
    const cue=s.title.match(/worksheet.*?questions?\s*(\d+)(?:\s*[-–—]\s*(\d+))?/i);
    if (cue) {
      const lo=Number(cue[1]),hi=Number(cue[2]??lo);
      cues.push(i+1);
      if (hi<lo || hi-lo>=available.size || !Array.from({length:hi-lo+1},(_,j)=>lo+j).every(n=>available.has(n)))
        notes.push("Slide "+(i+1)+" points to a question range missing from the supplied or pinned groups. Check the handout.");
    }
    const peers=byFamily.get(s.family)??[];
    if(peers.length>=5 && textLoad(s)>Math.max(45,peers[Math.floor(peers.length*.9)]*1.5))
      notes.push("Slide "+(i+1)+" has "+textLoad(s)+" visible text words across reveals. Check the final view against similar "+s.family+" slides.");
  });
  if(sheet && !cues.length) notes.push("Identify where pupils switch to the separate sheet and where they check their answers.");
  if (sheet) notes.push(...reviewSheet(sheet));
  return notes;
}

export function reviewSheet(sheet) {
    const notes=[];
    const prompts=new Map();
    sheet.items.forEach((q,i)=>{
      const prompt=q.question.trim().replace(/\s+/g," ");
      if (!prompt || !q.answer.trim()) notes.push("Complete worksheet item "+(i+1)+".");
      const diagram=q.diagram;
      const picture=diagram?.kind==="triangle" ? ["triangle",diagram.model.mode,diagram.model.a,diagram.model.b] : diagram;
      if(q.line)for(const warning of lineIssues(q.line,prompt,q.answer.trim()))
        notes.push("Worksheet item "+(i+1)+". "+warning);
      const key=JSON.stringify([prompt,picture,q.line && [q.line.slope,q.line.intercept,q.line.grid??"grid"],q.bars]);
      if (prompts.has(key)) notes.push("Compare repeated worksheet prompts "+prompts.get(key)+" and "+(i+1)+".");
      prompts.set(key,i+1);
    });
    return notes;
}

export function describe(ref,match) {
  return [
    "• "+ref.title+" ["+ref.id+"] — "+(match.score===Infinity?"requested":match.matches.join(", ")),
    ref.principle && "  "+ref.principle,
    "  "+ref.window.map(s=>s.number+" "+s.title+" ("+s.role+")").join(" → "),
    ref.cues.length>0 && "  Class handovers — "+ref.cues.join(" · "),
    ...ref.sheets.map(s=>"  Slide "+s.slide+" · "+s.type+" · "+s.parts.join(" + ")+" printed parts"),
    ref.script && "  "+ref.script
  ].filter(Boolean).join("\n");
}

export async function guide({query,like,draft,sheet,route=[],live,full=false}) {
  const library=live?await live.index():snapshots();
  const matches=rank(library,query,like,draft?.id);
  const missing=like && !matches.some(m=>m.id===like);
  const selected=await Promise.all(matches.slice(0,full?3:1).map(m=>live?live.read(m.id):library.find(d=>d.id===m.id)));
  if (!full) {
    const best=selected[0];
    const lines=[live?"Shared library":"Local snapshots"];
    if(route.length) lines.push("Keep this order — "+route.join(" → "));
    if (missing) lines.push("Missing reference "+like);
    if (best?.slides?.length) {
      const ref=reference(best,query);
      const first=ref.window[0].number;
      lines[0]+=" · "+ref.title+" ["+ref.id+"]"+" · slides "+first+"–"+(first+ref.window.length-1);
      lines.push(ref.principle ?? ref.window.map(s=>s.role).join(" → "));
      if (ref.script) lines.push(ref.script);
      if (ref.sheets.length) lines.push("Print · "+ref.sheets.map(s=>s.type+" "+s.parts.join("+")).join(" / "));
    } else lines.push("No close match. Use house defaults.");
    if (draft) lines.push(...review(draft,selected.filter(Boolean),route,sheet).map(note=>"Review · "+note));
    else if (sheet) lines.push(...reviewSheet(sheet).map(note=>"Review · "+note));
    return lines.join("\n");
  }
  const lines=["Teaching direction — "+query,route.length?"Keep this order — "+route.join(" → "):"",
    (live?"Shared library":"Repository snapshots")+" · "+library.length+" decks · compare methods, keep the requested sequence."];
  if(missing) lines.push("Check the reference. Missing or the same as the draft — "+like);
  selected.forEach((d,i)=>{
    if (!d?.slides?.length) {lines.push("Reference no longer available — "+matches[i].id);return;}
    lines.push(describe(reference(d,query),matches[i]));
  });
  if(!matches.length) lines.push("No close example. Use the house guide or name an example with --like.");
  if (sheet) {
    const sections=sheet.sections?.map((g,i)=>"Q"+((sheet.firstQuestion??1)+i)+" · "+((sheet.sections[i+1]?.start??sheet.items.length)-g.start)+" parts · "+(g.working?.paper??"book")+" · "+g.instruction);
    lines.push("Handout — "+sheet.title+" · "+sheet.items.length+" items",...(sections??[]));
    if (!draft) lines.push(...reviewSheet(sheet).map(n=>"  • "+n));
  }
  if(draft) {
    const notes=review(draft,selected.filter(Boolean),route,sheet);
    lines.push("Draft review · "+draft.title+" · "+draft.slides.length+" slides",
      ...notes.map(n=>"  • "+n),notes.length?"":"No flags in the limited style checks. Inspect the rendered slides and both worksheet copies.");
  }
  return lines.filter(Boolean).join("\n");
}
