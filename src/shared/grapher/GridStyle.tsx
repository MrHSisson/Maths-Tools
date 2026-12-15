export type GridStyle="grid"|"axes"|"sketch";
export function GridControl({value,change}:{value?:GridStyle;change:(value:GridStyle)=>void}){
  return <label>Grid style
    <select className="block rounded border p-1" value={value??"grid"} onChange={e=>change(e.target.value as GridStyle)}>
      <option value="grid">Full grid</option>
      <option value="axes">Numbered axes</option>
      <option value="sketch">Sketch axes</option>
    </select>
  </label>;
}
