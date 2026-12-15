import {RegionControls} from "../shared/grapher/RegionGraph";
import {QuadraticControls} from "../shared/grapher/QuadraticGraph";
import {TriangleControls} from "../shared/geometry/TriangleModel";
import {PlaceControls} from "../shared/representations/PlaceGrid";
import type {Diagram} from "./model";

export default function DiagramControls({diagram:d,change}:{diagram:Diagram;change:(next:Diagram)=>void}) {
  const number=(label:string,value:number,max:number,set:(n:number)=>void)=>
    <label key={label}>{label}<select value={value} onChange={e=>set(Number(e.target.value))}>
      {Array.from({length:max},(_,i)=><option key={i}>{i+1}</option>)}
    </select></label>;
  const factor=(label:string,value:number,set:(n:number)=>void)=>
    <label>{label}<select value={value} onChange={e=>set(Number(e.target.value))}>
      {Array.from({length:119},(_,i)=><option key={i}>{i+2}</option>)}
    </select></label>;
  return <div className="flex flex-wrap gap-2">
    {d.kind==="quadratic" && <QuadraticControls model={d.model} change={model=>change({kind:"quadratic",model})}/>}
    {d.kind==="region" && <RegionControls model={d.model} change={model=>change({kind:"region",model})}/>}
    {d.kind==="triangle" && <TriangleControls model={d.model} change={model=>change({kind:"triangle",model})}/>}
    {d.kind==="placeValue" && <PlaceControls model={d} change={next=>change({kind:"placeValue",...next})}/>}
    {d.kind==="factorTree" && factor("Number",d.n,n=>change({...d,n}))}
    {d.kind==="primeVenn" && <>
      {factor("Left",d.a,a=>change({...d,a}))}
      {factor("Right",d.b,b=>change({...d,b}))}
      <label><input type="checkbox" checked={!!d.sharedGiven} onChange={e=>change({...d,sharedGiven:e.target.checked})}/>Give shared factors</label>
    </>}
    {d.kind==="integerLine" && (["start","change"] as const).map(k=>{
      const limit=k==="start"?20:12;
      return <label key={k}>{k==="start"?"Start":"Change"}<select value={d[k]} onChange={e=>change({...d,[k]:Number(e.target.value)})}>
        {Array.from({length:limit*2+1},(_,i)=><option key={i}>{i-limit}</option>)}
      </select></label>;
    })}
    {d.kind==="numberLine" && <>
      {number("Jump size",d.step,20,step=>change({...d,step}))}
      {number("Jumps",d.count,10,count=>change({...d,count}))}
    </>}
    {d.kind==="areaModel" && (["across","down"] as const).map(axis=>
      <div key={axis} className="flex gap-1 flex-wrap items-end">
        {d[axis].map((v,i)=>number((axis==="across"?"Top ":"Side ")+(i+1),v,99,
          n=>change({...d,[axis]:d[axis].map((p,j)=>j===i?n:p)})))}
        {d[axis].length<4 && <button aria-label={"Add part "+axis} onClick={()=>change({...d,[axis]:[...d[axis],1]})}>+</button>}
        {d[axis].length>1 && d.across.length+d.down.length>3 &&
          <button aria-label={"Remove part "+axis} onClick={()=>change({...d,[axis]:d[axis].slice(0,-1)})}>−</button>}
      </div>)}
    {d.kind==="ratioTable" && <>
      {number("Left",d.pair[0],99,n=>change({...d,pair:[n,d.pair[1]]}))}
      {number("Right",d.pair[1],99,n=>change({...d,pair:[d.pair[0],n]}))}
      {number("Scale",d.factor,20,factor=>change({...d,factor}))}
    </>}
  </div>;
}
