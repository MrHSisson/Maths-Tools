import WorkedPage from "./WorkedPage";
import MomentumPicture from "./MomentumPicture";
import { WORKED } from "./momentumWorked";
import type { WorkedProps } from "./workedTypes";

export default function MomentumWorkedPage({ areaId, ...page }: WorkedProps) {
  return <WorkedPage {...page} cases={WORKED[areaId]} Picture={MomentumPicture} />;
}
