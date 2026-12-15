import {triangleDrawing,validTriangle,type TriangleSpec} from "./angles";
import {TriangleDiagram} from "./TriangleDiagram";

export const triangleDefault:TriangleSpec={mode:"interior",a:55,b:70,rotation:0};

export function TriangleModel({model,stage,worksheet=false}:{model:TriangleSpec;stage:number;worksheet?:boolean}) {
  if(!validTriangle(model)) return <span>Check the triangle angles.</span>;
  const q=triangleDrawing(model);
  const focus=stage===1?[0,1]:undefined;
  return <TriangleDiagram q={q} showAnswer={stage>=2} focus={focus} step={stage} fillBox reserveAnswer={!worksheet} includeAnswer={!worksheet}/>;
}

export function TriangleControls({model:t,change}:{model:TriangleSpec;change:(next:TriangleSpec)=>void}) {
  const iso=t.mode==="isosceles";
  const selectAngle=(key:"a"|"b",max:number,label:string)=>
    <label>{label}<select className="block rounded border p-1" value={t[key]} onChange={e=>{
      const n=Number(e.target.value);
      change(iso?{...t,a:n,b:n}:{...t,[key]:n});
    }}>{Array.from({length:max-19},(_,i)=><option key={i} value={i+20}>{i+20}°</option>)}</select></label>;
  return <div className="flex flex-wrap gap-2 items-end">
    <label>Angle type<select className="block rounded border p-1" value={t.mode} onChange={e=>{
      const mode=e.target.value as TriangleSpec["mode"];
      const a=mode==="isosceles"?Math.min(t.a,80):t.a;
      change({...t,mode,a,b:mode==="isosceles"?a:t.b});
    }}>
      <option value="interior">Interior</option><option value="isosceles">Isosceles</option><option value="exterior">Exterior</option>
    </select></label>
    {selectAngle("a",iso?80:160-t.b,iso?"Base angle":"Angle A")}
    {!iso && selectAngle("b",160-t.a,"Angle B")}
    <button type="button" className="rounded border p-1" onClick={()=>change({...t,rotation:(t.rotation+45)%360})}>Rotate 45°</button>
  </div>;
}
