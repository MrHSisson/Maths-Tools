import {FitWidth} from "../shared/components/FitWidth";
import {BarModel} from "../shared/components/BarModel";
import {rowsBarNatural} from "../shared/barModel";
import type {SharingRow} from "./model";

import type { Line, Working } from "./model";

const ticks = Array.from({length:11},(_,i)=>i-5);

export function Axes({line,answers}:{line:Line;answers:boolean}) {
  const y = (x:number) => line.slope*x+line.intercept;
  return <svg viewBox="-60 -60 120 120" className="ws-axes" role="img"
    aria-label={answers?"Line with gradient "+line.slope+" and intercept "+line.intercept:"Blank coordinate grid from minus five to five"}>
    {ticks.map(t=><g key={t}>
      <path stroke={t?"#c0c0c0":"#222"} strokeWidth={t ? 0.25 : 0.55} d={`M-50 ${10*t}h100 M${10*t} -50v100`}/>
      <text x={10*t} y={56} textAnchor="middle">{t}</text>
      <text x={-52} y={-10*t+1.6} textAnchor="end">{t}</text>
    </g>)}
    <text x="53" y="1">x</text><text x="-1" y="-54">y</text>
    {answers && <svg x="-50" y="-50" width="100" height="100" viewBox="-50 -50 100 100" overflow="hidden">
      <line x1="-50" y1={-10*y(-5)} x2="50" y2={-10*y(5)} stroke="#152e4a" strokeWidth="1"/>
      {ticks.filter(x=>Math.abs(y(x))<5 && Math.abs(x)<5).map(x=><circle key={x} cx={10*x} cy={-10*y(x)} r="1" />)}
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
  const data={parts:[],rows:answers?rows:rows.map(({name,units})=>({name,units}))};
  const size=16;
  const natural=rowsBarNatural(data,size);
  const w=Math.ceil(natural.w)+8, h=Math.ceil(natural.h)+8;
  return <FitWidth w={w} h={h}><BarModel data={data} width={w} height={h} size={size}/></FitWidth>;
}
