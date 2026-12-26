// Game theory for zero-sum games (Decision DF). Sources: specs/knowledge/reruns/DF.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Game theory",
  idea: "Two players choose at the same time, and what one gains the other loses. Each protects themselves against the worst. If both doing that agree, the game is settled. If not, each mixes their choices with chosen probabilities so the opponent cannot take advantage.",
  words: [
    ["Pay-off matrix", "Each entry is what the row player gains."],
    ["Zero-sum", "One player’s gain is exactly the other’s loss."],
    ["Play-safe strategy", "The choice whose worst outcome is best."],
    ["Stable solution", "Neither player gains by changing alone."],
    ["Value of the game", "What the row player can expect per game."],
    ["Dominates", "At least as good in every entry, and better in one."],
  ],
  know: { title: "Worth knowing by heart", rows: [
    ["row player plays safe", "largest row minimum"],
    ["column player plays safe", "smallest column maximum"],
    ["stable", "those two are equal"],
    ["column player’s own matrix", "swap, and change signs"],
    ["value for the column player", "minus the value"],
  ], note: "For the column player, smaller entries are better." },
  jobsTitle: "Three jobs",
  jobs: [
    {
      name: "Is there a stable solution?",
      steps: ["Write every row minimum and column maximum.", "Compare the largest minimum with the smallest maximum.", "State the conclusion."],
      example: ["Rows (2, −1) and (−3, 4).", "row minima −1, −3: largest −1", "column maxima 2, 4: smallest 2", "−1 ≠ 2, so no stable solution"],
    },
    {
      name: "A mixed strategy",
      steps: ["Remove dominated strategies.", "Play the two with probabilities p and 1 − p.", "Write the expected pay-off against each opposing choice.", "Equate (two lines) or take the highest point of the lower boundary."],
      example: ["The same game.", "against column 1: 2p − 3(1 − p) = 5p − 3", "against column 2: −p + 4(1 − p) = 4 − 5p", "p = 0.7 and the value is 0.5"],
    },
    {
      name: "As a linear programme", level: "A level",
      steps: ["Probabilities p₁, p₂, p₃ and maximise v.", "One inequality per column: expected pay-off ≥ v.", "p₁ + p₂ + p₃ ≤ 1, all ≥ 0.", "Solve by Simplex."],
      example: ["A column with entries 3, 2, 6 gives", "3p₁ + 2p₂ + 6p₃ ≥ v", "as a tableau row: v − 3p₁ − 2p₂ − 6p₃ + s = 0"],
    },
  ],
  signals: [
    ["“prove that there is no stable solution”", "Show both numbers, say they differ, conclude."],
    ["“should never play”", "That strategy is dominated: name the one that dominates it."],
    ["“explain why … p₁ + p₂ + p₃ ≤ 1”", "The three probabilities cannot total more than 1."],
    ["an unknown in the matrix", "Work out the minima and maxima case by case."],
    ["“state an assumption”", "Each player chooses at random with those probabilities, and many games are played."],
  ],
  takeaways: [
    "Check for a stable solution before finding probabilities.",
    "Name strategies, not just numbers.",
    "Give every probability, including the zeros.",
    "For the other player, only the choices that meet at the optimum are used.",
  ],
};

export default glance;
