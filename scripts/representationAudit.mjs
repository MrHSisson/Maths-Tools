// Source references are migration leads. Count a module once per family, even if
// it references multiple stages. Keep full paths out of the normal agent response.
import {readFileSync,readdirSync} from "node:fs";
import {routes} from "./representations.mjs";

const patterns={
  quadratic:/QuadraticGraph|quadraticData/,
  region:/RegionGraph|regionData/,
  triangle:/[tT]riangle|AngleDrawing/,
  bar:/\b(?:BarModel|RowBars|FractionBar|barModel|barSlide|fracBar)\b/,
  sharing:/\b(?:sharingRowsOf|SharingBars|shareQuestion|sharingSheet|buildSharing|ratioSharing)\b/,
  areaModel:/\b(?:areaModel|AreaModel\w*|areaProduct|areaCells)\b/,
  integerLine:/[iI]ntegerLine|IntegerAddSub/,
  numberLine:/\b(?:\w*NumberLine\w*|numberLine\w*|repeatedJumps)\b/,
  ratioTable:/\b(?:RatioTable\w*|ratioTable\w*|rStepBuild|rStepSolve)\b/,
  factorTree:/factorTree|FactorTree/, venn:/[vV]enn/, numberGrid:/[nN]umberGrid/,
  inverseTrig:/[iI]nverseTrig/,rectilinear:/[rR]ectilinear/,tiles:/[aA]lgebraTiles/,
  counters:/\b(?:Counters|counters|counterModel)\b/,placeValue:/[pP]laceValue/,axes:/\b(?:Axes|withLine|CoordinateGrid)\b/,
};

export function audit(full=false) {
  const roots=["tools","decks","worksheets","shared"];
  const rows=[...routes.map(([id])=>id),"otherSVG"];
  const matches=Object.fromEntries(rows.map(id=>[id,[]]));
  let count=0;
  for(const root of roots) {
    const base="src/"+root;
    for(const name of readdirSync(base,{recursive:true}).sort()) {
      if(!/\.tsx?$/.test(name)) continue;
      count++;
      const source=readFileSync(base+"/"+name,"utf8");
      const ids=Object.keys(patterns).filter(id=>patterns[id].test(name+" "+source));
      if(!ids.length && /<svg\b/.test(source)) ids.push("otherSVG");
      for(const id of ids) matches[id].push(root+"/"+name);
    }
  }
  if(full) return JSON.stringify({modules:count,matches},null,2);
  return ["Source matches in "+count+" modules · "+roots.join(" / "),...rows.map(id=>
    id+" · "+roots.map(root=>matches[id].filter(path=>path.startsWith(root+"/")).length).join(" / ")
  )].join("\n");
}
