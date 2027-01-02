import WorkedPage from "./WorkedPage";
import NetworkPicture from "./NetworkPicture";
import { WORKED } from "./networkWorked";
import type { WorkedProps } from "./workedTypes";

export default function NetworkWorkedPage({ areaId, ...page }: WorkedProps) {
  return <WorkedPage {...page} cases={WORKED[areaId]} Picture={NetworkPicture} />;
}
