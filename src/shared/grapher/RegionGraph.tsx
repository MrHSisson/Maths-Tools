import {GridControl} from "./GridStyle";
import {GraphGrid} from "./GraphGrid";
import {symbols} from "./inequality";
import {boundaryText,regionData,type Boundary,type Region} from "./region";

export function RegionControls({model,change}:{model:Region;change:(q:Region)=>void}){
  const {bounds}=model;
  return <div className="grid gap-2">
    {bounds.map((b,i)=>{
      const update=(patch:Partial<Boundary>)=>change({...model,bounds:bounds.map((v,j)=>i===j?{...v,...patch}:v)});
      return <div key={i}>
        <strong>{boundaryText(b)}</strong>
        <div className="flex gap-1 items-center">
          <select title="Gradient or vertical line" aria-label={"Gradient "+(i+1)} value={b.m}
            onChange={e=>update({m:e.target.value==="vertical"?"vertical":Number(e.target.value)})}>
            <option value="vertical">Vertical</option>
            {[-3,-2,-1,0,1,2,3].map(m=><option key={m}>{m}</option>)}
          </select>
          <select aria-label={"Sign "+(i+1)} value={b.op} onChange={e=>update({op:e.target.value as Boundary["op"]})}>
            {Object.entries(symbols).map(([op,s])=><option key={op} value={op}>{s}</option>)}
          </select>
          <select title="Intercept or x-value" aria-label={"Constant "+(i+1)} value={b.k} onChange={e=>update({k:Number(e.target.value)})}>
            {Array.from({length:11},(_,n)=><option key={n}>{n-5}</option>)}
          </select>
          {bounds.length>2 && <button aria-label={"Remove boundary "+(i+1)} className="px-2" onClick={()=>change({...model,bounds:bounds.filter((_,j)=>i!==j)})}>×</button>}
        </div>
      </div>;
    })}
    {bounds.length<4 && <button onClick={()=>change({...model,bounds:[...bounds,{m:"vertical",op:">=",k:0}]})}>+ Add boundary</button>}
    <GridControl value={model.grid} change={grid=>change({...model,grid})}/>
  </div>;
}

export function RegionGraph({model,stage,caption=false}:{model:Region;stage:number;caption?:boolean}){
  const {vertices,excluded,xStep,yStep,answer,title}=regionData(model);
  const x=(v:number)=>180+24*v/xStep,y=(v:number)=>130-11*v/yStep;
  const solved=stage>model.bounds.length;
  const coords=vertices.map(p=>x(p.x)+","+y(p.y)).join(" ");
  return <svg width="100%" height="100%" viewBox={caption?"0 -32 360 322":"0 0 360 264"}
    role="img" aria-label={title+(solved?" "+answer:"")} fontSize="11" fill="#173452" textAnchor="middle">
    {caption && <text x="180" y="-9" fontSize={Math.min(16,520/title.length)} fontWeight="600">{title}</text>}
    <GraphGrid grid={model.grid} xStep={xStep} yStep={yStep}/>
    <svg x="36" y="20" width="288" height="220" viewBox="36 20 288 220" overflow="hidden">
      {solved && vertices.length>2 && <polygon points={coords} fill="#127b70" fillOpacity=".32"/>}
      {model.bounds.slice(0,stage).map(({m,k,op},i)=>
        <line key={i} x1={m==="vertical"?x(k):36} x2={m==="vertical"?x(k):324}
          y1={m==="vertical"?20:y(k-6*xStep*m)} y2={m==="vertical"?240:y(k+6*xStep*m)}
          stroke={["#1759bc","#a43d25","#6537a1","#166456"][i]} strokeWidth="2" strokeDasharray={op.length===1?"5 4":undefined}/>)}
      {solved && vertices.length===2 && <polyline points={coords} stroke="#00826e" strokeWidth="5"/>}
      {solved && vertices.map((p,i)=>Math.abs(p.x)<6*xStep && Math.abs(p.y)<10*yStep &&
        <circle key={i} cx={x(p.x)} cy={y(p.y)} r="3.5" strokeWidth="1.7" stroke="#08574c" fill={excluded(p)?"white":"#08574c"}/>)}
    </svg>
    {caption && solved && <text x="180" y="282" fontSize="14" fontWeight="600">{answer}</text>}
  </svg>;
}
