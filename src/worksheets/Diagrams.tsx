import {RegionGraph} from "../shared/grapher/RegionGraph";
import {QuadraticGraph} from "../shared/grapher/QuadraticGraph";
import {TriangleModel} from "../shared/geometry/TriangleModel";
import {PlaceGrid} from "../shared/representations/PlaceGrid";
import {FactorTreeEl} from "../shared/representations/FactorTree";
import {autoTree} from "../shared/factorTree";
import {vennItemSvg} from "../shared/representations/primeVenn";
import {RowBars} from "../shared/representations/RowBars";
import type {SharingRow} from "./model";
import type { Line, Working } from "./model";
import type {Diagram} from "./model";
import {AreaModelEl} from "../shared/representations/AreaModel";
import {NumberLineEl} from "../shared/representations/NumberLine";
import {IntegerLine} from "../shared/representations/IntegerLine";
import {repeatedJumps} from "../shared/numberLine";
import {RatioTable} from "../shared/components/RatioTable";
import {profiles} from "../shared/representations/profiles";

const ticks = Array.from({length:11},(_,i)=>i-5);

export function Axes({line,answers}:{line:Line;answers:boolean}) {
  const y = (x:number) => line.slope*x+line.intercept;
  return <svg viewBox="-60 -60 120 120" className="ws-axes" role="img"
    aria-label={answers?"Line with gradient "+line.slope+" and intercept "+line.intercept:"Blank coordinate grid from minus five to five"}>
    {ticks.map(t=><g key={t}>
      {(!t || !line.grid || line.grid==="grid") && <path stroke={t?"#c0c0c0":"#222"} strokeWidth={t ? 0.25 : 0.55} d={`M-50 ${10*t}h100 M${10*t} -50v100`}/>}
      {line.grid==="axes" && <path stroke="#222" strokeWidth=".4" d={`M-1 ${10*t}h2 M${10*t} -1v2`}/>}
      {line.grid!=="sketch" && <>
        <text x={10*t} y={line.grid==="axes"?6:56} textAnchor="middle">{t}</text>
        {(t!==0 || line.grid!=="axes") && <text x={line.grid==="axes"?-2:-52} y={-10*t+1.6} textAnchor="end">{t}</text>}
      </>}
    </g>)}
    <text x="53" y="1">x</text><text x="-1" y="-54">y</text>
    {answers && <svg x="-50" y="-50" width="100" height="100" viewBox="-50 -50 100 100" overflow="hidden">
      <line x1="-50" y1={-10*y(-5)} x2="50" y2={-10*y(5)} stroke="#152e4a" strokeWidth="1"/>
      {line.grid!=="sketch" && ticks.filter(x=>Math.abs(y(x))<5 && Math.abs(x)<5).map(x=><circle key={x} cx={10*x} cy={-10*y(x)} r="1" />)}
    </svg>}
  </svg>;
}

export function Workspace({paper,height}:Working) {
  const pitch = paper==="Squared"?5:8;
  return <div aria-hidden className="ws-space" style={{height:height+"mm"}}>
    {paper!=="Blank" && <svg width="100%" height="100%">
      {Array.from({length:Math.floor(height/pitch)},(_,i)=>
        <line key={i} x1="0" x2="100%" y1={(i+1)*pitch-.15+"mm"} y2={(i+1)*pitch-.15+"mm"}/>)}
      {paper==="Squared" && Array.from({length:37},(_,i)=>
        <line key={i} y1="0" y2="100%" x1={5*i+"mm"} x2={5*i+"mm"}/>)}
    </svg>}
  </div>;
}

export function SharingBars({rows,answers}:{rows:SharingRow[];answers:boolean}) {
  return <RowBars profile="worksheet" model={{parts:[],rows}} state={answers?"complete":"structure"}/>;
}


export function WorksheetDiagram({diagram:d,answers}:{diagram:Diagram;answers:boolean}) {
  const fill=answers?"filled":"structure";
  switch(d.kind) {
    case "quadratic": return <div style={{height:"74mm"}}><QuadraticGraph model={d.model} stage={answers?2:0}/></div>;
    case "region": return <div style={{height:"74mm"}}><RegionGraph model={d.model} stage={answers?Infinity:0}/></div>;
    case "triangle": return <div style={{height:"51mm"}}><TriangleModel worksheet model={d.model} stage={answers?2:0}/></div>;
    case "placeValue": return <div style={{height:"40mm"}}><PlaceGrid model={d} stage={answers?"all":"vin"}/></div>;
    case "factorTree":
      return <div style={{height:"52mm"}}><FactorTreeEl el={{tree:autoTree(d.n)}} fill={fill} stage={0} outline/></div>;
    case "primeVenn": {
      const svg=vennItemSvg({a:d.a,b:d.b,placed:d.sharedGiven?["middle"]:[]},answers);
      return <><img style={{display:"block",width:"100%",height:"50mm",objectFit:"contain"}}
        alt={"Prime factors of "+d.a+" and "+d.b} src={"data:image/svg+xml,"+encodeURIComponent(svg)}/>
        {!answers && <div style={{display:"flex",gap:"4mm",marginTop:"2mm",flexWrap:"wrap"}}>
          {["HCF","LCM"].map(label=><span key={label} style={{flex:"1 1 26mm"}}>{label} = <span style={{display:"inline-block",width:"13mm",borderBottom:"1px solid #777"}}/></span>)}
        </div>}</>;
    }
    case "areaModel":
      return <div style={{height:"54mm"}}><AreaModelEl el={{across:d.across,down:d.down,stages:["across","down","values"]}} fill={fill} stage={0}/></div>;
    case "integerLine":
      return <IntegerLine start={d.start} change={d.change} stage={answers?1:0}/>;
    case "numberLine":
      return <div style={{height:"36mm"}}><NumberLineEl el={{w:1100,h:300,jumps:repeatedJumps(d.step,d.count)}} fill={fill} stage={0}/></div>;
    case "ratioTable": {
      const rows=[d.pair.map(String),[String(d.pair[0]*d.factor),answers?String(d.pair[1]*d.factor):""]];
      return <RatioTable scale={profiles.worksheet.tableScale} data={{headers:d.headers,rows,operations:[]}}/>;
    }
  }
}
