// Search by teaching purpose. Keep the actual slide constructors in builder.ts.
import {snapshots} from "./deckStyle.mjs";
export const routes=[
  ["bar","fraction bar model percentages proportion split equivalent","S.bar","shared/barModel.ts"],
  ["sharing","sharing in a ratio bar model known share difference","Q.share, Q.known, Q.diff","tools/Proportion/ratioSharing.ts","node scripts/worksheet.mjs bars DECK.json [SLIDE_ID] > new-sheet.json"],
  ["ratioTable","ratio table scaling currency conversion recipes speed distance time","S.ratioTable","shared/ratioTable.ts","node scripts/worksheet.mjs diagrams (ratioTable)"],
  ["numberLine","number line forward jumps repeated addition multiples","S.numberLine","shared/representations/NumberLine.tsx","node scripts/worksheet.mjs diagrams (numberLine)"],
  ["integerLine","integer signed jump negative numbers addition subtraction backward jumps crossing zero number line","S.integerLine","shared/representations/IntegerLine.tsx","node scripts/worksheet.mjs integers"],
  ["areaModel","area model multiplication partitioning expanding brackets completing square","S.areaModel","shared/representations/AreaModel.tsx","node scripts/worksheet.mjs diagrams (areaModel)"],
  ["factorTree","prime factor tiles tree decomposition factorisation","S.factorTree","shared/representations/FactorTree.tsx","node scripts/worksheet.mjs primes"],
  ["venn","venn diagram hcf lcm highest common factor lowest common multiple","S.venn, S.vennBuild","decks/Venn.tsx","S.vennSheet (deck print) or node scripts/worksheet.mjs primes"],
  ["numberGrid","number grid sieve eratosthenes prime numbers","S.numberGrid","decks/NumberGrid.tsx"],
  ["inverseTrig","inverse trigonometry sine cosine tangent","S.inverseTrig","decks/InverseTrig.tsx"],
  ["rectilinear","compound composite shapes perimeter area missing lengths","Q.rectilinear","decks/rectilinear.ts","S.pictureSheet (deck print)"],
  ["tiles","algebra tiles collecting like terms equations factorising",null,"tools/Interactive/AlgebraTiles.tsx"],
  ["counters","negative counters directed numbers integer addition subtraction zero pairs",null,"shared/components/Counters.tsx"],
  ["quadratic","quadratic graph parabola inequality inequalities shading regions transformations translations reflections stretches intersections simultaneous equations roots turning point sketch","S.quadratic","shared/grapher/QuadraticGraph.tsx","node scripts/worksheet.mjs quadratics"],
  ["region","overlapping inequalities common feasible region linear programming shading","S.region","shared/grapher/RegionGraph.tsx","node scripts/worksheet.mjs regions"],
  ["triangle","triangle triangles angles interior exterior isosceles equal sides right angle missing","S.triangle","shared/geometry/TriangleModel.tsx","node scripts/worksheet.mjs triangles"],
  ["placeValue","place value table powers ten decimals 10 100 1000","S.placeValue","shared/representations/PlaceGrid.tsx","node scripts/worksheet.mjs place"],
  ["axes","straight line graph gradient intercept coordinate grid plotting","S.axes","shared/grapher/LineGraph.tsx","node scripts/worksheet.mjs mixed > new-sheet.json"],
];
const words=s=>s.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>1 && !["the","in","of","and","for","with"].includes(w));
export function findRoutes(query) {
  const keys=new Set(words(query));
  return routes.map(row=>{
    const terms=new Set(words(row[0]+" "+row[1]));
    const score=[...keys].reduce((n,k)=>n+Number(terms.has(k)),0);
    return {row,score};
  }).filter(m=>m.score).sort((a,b)=>b.score-a.score).map(m=>m.row);
}
export function lookup(query) {
  if(query==="list") return routes.map(r=>r[0]).join(", ");
  const matches=findRoutes(query);
  if(!matches.length) return "No indexed match. Check docs/reference/pictures.md before creating a renderer.";
  const library=snapshots();
  return matches.slice(0,2).map(([id,,builder,path,print])=>{
    const examples=library.flatMap(d=>d.slides.filter(s=>s.els.some(e=>(e.kind==="numberLine" ? id===(e.signed?"integerLine":"numberLine") : e.kind===id) ||
      (id==="sharing" && e.kind==="questions" && e.items.some(q=>q.tool==="ratio-sharing")) ||
      (id==="rectilinear" && e.items?.some(q=>q.rectilinear)))).map(s=>d.id+" / "+s.id));
    return [id+" · "+(builder??"No indexed slide builder")+" · src/"+path,
      examples.length && examples.length+" matching slides · "+examples[0],print && "Print · "+print].filter(Boolean).join("\n");
  }).join("\n");
}
