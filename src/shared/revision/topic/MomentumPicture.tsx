// The picture on a Momentum worked page: a mechanics scene, fitted to the card.
import { MechDiagram } from "../../mechanics";
import type { MomentumPic } from "./momentumWorked";
import type { PictureProps } from "./workedTypes";

export default function MomentumPicture({ step, picked, phone }: PictureProps<MomentumPic>) {
  const scene = picked?.picture ?? step.picture;
  return (
    <>
      <div className={`[&>svg]:!h-full ${phone ? "h-[230px]" : "min-h-0 flex-1 p-2"}`}>{scene && <MechDiagram scene={scene} />}</div>
      <p className={`px-3 pb-2 text-center font-semibold text-slate-900 ${phone ? "text-sm" : "min-h-[2rem] text-base"}`} aria-live="polite">{picked && `${picked.name}: ${picked.value}`}</p>
    </>
  );
}
