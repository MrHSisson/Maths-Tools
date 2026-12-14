export function GraphGrid({xStep,yStep,grid="grid"}:{xStep:number;yStep:number;grid?:import("./GridStyle").GridStyle}){
  const x=(n:number)=>180+24*n/xStep, y=(n:number)=>130-11*n/yStep;
  return <>
    {Array.from({length:21},(_,i)=>i-10).map(n=><g key={n}>
      {(grid==="grid" || !n) && <path d={`M36 ${y(n*yStep)}h288`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n ? .6 : 1.2}/>}
      {grid==="axes" && <path stroke="#25374d" d={`M177 ${y(n*yStep)}h6`}/>}
      {grid!=="sketch" && (grid!=="axes" || n!==0) && n%2===0 && <text x={grid==="axes"?173:29} textAnchor="end" y={y(n*yStep)+4}>{n*yStep}</text>}
      {Math.abs(n)<=6 && <>
        {(grid==="grid" || !n) && <path d={`M${x(n*xStep)} 20v220`} stroke={n?"#cad3dd":"#25374d"} strokeWidth={n ? .6 : 1.2}/>}
        {grid!=="sketch" && <text x={x(n*xStep)} y={grid==="axes"?145:255}>{n*xStep}</text>}
        {grid==="axes" && <path stroke="#25374d" d={`M${x(n*xStep)} 127v6`}/>}
      </>}
    </g>)}
    <text x="337" y="133">x</text><text x="180" y="13">y</text>
  </>;
}
