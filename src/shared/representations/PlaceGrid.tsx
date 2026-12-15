import {PlaceValueSvg} from "../components/PlaceValueTable";
import {shiftResult,validShift,type PlaceShift} from "../placeShift";
import {powerGrid,type GridStage} from "../placeValue";

export function PlaceGrid({model,stage,title=false}:{model:PlaceShift;stage:GridStage;title?:boolean}) {
  if(!validShift(model)) return <span>Check the place value inputs.</span>;
  const {answer,expression}=shiftResult(model);
  const [whole,fraction=""]=model.value.split(".");
  // Keep the grid unchanged as the solution appears. Leave room for the full movement.
  const cols=Math.max(4,whole.length,whole.length+model.power);
  const decimals=Math.max(3,fraction.length,fraction.length-model.power);
  const data=powerGrid(cols,decimals,model.value,answer,model.power,stage);
  return <PlaceValueSvg data={data} title={title?expression:undefined} fill/>;
}

export function PlaceControls({model,change}:{model:PlaceShift;change:(next:PlaceShift)=>void}) {
  return <div className="flex flex-wrap items-end gap-2">
    <label>Number<input key={model.value} className="block w-24 rounded border p-1" inputMode="decimal"
      defaultValue={model.value} onKeyDown={e=>{
        if(e.key==="Enter"){e.preventDefault();e.currentTarget.blur();}
        if(e.key==="Escape"){e.currentTarget.value=model.value;e.currentTarget.blur();}
      }} onBlur={e=>{
        const value=e.currentTarget.value.trim();
        if(validShift({...model,value})) change({value,power:model.power});
        else e.currentTarget.value=model.value;
      }}/></label>
    <label>Operation<select className="block rounded border p-1" value={model.power}
      onChange={e=>change({value:model.value,power:Number(e.target.value)})}>
      {[1,2,3,-1,-2,-3].map(n=><option key={n} value={n}>{n>0?"×":"÷"} {10**Math.abs(n)}</option>)}
    </select></label>
  </div>;
}
