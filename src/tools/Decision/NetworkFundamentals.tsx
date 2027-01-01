import { DecisionShell, type DecisionShellProps } from "../../shared/decision";
import { fundamentals, solveLesson } from "../../shared/decision/networkSkills";
import { skillPrintConversion } from "../../shared/decision/skillPrintFigure";

const SUB_TOOLS = [
  { key: "terms", label: "Network terminology", blurb: "Nodes, arcs, degrees, paths, trees and traversability" },
  { key: "matrix", label: "Networks and matrices", blurb: "Convert between diagrams and tables of direct distances" },
  { key: "least", label: "Least distances", blurb: "Find shortest connections and complete distance tables" },
];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioNetworkFundamentals.tsx) */
export const networkFundamentalsProps: DecisionShellProps = { generate: fundamentals, solve: solveLesson, config: {
    pageTitle:"Network Fundamentals", purpose:"DB1 · Read a weighted network and distinguish direct links from shortest journeys.",
    levels:3, levelInfo:true, subTools:SUB_TOOLS, matrixMissing:"–", skillSheet:true, noRotate:true, skillPrint:{ working:skillPrintConversion },
    levelLabels:{
      terms:["Nodes, arcs and weights","Degrees and odd nodes","Paths, spanning trees and Eulerian networks"],
      matrix:["Four vertices","Larger incomplete networks","Six vertices and decimal distances"],
      least:["One indirect journey","Complete missing entries","Build the entire table, checking direct links"],
    },
    options:[
      {key:"direction",label:"Direction",forSubTools:["matrix"],info:"Which representation is given?",choices:[
        {value:"mixed",label:"Mixed"},{value:"read",label:"Network → matrix"},{value:"draw",label:"Matrix → network"}]},
      {key:"size",label:"Network size",forSubTools:["matrix"],info:"Choose a size independently of level.",choices:[
        {value:"level",label:"As the level"},{value:"small",label:"Four nodes"},{value:"large",label:"Seven nodes"}]},
      {key:"format",label:"Distances",forSubTools:["matrix"],info:"Choose the units and number format.",choices:[
        {value:"auto",label:"As the level"},{value:"whole",label:"Whole kilometres"},{value:"decimal",label:"Decimal kilometres"},{value:"metres",label:"Metres"}]},
    ],
  } };

export default function App() {
  return <DecisionShell {...networkFundamentalsProps} />;
}
