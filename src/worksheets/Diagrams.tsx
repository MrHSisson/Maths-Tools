import {RegionGraph} from "../shared/grapher/RegionGraph";
import {QuadraticGraph} from "../shared/grapher/QuadraticGraph";
import {TriangleModel} from "../shared/geometry/TriangleModel";
import {PlaceGrid} from "../shared/representations/PlaceGrid";
import {FactorTreeEl} from "../shared/representations/FactorTree";
import {autoTree} from "../shared/factorTree";
import {vennItemSvg} from "../shared/representations/primeVenn";
import {RowBars} from "../shared/representations/RowBars";
import type {SharingRow} from "./model";
import type { Working } from "./model";
import type {Diagram} from "./model";
import {AreaModelEl} from "../shared/representations/AreaModel";
import {NumberLineEl} from "../shared/representations/NumberLine";
import {IntegerLine} from "../shared/representations/IntegerLine";
import {repeatedJumps} from "../shared/numberLine";
import {RatioTable} from "../shared/components/RatioTable";
import {profiles} from "../shared/representations/profiles";

export {Axes} from "../shared/grapher/LineGraph";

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
