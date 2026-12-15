import {GridControl} from "../shared/grapher/GridStyle";
import type {Line} from "./model";

export function LineControls({line,change}:{line:Line;change:(value:Line)=>void}){
  return <div className="flex flex-wrap gap-2">
    {(["slope","intercept"] as const).map((key,i)=>
      <label key={key}>{i?"Intercept":"Gradient"}
        <select value={line[key]} onChange={e=>change({...line,[key]:Number(e.target.value)})}>
          {Array.from({length:11-2*i},(_,j)=><option key={j}>{j-5+i}</option>)}
        </select>
      </label>)}
    <GridControl value={line.grid} change={grid=>change({...line,grid})}/>
  </div>;
}
