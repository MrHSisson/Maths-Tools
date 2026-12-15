import { rowsBarNatural, type BarModelData } from "../barModel";
import { BarModel } from "../components/BarModel";
import { FitWidth } from "../components/FitWidth";
import { profiles, type Profile } from "./profiles";

export function RowBars({model, profile, state = "complete"}:{
  model:BarModelData; profile:Profile; state?:"structure"|"complete";
}) {
  // Omit hidden labels entirely, including totals, braces and colour hints.
  const data = state==="structure"
    ? {parts:[], rows:model.rows?.map(({name,units})=>({name,units}))}
    : model;
  const size = profiles[profile].barSize;
  const natural = rowsBarNatural(data,size);
  const w = Math.ceil(natural.w)+8, h = Math.ceil(natural.h)+8;
  return <FitWidth w={w} h={h}><BarModel data={data} width={w} height={h} size={size}/></FitWidth>;
}
