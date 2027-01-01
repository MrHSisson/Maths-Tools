import { DecisionShell, type DecisionShellProps } from "../../shared/decision";
import { fundamentals, solveLesson } from "../../shared/decision/networkSkills";
import { skillPrintConversion } from "../../shared/decision/skillPrintFigure";

const SUB_TOOLS = [
  { key: "terms", label: "Network terminology", blurb: "Nodes, arcs, degrees, paths, trees and traversability" },
  { key: "matrix", label: "Networks and matrices", blurb: "Move between a network diagram and its table of direct distances" },
  { key: "least", label: "Least distances", blurb: "Find shortest connections and complete distance tables" },
];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioNetworkFundamentals.tsx) */
export const networkFundamentalsProps: DecisionShellProps = { generate: fundamentals, solve: solveLesson, config: {
    pageTitle:"Network Fundamentals", purpose:"DB1 · Read a weighted network and distinguish direct links from shortest journeys.",
    levels:3, levelInfo:true, subTools:SUB_TOOLS, matrixMissing:"–", skillSheet:true, noRotate:true, skillPrint:{ working:skillPrintConversion },
    levelLabels:{
      terms:["Nodes, arcs and weights","Degrees and odd nodes","Paths, spanning trees and Eulerian networks"],
      matrix:["Convert a network or a table","Complete each from the other","Convert with directed arcs"],
      least:["One indirect journey","Complete missing entries","Build the entire table, checking direct links"],
    },
    options:[
      {key:"direction",label:"Direction",forSubTools:["matrix"],forLevels:[1,3],info:"Which representation is given?",choices:[
        {value:"mixed",label:"Mixed"},{value:"read",label:"Network → table"},{value:"draw",label:"Table → network"}]},
      {key:"size",label:"Network size",forSubTools:["matrix"],info:"How many nodes the network has.",choices:[
        {value:"large",label:"Large (6–8)"},{value:"small",label:"Small (3–5)"}]},
    ],
  } };

export default function App() {
  return <DecisionShell {...networkFundamentalsProps} />;
}
