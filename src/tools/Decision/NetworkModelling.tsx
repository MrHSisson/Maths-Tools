import { DecisionShell } from "../../shared/decision";
import { modelling } from "../../shared/decision/networkModelling";
import { solveLesson } from "../../shared/decision/networkSkills";

const SUB_TOOLS = [
  { key: "select", label: "Choosing a model", blurb: "Connect sites, cover roads or visit destinations" },
  { key: "modify", label: "Changing a network", blurb: "Replan after closures and price changes" },
  { key: "evaluate", label: "Evaluating predictions", blurb: "Test assumptions against observations and deadlines" },
];

export default function App() {
  return <DecisionShell generate={modelling} solve={solveLesson} config={{
    pageTitle:"Network Modelling", purpose:"DB5 · Explain what a network predicts, check its assumptions and refine it when circumstances change.",
    levels:3, levelInfo:true, subTools:SUB_TOOLS,
    levelLabels:{
      select:["Identify the objective","Calculate the minimum","Test a budget or time limit"],
      modify:["Close an unused link","Replace a selected link","Combine a closure with a price rise"],
      evaluate:["Question an assumption","Measure a prediction error","Decide what bounds prove"],
    },
  }} />;
}
