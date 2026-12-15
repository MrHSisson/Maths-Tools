import type {Line} from "../../../api/_worksheet";
import {lineLabels} from "./lineLabels";
const ticks = Array.from({length:11},(_,i)=>i-5);

export function Axes({line,answers,slide=false}:{line:Line;answers:boolean;slide?:boolean}) {
  const y = (x:number) => line.slope*x+line.intercept;
  return <svg viewBox={slide?"-60 -73 120 133":"-60 -60 120 120"} className={slide?undefined:"ws-axes"} style={slide?{width:"100%",height:"100%",fontSize:4.6}:undefined} role="img"
    aria-label={answers?"Line with gradient "+line.slope+" and intercept "+line.intercept:"Blank coordinate grid from minus five to five"}>
    {slide && <text x="0" y="-62" textAnchor="middle" fontSize={8} fontWeight="600">{lineLabels(line).question.slice(1,-1)}</text>}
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
