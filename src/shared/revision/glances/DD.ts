// Linear programming (Decision DD). Sources: specs/knowledge/reruns/DD.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Linear programming",
  idea: "You want the biggest profit or smallest cost, but resources limit what you can do. Write the limits as inequalities and the aim as an expression. The allowed choices form a region, and the best one is at a corner of it.",
  words: [
    ["Decision variables", "The quantities you choose, with their units."],
    ["Objective function", "What you are maximising or minimising."],
    ["Constraint", "A limit, written as an inequality."],
    ["Feasible region", "All the points that satisfy every constraint."],
    ["Slack variable", "What is left unused in a constraint (A level)."],
  ],
  know: { title: "From words to inequalities", rows: [
    ["at most 60", "… ≤ 60"],
    ["at least 20", "… ≥ 20"],
    ["at least twice as many x as y", "x ≥ 2y"],
    ["no more than 3 times as many x as y", "x ≤ 3y"],
    ["x is at least 40% of x and y", "3x ≥ 2y"],
  ], note: "Do not forget x, y ≥ 0, and whole numbers where things are counted." },
  jobsTitle: "Three jobs",
  jobs: [
    {
      name: "Formulate",
      steps: ["Define the variables.", "Say maximise or minimise, and what.", "List the constraints."],
      example: ["x chairs (£20 profit, 3 h), y tables (£50, 5 h), 60 h available.", "Maximise P = 20x + 50y", "subject to 3x + 5y ≤ 60", "x, y ≥ 0 and whole numbers"],
    },
    {
      name: "Solve on a graph",
      steps: ["Draw each boundary and shade out what is not allowed.", "Find the corners.", "Test the objective at each, or slide an objective line."],
      example: ["Maximise 2x + 3y with x + 2y ≤ 14, x + y ≤ 9.", "Corners (0,0), (9,0), (4,5), (0,7)", "P = 0, 18, 23, 21", "x = 4, y = 5, P = 23"],
    },
    {
      name: "One Simplex step", level: "A level",
      steps: ["Pick a column with a negative entry in the objective row.", "Smallest value ÷ positive entry gives the pivot row.", "Make the pivot 1, then clear the rest of its column."],
      example: ["The same problem: column y (−3).", "14 ÷ 2 = 7 and 9 ÷ 1 = 9, so pivot on the 2", "objective row becomes 1, −1/2, 0, 3/2, 0 | 21", "P = 21; x is still negative, so go again"],
    },
  ],
  signals: [
    ["“best whole-number solution”", "Check whole points near the best corner against every constraint."],
    ["“state an assumption”", "For example: all made items are sold, or the profit per item is constant."],
    ["a third variable with a link such as z = 2x", "Substitute it everywhere, then draw in two."],
    ["“explain why the tableau is optimal”", "No negative entry in the objective row."],
    ["“the price changes to k”", "Keep the best corner no worse than both its neighbours."],
  ],
  takeaways: [
    "The answer is at a corner of the region (or along a whole edge).",
    "Read ratio wording twice: it is the usual place for a reversed inequality.",
    "Give what is asked: the values, the objective, or both.",
    "Rounding the best corner is not safe.",
  ],
};

export default glance;
