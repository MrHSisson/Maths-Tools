import {symbols} from "./inequality";
import {quadraticData,type Quadratic} from "./quadratic";

export function QuadraticControls({model,change}:{model:Quadratic;change:(q:Quadratic)=>void}){
  const {line,transform}=model;
  const {xStep,yStep}=quadraticData(model);
  return <div className="flex gap-2 flex-wrap">
    {!(model.inequality && line) && (["a","b","c"] as const).map(key=>{
      const limit=key==="a"?2:key==="b"?4:5;
      return <label key={key}>{key}<select className="block rounded border p-1" value={model[key]}
        onChange={e=>change({...model,[key]:Number(e.target.value)})}>
        {Array.from({length:limit*2+1},(_,i)=>i-limit).filter(n=>key!=="a"||n!==0)
          .map(n=><option key={n}>{n}</option>)}
      </select></label>;
    })}
    {!transform && <label>Inequality
      <select className="block rounded border p-1" value={model.inequality??""}
        onChange={e=>change({...model,inequality:(e.target.value||undefined) as Quadratic["inequality"]})}>
        <option value="">Off</option>
        {Object.entries(symbols).map(([op,symbol])=><option key={op} value={op}>{symbol}</option>)}
      </select>
    </label>}
    {!line && !model.inequality && <label className="w-full"><input type="checkbox" checked={!!transform}
      onChange={e=>change({...model,transform:e.target.checked?{h:2,k:0,scale:1}:undefined})}/> Transform graph</label>}
    {transform && (["h","k","scale"] as const).map(key=>{
      const limit=key==="h"?4:5;
      const values=key==="scale"?[-2,-1,0.5,1,2]:Array.from({length:2*limit+1},(_,i)=>i-limit);
      return <label key={key}>{{h:"Shift right",k:"Shift up",scale:"Multiply y by"}[key]}
        <select className="block rounded border p-1" value={transform[key]}
          onChange={e=>change({...model,transform:{...transform,[key]:Number(e.target.value)}})}>
          {values.map(n=><option key={n}>{n}</option>)}
        </select>
      </label>;
    })}
    {!transform && <label className="w-full"><input type="checkbox" checked={!!line} onChange={e=>
      change({...model,line:e.target.checked?{m:1,k:1}:undefined})}/> {model.inequality?"Linear inequality":"Add straight line"}</label>}
    {line && (["m","k"] as const).map(key=>{
      const limit=key==="m"?3:5;
      return <label key={key}>{key==="m"?"Gradient":"Intercept"}
        <select className="block rounded border p-1" value={line[key]}
          onChange={e=>change({...model,line:{...line,[key]:Number(e.target.value)}})}>
          {Array.from({length:limit*2+1},(_,i)=><option key={i}>{i-limit}</option>)}
        </select>
      </label>;
    })}
    <div className="flex flex-wrap gap-2 w-full">
      {(["xStep","yStep"] as const).map(key=><label key={key}>{key==="xStep"?"x scale":"y scale"}
        <select className="block rounded border p-1" value={model[key]??1}
          onChange={e=>change({...model,[key]:Number(e.target.value)})}>
          {(key==="xStep"?[0.5,1,2]:[0.5,1,2,5]).map(n=><option key={n}>{n}</option>)}
        </select>
      </label>)}
    </div>
    {(xStep!==(model.xStep??1)||yStep!==(model.yStep??1)) &&
      <small>Grid expanded to keep key points visible. x step {xStep}, y step {yStep}.</small>}
  </div>;
}

