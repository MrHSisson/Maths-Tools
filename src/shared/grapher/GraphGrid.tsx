export function GraphGrid({xStep,yStep}:{xStep:number;yStep:number}){
  const x=(n:number)=>180+24*n/xStep, y=(n:number)=>130-11*n/yStep;
  return <>
    {Array.from({length:21},(_,i)=>i-10).map(n=><g key={n}>
      <path d={`M36 ${y(n*yStep)}h288`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n ? .6 : 1.2}/>
      {n%2===0 && <text x="29" textAnchor="end" y={y(n*yStep)+4}>{n*yStep}</text>}
      {Math.abs(n)<=6 && <>
        <path d={`M${x(n*xStep)} 20v220`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n ? .6 : 1.2}/>
        <text x={x(n*xStep)} y="255">{n*xStep}</text>
      </>}
    </g>)}
    <text x="337" y="133">x</text><text x="180" y="13">y</text>
  </>;
}
