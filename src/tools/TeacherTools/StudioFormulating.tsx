import StudioSkill from "../../shared/studio/StudioSkill";
import { condenseLpWorking } from "../../shared/decision/lpCondense";
import { formulatingProps } from "../Decision/FormulatingLP";

// Studio Formulating — Formulating Linear Programmes (the Decision tool of the same name) shown in the Studio design instead of DecisionShell. Same generator, same working, same Question Options; only the
// page around them changes. Developing-tools mode only. When this is liked the real route (/lp-formulate) switches over by changing one component name.
export default function StudioFormulating() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...formulatingProps} condense={(steps, problem, sub) => (sub === "problem" && problem.lp ? condenseLpWorking(steps) : steps)} />;
}