export function QuadraticGraph({model,stage,caption=false}:{model:Quadratic;stage:number;caption?:boolean}){
  const {region,comparison,vertex,equation,f,points,linear,crossings,solution,xStep,yStep}=quadraticData(model);
  const x=(n:number)=>180+24*n/xStep, y=(n:number)=>130-11*n/yStep;
  // A quadratic Bézier reproduces the polynomial exactly. The middle control
  // point lies at the intersection of the endpoint tangents.
  const bound=6*xStep;
  function path(fn:(x:number)=>number){
    const mid=2*fn(0)-(fn(-bound)+fn(bound))/2;
    return `M36 ${y(fn(-bound))} Q180 ${y(mid)} 324 ${y(fn(bound))}`;
  }
  const {line}=model;
  const title=region?region.title:comparison?equation.replace("y =","f(x) =")+"    →    "+comparison.target:line?equation+"   and   "+linear:equation;
  const phases=region?[" question"," boundary"," "+region.answer]:comparison?[" original graph"," new turning point"," transformed graph"]:line?[" blank axes"," both graphs"," "+solution]:[" blank axes"," key points"," graph"];
  return <svg width="100%" height="100%" viewBox={caption?(line||region?"0 -32 360 322":"0 -32 360 296"):"0 0 360 264"}
    role="img" aria-label={title+phases[Math.min(2,stage)]}
    fontSize="11" fill="#173452" textAnchor="middle">
    {caption && <text y="-9" x="180" fontSize={comparison?13:line?16:21} fontWeight="600">{title}</text>}
    {Array.from({length:21},(_,i)=>i-10).map(n=><g key={n}>
      <path d={`M36 ${y(n*yStep)}h288`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n ? .6 : 1.2}/>
      {n%2===0 && <text x="29" textAnchor="end" y={y(n*yStep)+4}>{n*yStep}</text>}
      {Math.abs(n)<=6 && <>
        <path d={`M${x(n*xStep)} 20v220`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n ? .6 : 1.2}/>
        <text x={x(n*xStep)} y="255">{n*xStep}</text>
      </>}
    </g>)}
    <text x="337" y="133">x</text><text x="180" y="13">y</text>
    <svg x="36" y="20" width="288" height="220" viewBox="36 20 288 220" overflow="hidden">
      {region?.kind==="linear" && line && stage>=1 && <>
        {stage>=2 && <path d={`M36 ${y(line.k-line.m*bound)} L324 ${y(line.k+line.m*bound)} V${region.above?20:240} H36Z`}
          fill="#147b72" fillOpacity=".25"/>}
        <line x1="36" y1={y(line.k-line.m*bound)} x2="324" y2={y(line.k+line.m*bound)}
          stroke="#1759bc" strokeWidth="2.3" strokeDasharray={region.strict?"6 4":undefined}/>
      </>}
      {region?.kind==="quadratic" && <>
        {stage>=2 && region.bands.map(({from,to},i)=>{
          const start=x(Math.max(-bound,from)),end=x(Math.min(bound,to));
          return <rect key={i} x={start} width={end-start} y="20" height="220" fill="#147b72" fillOpacity=".25"/>;
        })}
        <path d={path(f)} stroke="#1759bc" strokeWidth="2.3" fill="none"/>
        {stage>=1 && region.roots.map(root=><g key={root}>
          {stage>=2 && <line x1={x(root)} x2={x(root)} y1="20" y2="240" stroke="#09584e"
            strokeDasharray={region.strict?"4 3":undefined}/>}
          <circle cx={x(root)} cy={y(0)} r="3.8" fill={region.strict?"white":"#09584e"} stroke="#09584e" strokeWidth="1.8"/>
        </g>)}
      </>}
      {!region && <>
      {comparison && <>
        <path d={path(f)} stroke="#52677e" strokeWidth="1.9" strokeDasharray="5 3" fill="none"/>
        {stage>=1 && <circle cx={x(vertex.x)} cy={y(vertex.y)} r="3" fill="#52677e"/>}
      </>}
      {stage>=(line?1:2) && <path d={path(comparison?.fn??f)} stroke="#1759bc" strokeWidth="2.3" fill="none"/>}
      {line && stage>=1 && <line x1="36" y1={y(line.k-line.m*bound)} x2="324" y2={y(line.k+line.m*bound)} stroke="#08775b" strokeWidth="2" strokeDasharray="6 3"/>}
      {stage>=(line?2:1) && (comparison?[comparison]:line?crossings:points).map((p,i)=><circle key={i} cx={x(p.x)} cy={y(p.y)} r="3.3" stroke="white" fill="#b83c25"/>)}
      </>}
    </svg>
    {caption && (line||region) && stage>=2 && <text x="180" y="282" fontSize={region?13:14} fontWeight="600">{region?region.answer:solution}</text>}
  </svg>;
}
