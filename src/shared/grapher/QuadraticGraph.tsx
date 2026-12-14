import {quadraticData,type Quadratic} from "./quadratic";

export function QuadraticControls({model,change}:{model:Quadratic;change:(q:Quadratic)=>void}){
  return <div className="flex gap-2 flex-wrap">
    {(["a","b","c"] as const).map(key=>{
      const limit=key==="a"?2:key==="b"?4:5;
      return <label key={key}>{key}<select className="block rounded border p-1" value={model[key]}
        onChange={e=>change({...model,[key]:Number(e.target.value)})}>
        {Array.from({length:limit*2+1},(_,i)=>i-limit).filter(n=>key!=="a"||n!==0)
          .map(n=><option key={n}>{n}</option>)}
      </select></label>;
    })}
  </div>;
}

export function QuadraticGraph({model,stage,caption=false}:{model:Quadratic;stage:number;caption?:boolean}){
  const {equation,f,points}=quadraticData(model);
  const x=(n:number)=>180+24*n, y=(n:number)=>130-11*n;
  // A quadratic Bézier reproduces the polynomial exactly. The middle control
  // point lies at the intersection of the endpoint tangents.
  const mid=2*f(0)-(f(-6)+f(6))/2;
  return <svg width="100%" height="100%" viewBox={caption?"0 -32 360 296":"0 0 360 264"}
    role="img" aria-label={equation+[" blank axes"," key points"," graph"][Math.min(2,stage)]}
    fontSize="11" fill="#173452" textAnchor="middle">
    {caption && <text y="-9" x="180" fontSize="21" fontWeight="600">{equation}</text>}
    {Array.from({length:21},(_,i)=>i-10).map(n=><g key={n}>
      <path d={`M36 ${y(n)}h288`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n?.6:1.2}/>
      {n%2===0 && <text x="29" textAnchor="end" y={y(n)+4}>{n}</text>}
      {Math.abs(n)<=6 && <>
        <path d={`M${x(n)} 20v220`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n?.6:1.2}/>
        <text x={x(n)} y="255">{n}</text>
      </>}
    </g>)}
    <text x="337" y="133">x</text><text x="180" y="13">y</text>
    <svg x="36" y="20" width="288" height="220" viewBox="36 20 288 220" overflow="hidden">
      {stage>=2 && <path d={`M36 ${y(f(-6))} Q180 ${y(mid)} 324 ${y(f(6))}`} stroke="#1759bc" strokeWidth="2.3" fill="none"/>}
      {stage>=1 && points.map((p,i)=><circle key={i} cx={x(p.x)} cy={y(p.y)} r="3.3" stroke="white" fill="#b83c25"/>)}
    </svg>
  </svg>;
}
