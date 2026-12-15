// Node 22.18+ runs the same TypeScript model used in the browser.
import { readFileSync } from "node:fs";
import { triangleSample, placeSample, primeSample, withDiagram, diagramSample, sharingSheet, parseSheet, sample, pages, mixedSample, textbookSample } from "../src/worksheets/model.ts";
import katex from "katex";
const [action, file] = process.argv.slice(2);
if(action==="regions") {
  const items=[[[1,">=",-2],[-1,"<=",2]],[[0,">",0],[1,"<=",3],[-1,"<=",3]],[["vertical",">",-2],["vertical","<=",2],[0,">=",0],[0,"<",4]],[[0,">=",1],[0,"<",1]]].map(rows=>
    withDiagram({question:"",answer:""},{kind:"region",model:{bounds:rows.map(([m,op,k])=>({m,op,k}))}}));
  console.log(JSON.stringify({...diagramSample(),title:"Overlapping inequalities",instruction:"",items,
    sections:[{start:0,columns:2,instruction:"Draw the boundaries. Shade the common region if one exists."}]},null,2));
} else if(action==="inequalities") {
  const items=[{line:{m:1,k:2},inequality:">"},{line:{m:-1,k:2},inequality:"<="},
    {inequality:"<"},{inequality:">="}].map(options=>
      withDiagram({question:"",answer:""},{kind:"quadratic",model:{a:1,b:0,c:-4,...options}}));
  console.log(JSON.stringify({...diagramSample(),title:"Graphical inequalities",instruction:"",items,
    sections:[{start:0,columns:2,instruction:"Draw each boundary and shade the solution region."},
      {start:2,columns:2,instruction:"Use the curve to find the values of x that satisfy each inequality."}]},null,2));
} else if(action==="transformations") {
  const items=[[2,0,1],[0,-3,1],[0,0,-1],[-2,1,2]].map(([h,k,scale])=>
    withDiagram({question:"",answer:""},{kind:"quadratic",model:{a:1,b:0,c:0,transform:{h,k,scale}}}));
  console.log(JSON.stringify({...diagramSample(),title:"Transforming quadratic graphs",instruction:"",items,
    sections:[{start:0,columns:2,instruction:"The dashed graph shows y = f(x). Mark each new turning point."}]},null,2));
} else if(action==="intersections") {
  const items=[2,0,-1,1].map(k=>withDiagram({question:"",answer:""},{kind:"quadratic",model:{a:1,b:0,c:0,line:{m:k===0?0:1,k}}}));
  console.log(JSON.stringify({...diagramSample(),title:"Graphical simultaneous equations",instruction:"",items,
    sections:[{start:0,columns:2,instruction:"Sketch both graphs. How many solutions are there in each case?"}]},null,2));
} else if(action==="quadratics") {
  const items=[[1,-2,-3],[1,4,4],[-1,2,3],[-2,0,4]].map(([a,b,c])=>
    withDiagram({question:"",answer:""},{kind:"quadratic",model:{a,b,c}}));
  console.log(JSON.stringify({...diagramSample(),title:"Quadratic graphs",instruction:"",items,
    sections:[{start:0,columns:2,instruction:"Mark the turning point and any intercepts."}]},null,2));
} else if(action==="triangles") {
  console.log(JSON.stringify(triangleSample(),null,2));
} else if(action==="place") {
  console.log(JSON.stringify(placeSample(),null,2));
} else if(action==="primes") {
  console.log(JSON.stringify(primeSample(),null,2));
} else if (action==="integers") {
  const items=[[3,-7],[-4,6],[-2,-5],[6,-6],[-8,5]].map(([start,change])=>
    withDiagram({question:"",answer:""},{kind:"integerLine",start,change}));
  console.log(JSON.stringify({...diagramSample(),title:"Adding and subtracting integers",instruction:"Mark the landing point and write the result.",
    sections:[{start:0,columns:1,instruction:"Draw each jump."}],items},null,2));
} else if (action==="diagrams") {
  console.log(JSON.stringify(diagramSample(),null,2));
} else if (action==="bars" && file) {
  const sheet=sharingSheet(JSON.parse(readFileSync(file,"utf8")),process.argv[4]);
  if(!sheet.items.length) {console.error("No complete sharing models found."); process.exitCode=1;}
  else console.log(JSON.stringify(parseSheet(JSON.stringify(sheet)),null,2));
} else if (action === "mixed") {
  console.log(JSON.stringify(mixedSample(),null,2));
} else if (action === "textbook") {
  console.log(JSON.stringify(textbookSample(),null,2));
} else if (action === "sample") {
  console.log(JSON.stringify(sample("Two-step equations", 2, 5, "Lined", 10), null, 2));
} else if (action === "check" && file) {
  const sheet = parseSheet(readFileSync(file, "utf8"));
  function check(text, label) {
    if (!text.trim()) throw Error(label + " is empty");
    const parts = text.split("$");
    if (parts.length % 2 === 0) throw Error(label + " has unmatched maths delimiters");
    for (let i = 1; i < parts.length; i += 2) {
      if (!parts[i].trim()) throw Error(label + " contains empty maths");
      katex.renderToString(parts[i], {throwOnError:true});
    }
  }
  check(sheet.title, "Title");
  if (sheet.instruction) check(sheet.instruction, "Instructions");
  sheet.sections?.forEach((g,i,sections)=>{
    const single=(sections[i+1]?.start ?? sheet.items.length)===g.start+1;
    if (!single || g.instruction.trim()) check(g.instruction,"Section "+(i+1));
  });
  sheet.items.forEach(({question,answer}, i) => {
    check(question, "Question " + (i+1));
    check(answer, "Answer " + (i+1));
  });
  console.log(sheet.items.length + " pairs, " + (sheet.sections ? sheet.sections.length+" sections. Check pagination in Studio." : "at least "+pages(sheet).length+" A4 page(s) per copy. Run the proof for measured pagination."));
} else {
  console.error("Use worksheet.mjs regions, inequalities, transformations, intersections, quadratics, triangles, place, primes, integers, diagrams, bars DECK.json [SLIDE_ID], sample, textbook, mixed or check FILE.json");
  process.exitCode = 1;
}
