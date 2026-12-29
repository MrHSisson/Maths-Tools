# DF Game theory: exam chains

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved.

A chain is a set of asks that a real exam question put in a set order. Use these to build new exam-style questions.

- **Marks are guide marks from exam-style questions. They are not exam board backed.**
- The parts, their order and their marks come from the 19 current-specification questions (C-1 to C-19, 129 marks). Legacy questions (L-1 to L-27) only show other styles. They never change the current order, wording or marks.
- "What each mark is for" follows that question's own mark scheme, in my words. M is for method, A for accuracy, B for a stand-alone result, E for an explanation and R for reasoning. F means the scheme follows through an earlier wrong value. "May be implied" is the scheme's "PI". CSO means the whole solution has to be correct.
- Each chain has its own rules. Do not carry a rule from one chain to another.
- No series, year or level is printed on the papers, so "most recent" cannot be used to settle a difference.
- **AS or A level only is a judgement (J)**, from what each part asks against the specification: DF1 to DF5 are AS and A level, DF6 (linear programming) is A level only. "AS" means every part can be done with DF1 to DF5.
- **Every chain rests on one current question.** No two current questions put the same asks on the same set-up. This splits chains 4 and 5 (both show a stable solution) and chains 1 and 2 (both circle one strategy). [styles.md](styles.md) puts them side by side.
- **No legacy question has the same whole set of asks and set-up as a current question.** So all 27 legacy entries are under "Legacy-only styles". A chain's "Legacy variations" points to legacy parts that are close to one of its asks.
- No question belongs mainly to another Decision topic. Chains 18 and 19 use the Simplex method (linear programming) inside a game.
- Every matrix shows the row player's pay-offs unless a row says otherwise. It is written row by row, so "A (3, −3), B (−1, 4)" has row A with entries 3 and −3, in column order. "Row player" and "column player" stand for the two named players.

## Contents

| Chain | Set-up | Level (J) | Current | Total marks |
|---|---|---|---|---:|
| 1. Pick the play-safe strategy | 4 × 3, circle one | AS | C-16 | 1 |
| 2. Pick the strategy never to play | 4 × 3, circle one | AS | C-7 | 1 |
| 3. Prove there is no stable solution, then play-safe | 4 × 4 with nothing dominated | AS | C-4 | 4 |
| 4. Show a stable solution, then value and play-safe | 3 × 3 | AS | C-13 | 5 |
| 5. Show a stable solution, play-safe, then the fewest games | 3 × 3, a marbles challenge | AS | C-6 | 6 |
| 6. Explain why the value is 2, then play-safe | 3 × 3 | AS | C-17 | 4 |
| 7. Only one value of x gives a stable solution | 3 × 3 with an unknown entry | AS | C-3 | 7 |
| 8. Play-safe with a tie, then neither plays safe | 3 × 3, large entries | AS | C-11 | 6 |
| 9. Never play, stable or not, exploit a play-safe opponent | 4 × 3 | AS | C-9 | 6 |
| 10. No stable solution with k, then reduce to 2 × 2 | 3 × 3 with unknown entries | AS | C-1 | 9 |
| 11. Optimal mixed strategy in one ask | 3 × 3 with one dominated row | AS | C-19 | 6 |
| 12. Never play, then the expected number of plays | 3 × 3, played 20 times | AS | C-8 | 7 |
| 13. Play-safe, dominance, mixed strategy, value, assumption | 3 × 3 | AS | C-18 | 11 |
| 14. Mixed strategy written with sin² θ and cos² θ | 2 × 3 | AS | C-14 | 12 |
| 15. The other player's matrix, reduce it, find the value | 4 × 3 | AS | C-15 | 10 |
| 16. Graph for a mixed strategy, then inequalities for a second game | Two 3 × 3 games | A level only | C-2 | 9 |
| 17. Explain the conditions, then rebuild the matrix | Printed linear programming problem | A level only | C-10 | 5 |
| 18. Dominance, Simplex tableau and one iteration | 4 × 3, formulation printed | A level only | C-5 | 6 |
| 19. Formulate, iterate, read the answer, exploit the opponent | 3 × 3 with nothing dominated | A level only | C-12 | 14 |

AS chains: 1 to 15 (15 questions, 95 marks). A level only chains: 16 to 19 (4 questions, 34 marks).

---

# AS and A level chains (J)

## 1. Pick the play-safe strategy

**Level (J).** AS. **Set-up.** A 4 × 3 matrix for the row player. Circle one of four. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Rows A (−1, 0, 2), B (−2, −1, 3), C (5, −2, −3), D (6, −2, 0); columns X, Y, Z. Which is the row player's play-safe strategy: A, B, C or D? | 1 | B1: selects A | C-16 |

**This chain's own requirements**
- C-16: the row minima are −1, −2, −3 and −2, so only A has the greatest. C and D hold the largest entries, 5 and 6.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-4(b) and L-11(b) ask for one player's play-safe strategy with a reason (2 marks), and L-15(a)(i) asks the same for the row player (2 marks).

## 2. Pick the strategy never to play

**Level (J).** AS. **Set-up.** A 4 × 3 matrix for the row player, said to have no stable solution. Circle one of four. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Rows J1 (−2, 3, 2), J2 (3, 2, 0), J3 (4, −1, 3), J4 (3, 1, 0); columns H1, H2, H3; there is no stable solution. Which strategy should the row player never play: J1, J2, J3 or J4? | 1 | B1: circles J4 | C-7 |

**This chain's own requirements**
- C-7: the dominance is weak. J2 equals J4 in H1 and H3 and is better only in H2.

**Other current forms.** Chain 9 part (a), chain 12 part (a), chain 13 part (b), chain 16 part (a)(i) and chain 18 part (a) also ask about a dominated strategy, each with a reason or an explanation, for 1 mark.

**Legacy variations.** None as a multiple-choice question.

## 3. Prove there is no stable solution, then play-safe

**Level (J).** AS. **Set-up.** A 4 × 4 matrix for the row player. The question says neither player has a strategy that can be ignored because of dominance. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows A (3, −2, 1, 4), B (5, 1, −4, 1), C (2, −1, 1, 2), D (−3, 0, 2, −1); columns W, X, Y, Z; nothing is dominated. Prove that the game does not have a stable solution, fully justifying the answer | 3 | M1: the four row minima or the four column maxima. A1: max(row minima) = −1 and min(column maxima) = 1. R1: argues that the two are not equal and concludes there is no stable solution | C-4(a) |
| (b) | Same matrix. Determine the play-safe strategy for each player | 1 | B1: C for the row player and X for the column player | C-4(b) |

**This chain's own requirements**
- C-4(a): the report says "1 ≠ −1" alone did not earn the R mark. The statement has to say that max(row minima) does not equal min(column maxima).

**Other current forms.** Chain 9 part (b), chain 10 part (a) and chain 14 part (a)(i) also show there is no stable solution, for 3 marks.

**Legacy variations.** L-3(a) and (b) ask play-safe first (3 marks), then no stable solution (1 mark). L-12(b), L-17(b) and L-18(a) ask only for no stable solution (3 marks).

## 4. Show a stable solution, then value and play-safe

**Level (J).** AS. **Set-up.** A 3 × 3 matrix. The question does not say whose pay-offs it shows; part (b)(i) asks for the value for the row player. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows S1 (4, −4, 0), S2 (−12, 0, 10), S3 (10, 4, 6); columns H1, H2, H3. Show that the game has a stable solution | 3 | M1: correct row minima or column maxima, or at least one dominated strategy. A1: correct max(row minima) and min(column maxima), or a 2 × 2 matrix by removing dominated strategies. R1: a reasoned argument that there is a stable solution | C-13(a) |
| (b)(i) | Same matrix, rows the first player S. State the value of the game for that player | 1 | B1: 4 | C-13(b)(i) |
| (b)(ii) | Same matrix. State the play-safe strategy for each player | 1 | B1: S3 and H2 | C-13(b)(ii) |

**This chain's own requirements**
- C-13(a): the typical solution has both values equal to 4, then says a stable solution exists.
- There is no examiner report for C-13 in our copy.

**Other current forms.** Chain 5 and chain 6 also turn on a stable solution.

**Legacy variations.** L-14(a) is the closest: show a stable solution (3 marks), then play-safe strategies and the value (2 marks). It is the first half of a longer question. L-5(a) asks the same three things, with the value for the column player. L-1(a) shows a stable solution and states both play-safe strategies in one 4-mark part.

## 5. Show a stable solution, play-safe, then the fewest games

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player. In (c) the entries are marbles won in a game that is repeated. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows X1 (−4, 1, −3), X2 (4, −3, −3), X3 (−1, 1, −2); columns Y1, Y2, Y3. Show that the game has a stable solution | 3 | M1: correct row minima or column maxima, or at least one dominated strategy. A1: correct max(row minima) and min(column maxima), or a 1 × 1 matrix by removing all dominated strategies. R1: a reasoned argument that there is a stable solution | C-6(a) |
| (b) | Same matrix. State the play-safe strategy for each player | 1 | B1: X3 and Y3 | C-6(b) |
| (c) | Same matrix; each entry is the number of marbles the row player gains in a game, and games are repeated until one player has 24 marbles more than the other. Explain why at least 3 games must be played | 2 | E1: identifies from the matrix the most that either player can win in a game. E1: explains how that value gives the fewest games needed | C-6(c) |

**This chain's own requirements**
- C-6(c): the typical solution says one player winning 4 means the other loses 4, so the difference is 8 a game, and 24 ÷ 8 = 3.
- C-6(c): the report says the most common loss was not linking the calculation to "at least 3".

**Other current forms.** Chain 4 asks for the value in place of (c).

**Legacy variations.** L-7(a), L-8(a) and L-10(a) each show a stable solution and state the play-safe strategies in one 4-mark part, as the first half of a longer question. L-1(a) does the same in one 4-mark part. None asks about a number of games.

## 6. Explain why the value is 2, then play-safe

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player. The value is given and has to be explained. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows A1 (2, 2, 3), A2 (0, 3, 5), A3 (−1, 2, −2); columns S1, S2, S3. Explain why the value of the game is 2 | 3 | M1: four or more correct row minima and column maxima. A1: all of them correct. E1: max(row minima) equals min(column maxima), so there is a stable solution and the value is 2 ("maximin" and "minimax" are allowed). Or by dominance: M1 reduces to 2 × 3 or 3 × 2; A1 reduces to 1 × 1, or finds all the remaining minima and maxima; E1 says each player always plays one strategy so the row player gains 2 each game, or gives the equality argument | C-17(a) |
| (b) | Same matrix. Identify the play-safe strategy for each player | 1 | B1: A1 and S1 (writing just the two labels is condoned) | C-17(b) |

**This chain's own requirements**
- C-17(a): the report says many stopped at 2 marks by not making the equality of the two values clear or not relating it back to the value.
- C-17(a): the report names row maxima and column minima as the most frequent error.

**Other current forms.** None asks for a given value to be explained.

**Legacy variations.** None.

## 7. Only one value of x gives a stable solution

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player with one entry x, an integer. The game has a stable solution. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows B1 (−2, −1, 1), B2 (4, −3, 1), B3 (−1, x, 0); columns M1, M2, M3; x is an integer and the game has a stable solution. Show that there is only one possible value of x, fully justifying the answer | 6 | M1: at least 4 of the row minima and column maxima. A1: the row minima −2, −3, "−1 or x", or the column maxima 4, "x or −1", 1. A1: max(row minima) = "−1 or x". A1: min(column maxima) = "−1 or x". B1: states or uses max(row minima) = min(column maxima). R1: a fully reasoned argument that x = −1 is the only value giving a stable solution | C-3(a) |
| (b) | Same matrix; the only value is x = −1. State the value of the game for the row player | 1 | B1: −1 | C-3(b) |

**This chain's own requirements**
- C-3(a): "−1 or x" is the scheme's shorthand. It does not hold for every x (for x = −5 the greatest row minimum is −2), so a full argument has to take the cases (J).
- C-3(a): the report says very few showed why −1 is the only value.

**Other current forms.** Chain 10 also has an unknown in the matrix, but it has no stable solution for any allowed k.

**Legacy variations.** None with a stable solution. L-10(b) and L-21(b) find an unknown entry from a given value of a game with mixed strategies.

## 8. Play-safe with a tie, then neither plays safe

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player. The column player has two play-safe strategies. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows V1 (−150, 300, −250), V2 (−100, 0, 75), V3 (75, −200, 50); columns W1, W2, W3. Find the play-safe strategies for both players, fully justifying the answer | 4 | M1: finds the row minima. A1: V2 for the row player. M1: finds the column maxima. A1: both W1 and W3 for the column player | C-11(a) |
| (b) | Same matrix; the play-safe strategies are V2 for the row player and W1 and W3 for the column player, and neither player plays one. Deduce the best possible outcome for the column player | 2 | M1: identifies the possible outcomes or strategies left, following through from (a). A1F: the column player gains 200 | C-11(b) |

**This chain's own requirements**
- C-11(a): both of the column player's play-safe strategies are needed for the last mark.
- C-11(b): the typical solution has the column player always playing W2 and the row player V1 or V3.
- There is no examiner report for C-11 in our copy.

**Other current forms.** Chain 13 part (a) also has a tie between play-safe strategies.

**Legacy variations.** None.

## 9. Never play, stable or not, exploit a play-safe opponent

**Level (J).** AS. **Set-up.** A 4 × 3 matrix for the row player with one row dominated. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows A (−3, 2, 3), B (6, 0, −4), C (7, −1, 1), D (6, −2, 1); columns X, Y, Z. State, with a reason, which strategy the row player should never play | 1 | B1: D, because C dominates it | C-9(a) |
| (b) | Same matrix. Determine whether or not the game has a stable solution, fully justifying the answer | 3 | M1: all the row minima or all the column maxima (may be seen round the table; including D or not is ignored). A1: max(row minima) = −1 and min(column maxima) = 2. R1: shows the two are not equal and concludes, with correct terms, that there is no stable solution | C-9(b) |
| (c) | Same matrix; the column player always plays their play-safe strategy. Explain how the row player can maximise their expected pay-off | 2 | E1: identifies Y as the column player's play-safe strategy. B1: the row player should play A | C-9(c) |

**This chain's own requirements**
- C-9(a): the report says the mark was often lost for no reason or the wrong strategy.
- C-9(c): the report says fewer gave the explanation than named A.

**Other current forms.** Chain 19 part (d) also exploits an opponent's fixed choice.

**Legacy variations.** None as a whole question. L-12(b) and (c), L-17(b) and (c) and L-18(a) and (b) are close to parts (a) and (b): no stable solution (3 marks) and why one row is never played (1 mark).

## 10. No stable solution with k, then reduce to 2 × 2

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player with two entries in terms of a constant k, 0 < k < 3. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | 0 < k < 3; rows C1 (3, −2, −1), C2 (−2, k + 1, k + 2), C3 (2, 4, 5); columns D1, D2, D3. Show that the game does not have a stable solution | 3 | M1: four or more correct row minima and column maxima. A1: max(row minima) = 2 and min(column maxima) = 3. R1: shows the two are not equal and concludes a stable solution does not exist | C-1(a) |
| (b) | Same k and matrix; there is no stable solution. By first reducing the matrix to a 2 × 2 matrix, find the row player's optimal mixed strategy, fully justifying the answer | 6 | E1: C2 is dominated by C3 (may be implied by a correct 2 × 3 or 2 × 2 matrix). E1: D3 is dominated by D2 (may be implied by a correct 3 × 2 or 2 × 2 matrix). M1: a probability variable and at least one expected gain for the row player. A1: both expected gains correct. M1: equates their two and solves to find their correct p. R1: p = 2/7, saying C1 is played 2/7 of the time and C3 5/7 | C-1(b) |

**This chain's own requirements**
- C-1(a): neither k + 1 nor k + 2 is a row minimum or the least column maximum when 0 < k < 3.
- C-1(b): the report says the most common mistakes were in solving the equation.
- The scheme's typical solution for C-1(b) has slips: C3 shown as 3, 4 (it is 2, 4), "6p + 4" for −6p + 4, and C1 given as 5/7 (it is 2/7). The marking column is right.

**Other current forms.** Chain 13 parts (b) and (c) also reduce by dominance and equate two expected gains.

**Legacy variations.** None as a whole question. L-25(a) to (c) is close: no stable solution, a dominated row, then the mixed strategy and value, with three lines in place of a 2 × 2. L-6 has entries in x, with x < 2.

## 11. Optimal mixed strategy in one ask

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player, with no stable solution and one dominated row. The question has no parts and does not mention dominance. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Rows A (2, 1, −1), B (−3, −2, 2), C (−3, −4, 1); columns X, Y, Z; there is no stable solution. Find the row player's optimal mixed strategy | 6 | B1: C is a dominated strategy. M1: introduces and defines a probability variable. A1: all three expected gains. M1: a graph with at least one vertical axis and one of their gains plotted correctly (may be implied). A1: the correct optimal intersection from their graph and their p. E1: states the strategy in context, A with probability 2/3 and B with 1/3 | C-19 |

**This chain's own requirements**
- C-19: the gains are 5p − 3, 3p − 2 and 2 − 3p, with p the probability of A. The optimum is where the last two meet.
- C-19: the dominance is weak in one column (B and C are both −3 under X).
- There is no examiner report for C-19 in our copy.

**Other current forms.** Chains 12 and 16 ask for the same work with a named dominated strategy first or a different final ask.

**Legacy variations.** None asks this in one part, with no lead-in, on a matrix with a dominated row. L-9(a)(i) and L-13(a)(i) are the nearest: each opens with the row player's optimal mixed strategy and no lead-in (7 marks), on a 2 × 3 with nothing to remove.

## 12. Never play, then the expected number of plays

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player, with no stable solution and one dominated row. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows K1 (4, 1, −2), K2 (−4, −2, 0), K3 (−2, −1, 2); columns L1, L2, L3; there is no stable solution. State, with a reason, why the row player should never play K2 | 1 | B1: K3 dominates K2 | C-8(a) |
| (b) | Same matrix, no stable solution; K2 is never played. The game is played 20 times and the row player uses the optimal mixed strategy. Find the expected number of times K3 is played, fully justifying the answer | 6 | B1: introduces and defines a probability variable (may be implied). M1: one expected gain in terms of it. A1: all three expected gains. M1: a graph with straight lines and at least one vertical axis, with one of their gains sketched correctly (may be implied). A1: the correct optimal intersection from the graph and the value of the variable. B1F: the number of times K3 is played, 10 | C-8(b) |

**This chain's own requirements**
- C-8(b): the gains are 6p − 2, 2p − 1 and 2 − 4p, with p the probability of K1. The optimum p = 0.5 is where the last two meet.
- C-8(b): the report says a graph was much more successful than solving all three pairs of equations.
- C-8(a): the report says marks were lost by mixing up "dominates" and "dominated by".

**Other current forms.** Chain 11.

**Legacy variations.** L-24 is the closest: say which strategy not to play, with a reason (2 marks), find the ratio in which the other two should be played (8 marks), then the value (1 mark).

## 13. Play-safe, dominance, mixed strategy, value, assumption

**Level (J).** AS. **Set-up.** A 3 × 3 matrix for the row player. One column is dominated, and then one row. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows P (3, −1, 1), Q (−2, 0, 1), R (4, −1, −1); columns X, Y, Z. Find the play-safe strategies for each player | 3 | M1: all three row minima, or all the column maxima (three, or two). A1: max(row minima) = −1 and min(column maxima) = 0. A1 (correct answer only): a correct statement for each player: the row player plays R (or P), the column player Y | C-18(a) |
| (b) | Same matrix. State, with a reason, the strategy that the column player should never play | 1 | E1: names Z and justifies it by dominance (Y dominates Z) | C-18(b) |
| (c)(i) | Same matrix; the column player never plays Z. Determine an optimal mixed strategy for the row player | 5 | B1: R dominates P (may be implied). M1: introduces and defines a probability variable. A1: both expected gains. A1F: states that with no stable solution (the question does not say so; it follows from (a), where −1 ≠ 0) the optimum is where the two gains are equal, and solves their equation. E1: the strategy in context, Q with probability 5/7 and R with 2/7 | C-18(c)(i) |
| (c)(ii) | Same matrix; the row player plays Q with probability 5/7 and R with 2/7. Find the value of the game for the row player | 1 | B1F: puts their p into one of their gain expressions; −2/7 | C-18(c)(ii) |
| (c)(iii) | Same matrix and value −2/7. State an assumption that must be made for −2/7 to be the maximum expected pay-off the row player can achieve | 1 | E1: recognises that the row player can do better than the value if the column player does not play an optimal mixed strategy | C-18(c)(iii) |

**This chain's own requirements**
- C-18(c)(i): the gains are 4 − 6p (against X) and p − 1 (against Y), with p the probability of Q. No graph is shown in the typical solution.
- There is no examiner report for C-18 in our copy.

**Other current forms.** Chain 10 part (b).

**Legacy variations.** None as a whole question. L-16 (dominance for both players, play-safe in the 2 × 2, then the gains, p and the expected points) and L-20 and L-27 (explain a reduction to 2 × 2, then both players' strategies and the value) are the nearest.

## 14. Mixed strategy written with sin² θ and cos² θ

**Level (J).** AS. **Set-up.** A 2 × 3 matrix for the row player. The two probabilities are sin² θ and cos² θ. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Rows A (−1, 3, 4), B (3, 2, 1); columns X, Y, Z. Show that the game does not have a stable solution | 3 | M1: four or more correct row minima and column maxima. A1: all of them, with max(row minima) and min(column maxima) stated. R1: the two are not equal, so no stable solution exists | C-14(a)(i) |
| (a)(ii) | Same matrix; max(row minima) = 1 and min(column maxima) = 3. The value of the game for the row player is V. Using (a)(i), state the interval in which V lies | 1 | B1F: 1 < V < 3, from their two values (weak inequalities condoned) | C-14(a)(ii) |
| (b)(i) | Same matrix; the row player plays A with probability sin² θ and B with probability cos² θ, 0° ≤ θ ≤ 90°. Show that the expected gain when the column player plays X is 3 − 4 sin² θ | 2 | M1: an unsimplified expected gain against X. A1: uses sin² θ + cos² θ = 1, with every step and no errors | C-14(b)(i) |
| (b)(ii) | Same matrix and probabilities. Find the expected gain when the column player plays Y, in terms of sin² θ | 1 | B1: 2 + sin² θ | C-14(b)(ii) |
| (b)(iii) | Same matrix and probabilities. Find the expected gain when the column player plays Z, in terms of sin² θ | 1 | B1: 1 + 3 sin² θ | C-14(b)(iii) |
| (c) | The row player plays the optimal mixed strategy: A with probability sin² θ, B with cos² θ, 0° ≤ θ ≤ 90°; the gains against X, Y, Z are 3 − 4 sin² θ, 2 + sin² θ and 1 + 3 sin² θ. Using these, find θ to three significant figures | 4 | M1: a graph with a vertical axis and two gains plotted correctly, or an equation in sin² θ from any two of the three. A1: the correct optimal point identified from the graph. M1: an equation in sin² θ from the gains for X and Z. A1 (CSO): θ = 32.3° | C-14(c) |

**This chain's own requirements**
- C-14(c): the optimum is sin² θ = 2/7, where the X and Z lines meet. The graph is drawn against sin² θ from 0 to 1 (J).
- There is no examiner report for C-14 in our copy.

**Other current forms.** None uses trigonometry.

**Legacy variations.** L-15(c) also breaks the work into separate asks: three simplified gains (3 marks), a graph for 0 ≤ p ≤ 1 (2), the strategy (3) and the value (1).

## 15. The other player's matrix, reduce it, find the value

**Level (J).** AS. **Set-up.** A 4 × 3 matrix for the row player, rewritten for the column player. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Rows A1 (2, −1, 3), A2 (−4, −2, 2), A3 (0, 1, 1), A4 (−3, 2, −2); columns B1, B2, B3. Write down the pay-off matrix for the column player | 2 | M1: a transposed matrix of 3 rows and 4 columns with any twelve entries. A1: fully correct: B1 (−2, 4, 0, 3), B2 (1, 2, −1, −2), B3 (−3, −2, −1, 2), columns A1 to A4 | C-15(a)(i) |
| (a)(ii) | The column player's matrix is B1 (−2, 4, 0, 3), B2 (1, 2, −1, −2), B3 (−3, −2, −1, 2), columns A1 to A4. Explain why it can be written as the 2 × 3 matrix (−2, 0, 3; 1, −1, −2) | 2 | E1: B1 dominates B3, in game theory language. E1: how A2 is dominated, in game theory language (the typical solution says A1 dominates A2) | C-15(a)(ii) |
| (b) | The column player's reduced matrix is B1 (−2, 0, 3), B2 (1, −1, −2), columns A1, A3, A4. The game has no stable solution and the column player uses the optimal mixed strategy. Find the value of the game for the row player | 6 | B1: introduces and defines a probability variable (may be implied). M1: one expected gain for the column player (unsimplified). A1: all three. M1: a graph with a vertical axis and their three gains (one slip allowed). A1: the correct optimal intersection from the graph and the value of the variable. B1F: their value for the row player, 1/2 | C-15(b) |

**This chain's own requirements**
- C-15(b): the column player's gains are 1 − 3p, p − 1 and 5p − 2, with p the probability of B1. The value to the column player is −1/2, so the sign is changed at the end.
- C-15(a)(ii): the report says some gave no dominance language or had it back to front.
- C-15(a)(ii): the report says that once the column player's dominance has been used, A2 is dominated by A3 and A4 as well as A1.
- C-15(b): the report says some gave no graph or sketch to justify the pair they equated and were at risk of no method credit.

**Other current forms.** None.

**Legacy variations.** L-3(d) is close: explain why a given matrix is suitable for the column player (2 marks), find that player's optimal strategy (7), then the value for them (1).

---

# A level only chains (J)

## 16. Graph for a mixed strategy, then inequalities for a second game

**Level (J).** A level only, because of (b). Part (a) on its own is AS. **Set-up.** Two separate games, each said to have no stable solution. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Rows A (3, −3, −1), B (−1, 4, 3), C (−2, 1, 1); columns X, Y, Z; there is no stable solution. State, with a reason, which strategy the row player should never play | 1 | B1: B dominates C, so C is not played | C-2(a)(i) |
| (a)(ii) | Same matrix, no stable solution. Find the row player's optimal mixed strategy, fully justifying the answer | 6 | B1: introduces and defines a probability variable. M1: at least one correct expected gain. A1: all three. M1: a graph with at least one vertical axis and at least two gains plotted correctly (may be implied by a correct p). A1F: the correct optimal vertex from their graph, and their p. A1F: their correct mixed strategy, A 5/11 and B 6/11 (leaving out C's zero is condoned) | C-2(a)(ii) |
| (b) | A different game with no stable solution, its matrix now for the other player, E: rows E1 (6, 2, 4), E2 (3, 4, 3), E3 (7, 1, 8); columns J1, J2, J3. v is the value for E and p1, p2, p3 the probabilities of E1, E2, E3. Given so far: maximise P = v subject to p1 + p2 + p3 ≤ 1 and p1, p2, p3 ≥ 0. Write down the three remaining inequalities | 2 | M1: at least one correct inequality (strict signs or the wrong direction condoned). A1: all three: 6p1 + 3p2 + 7p3 ≥ v, 2p1 + 4p2 + p3 ≥ v, 4p1 + 3p2 + 8p3 ≥ v | C-2(b) |

**This chain's own requirements**
- C-2(a)(ii): the gains are 4p − 1, 4 − 7p and 3 − 4p, with p the probability of A. The optimum is where the X and Y lines meet; the X and Z crossing is not on the lower boundary.
- C-2(b): the report names the two common mistakes: the sign the wrong way round, and using the transpose.

**Other current forms.** Chain 11 (part (a)) and chain 19 part (a) (part (b)).

**Legacy variations.** L-23(b) asks for three inequalities in the form v ≤ ap1 + bp2 (3 marks).

## 17. Explain the conditions, then rebuild the matrix

**Level (J).** A level only. **Set-up.** A linear programming problem for the row player is printed. The matrix has to be found from it. This chain rests on one question.

The problem as used: the row player has K1, K2, K3, played with probabilities p1, p2, p3, and v is the value for that player. Maximise v subject to 7p1 + p2 + 8p3 ≥ v, 3p1 + 7p2 + 2p3 ≥ v, 9p1 + 2p2 + 4p3 ≥ v, p1 + p2 + p3 ≤ 1, p1, p2, p3 ≥ 0. There is no stable solution.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | With the problem above, explain why the condition p1 + p2 + p3 ≤ 1 is necessary | 1 | E1: the three probabilities cannot add to more than 1 | C-10(a)(i) |
| (a)(ii) | With the problem above, explain why the condition p1, p2, p3 ≥ 0 is necessary | 1 | E1: a probability cannot be negative | C-10(a)(ii) |
| (b) | The column player has J1, J2, J3. With the three inequalities 7p1 + p2 + 8p3 ≥ v, 3p1 + 7p2 + 2p3 ≥ v, 9p1 + 2p2 + 4p3 ≥ v, complete the 3 × 3 pay-off matrix for the row player; the K1, J1 entry 7 is filled in | 3 | M1: at least two correct entries from the model. A1: at least two correct columns or two correct rows. A1: all correct: K1 (7, 3, 9), K2 (1, 7, 2), K3 (8, 2, 4) | C-10(b) |

**This chain's own requirements**
- C-10: the question page prints the last condition as p1, p2, p3 ≤ 0. Part (a)(ii) asks about ≥ 0, which is what the problem needs. Write ≥ 0.
- C-10(b): the report says writing the transpose was by far the most common loss.

**Other current forms.** Chain 16 part (b) goes the other way, from a matrix to the inequalities.

**Legacy variations.** None.

## 18. Dominance, Simplex tableau and one iteration

**Level (J).** A level only. Part (a) on its own is AS. **Set-up.** A 4 × 3 matrix for the row player and the printed linear programming problem, with printed blank grids. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows J1 (2, 7, 6), J2 (5, 5, 1), J3 (4, 3, 8), J4 (1, 6, 4); columns S1, S2, S3. Explain why the row player should never play J4 | 1 | B1: J4 is dominated by J1, or equivalent | C-5(a) |
| (b)(i) | p1, p2, p3 are the probabilities of J1, J2, J3 and v the value for the row player. Maximise P = v subject to 2p1 + 5p2 + 4p3 ≥ v, 7p1 + 5p2 + 3p3 ≥ v, 6p1 + p2 + 8p3 ≥ v, p1 + p2 + p3 ≤ 1, p1, p2, p3 ≥ 0. Complete the initial Simplex tableau in a grid headed P, v, p1, p2, p3, four blank headings and value | 2 | M1: four slack variables in the headings and at least two correct rows. A1: all rows correct | C-5(b)(i) |
| (b)(ii) | Same problem and initial tableau. Hence perform one iteration of the Simplex algorithm on a second grid | 2 | M1: at least one non-pivot row correctly changed. A1: all rows correct | C-5(b)(ii) |
| (c) | Same problem. The final tableau has, for p1 and p2, the rows (1, 0, value 1/12) and (0, 1, value 1/2). Find the probability of J3 when the row player is maximising winnings | 1 | B1: 5/12 | C-5(c) |

**This chain's own requirements**
- C-5: every entry is positive, so no constant is needed before the Simplex method (J).
- C-5(b)(ii): v enters and the three constraint rows tie with ratio 0. The scheme prints only the pivot on the first of them.
- C-5(b)(ii): the report says the most common mistake was pivoting on the row for p1 + p2 + p3 ≤ 1.
- C-5(b)(i): the report says most mistakes were sign errors, often on the slacks.
- C-5(c): the student has to use p1 + p2 + p3 = 1 at the optimum; the question does not say it (J). The report says a common wrong answer was that J3 has probability zero.

**Other current forms.** Chain 19 parts (b) and (c).

**Legacy variations.** L-23 is close: dominance (1 mark), inequalities (3), one iteration from a printed tableau (4), why it is not optimal (1), value and strategy from the final tableau (3), then the other player's strategy (6).

## 19. Formulate, iterate, read the answer, exploit the opponent

**Level (J).** A level only. Part (d) on its own is AS. **Set-up.** A 3 × 3 matrix for the row player with no stable solution and no dominated strategy. This chain rests on one question.

The page labels the two tableau parts (a)(i) and (a)(ii) after part (a), with no (b) label. The scheme calls them (b)(i) and (b)(ii), used here.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Rows A1 (3, 1, 4), A2 (2, 3, 2), A3 (6, 2, 1); columns R1, R2, R3; there is no stable solution. p1, p2, p3 are the probabilities of A1, A2, A3 and v the value for the row player. Formulate the row player's situation as a linear programming problem | 4 | M1: at least one correct expression in the three probabilities. A1: all three inequalities with v. B1: the condition on the sum of the probabilities. A1: the full problem, with "maximise", "subject to" and the non-negativity conditions | C-12(a) |
| (b)(i) | Same matrix; the problem is maximise P = v subject to 3p1 + 2p2 + 6p3 ≥ v, p1 + 3p2 + 2p3 ≥ v, 4p1 + 2p2 + p3 ≥ v, p1 + p2 + p3 ≤ 1, p1, p2, p3 ≥ 0. Using it, complete the initial Simplex tableau in a grid headed P, v, p1, p2, p3, four blank headings and value | 3 | M1: turns their problem into a tableau with four slack variables in the headings. A1: two correct rows. A1: all rows correct | C-12(b)(i) |
| (b)(ii) | Same problem and initial tableau. Hence perform one iteration of the Simplex algorithm | 3 | M1: at least one non-pivot row correctly changed. A1: at least three rows correct. A1: all rows correct | C-12(b)(ii) |
| (c)(i) | Same game. After further iterations the final tableau has basic values p1 = 0.25, p2 = 0.70, p3 = 0.05. Find the row player's optimal mixed strategy | 1 | B1: A1 0.25, A2 0.70, A3 0.05 | C-12(c)(i) |
| (c)(ii) | Same matrix; the optimal mixed strategy is A1 0.25, A2 0.70, A3 0.05. Find the value of the game for the row player | 1 | B1: 2.45 | C-12(c)(ii) |
| (d) | Same matrix. The column player now plays R2 every time and the row player knows it. Explain how the answer to (c)(i) should change and find the row player's maximum expected pay-off | 2 | E1: the row player should play A2 every time. E1: the maximum expected pay-off is 3 | C-12(d) |

**This chain's own requirements**
- C-12: every entry is positive, so no constant is needed before the Simplex method (J).
- C-12(a): the typical solution prints p1, p2, p3 ≥ 1. It should be ≥ 0.
- C-12(b)(ii): v enters and the three constraint rows tie with ratio 0. The scheme prints only the pivot on the first of them.
- There is no examiner report for C-12 in our copy.

**Other current forms.** Chains 16 to 18 each do one piece of this route.

**Legacy variations.** L-23, as in chain 18. No legacy question asks for the whole formulation with "maximise" and "subject to".

---

## To settle

These are places where current questions mark much the same ask differently and no earlier part explains it. Each has a suggestion. Nothing here changes a chain.

| No. | Chains | Where they differ | Suggested choice |
|---:|---|---|---|
| 1 | 3, 9, 10, 14: first mark of a "no stable solution" part | C-1 and C-14 give the M1 for "four or more" of the row minima and column maxima. C-4 asks for the four row minima or the four column maxima. C-9 asks for all the row minima or all the column maxima | Ask for all of both. It meets all four |
| 2 | 4, 5, 6: showing a stable solution by dominance | C-13 gives the A1 for reaching a 2 × 2 matrix. C-6 gives it only for a 1 × 1 matrix (C-17 also needs 1 × 1, or all the remaining minima and maxima) | Reduce to 1 × 1 when dominance allows it (C-6, C-17); otherwise use row minima and column maxima. Not every stable game reduces that far |
| 3 | 8, 13: a tie between play-safe strategies | C-11 needs both tied strategies for the mark. C-18's typical solution writes "R (or P)", which suggests one is enough | Name both (C-11) |
| 4 | 11, 12, 14, 15, 16: the graph mark | C-8 and C-19 give it for one gain plotted correctly, C-2 for two, C-15 for all three (one slip allowed). C-14 gives it for two gains plotted, or for an equation from any two gains | Draw all the lines. It meets all five |
| 5 | 18, 19: tableau and iteration | C-5 gives 2 marks for the tableau and 2 for the iteration, C-12 gives 3 and 3. C-12's tableau comes from the student's own problem, which may explain the first but not the second | Keep the split of the chain you build from. If one is needed, C-12 has the finer steps |
| 6 | 8, 13: finding both play-safe strategies in a 3 × 3 with a tie | C-18(a) gives 3 marks, with one M1 for the row minima or the column maxima. C-11(a) gives 4, with an M1 for each | Show both the row minima and the column maxima (C-11) |
| 7 | 10, 13: equating two expected gains | C-18(c)(i) wants a statement that the optimum is where they are equal because there is no stable solution. C-1(b) gives its M1 for equating and solving | Write the statement (C-18) |

---

## Legacy-only styles

No current question in our collection asks these whole questions in the same way. The number in square brackets is the mark for that part. Unless a line says otherwise, each matrix shows the row player's pay-offs. All 27 legacy entries are here once, grouped by the shape of the whole question. All are AS except L-23, which is A level only (J).

**Stable solution only**

- **L-1** (5). Rows A (4, −1, 2, 3), B (4, 6, 3, 7), C (1, 3, −2, 4); columns D, E, F, G.
  - (a) [4] Show there is a stable solution and state each player's play-safe strategy. M1: the greatest row minimum or the least column maximum, with correct values. A1 (CSO): both equal to 3, written as equations. E1: the equality and a statement that there is a stable solution, after the first two marks. B1: B and F.
  - (b) [1] List any saddle points. B1: (B, F).
- **L-26** (6). Rows I (3, −1, 7, −7), II (3, −6, 0, 8), III (8, 12, 8, 11), IV (8, 13, 8, 10); columns I, II, III, IV.
  - (a) [1] The column player's pay-off when the row player plays I and the column player IV. B1: 7.
  - (b) [3] Show there is a stable solution. M1: the column maxima 8, 13, 8, 11. A1: their minimum, 8. A1: the row minima −7, −6, 8, 8 and their maximum, 8.
  - (c) [2] Find all the saddle points. B2,1: (III, I), (III, III), (IV, I), (IV, III).

**A stable game, then a second game with a mixed strategy**

- **L-5** (11). Game 1: rows A1 (−6, −1, −5), A2 (5, 2, −3), A3 (−5, 4, −4), A4 (2, 1, −4); columns B1, B2, B3. Game 2, against a computer that plays the columns: rows R1 (3, 4, −3), R2 (−2, −1, 5); columns C1, C2, C3.
  - (a)(i) [3] Show game 1 has a stable solution. M1: an attempt at the greatest row minimum and least column maximum (one slip condoned). A1: all row minima and column maxima, with −3 identified for both. E1: a full statement that the two are equal, so there is a stable solution.
  - (a)(ii) [1] Each player's play-safe strategy. B1: A2 and B3.
  - (a)(iii) [1] The value of game 1 for the column player. B1: 3.
  - (b)(i) [1] Which strategy the computer should never play, with a reason. B1: C2, because C1 is better for the computer in both rows.
  - (b)(ii) [2] R1 has probability p; the two expected gains against the computer's other strategies. M1: either one, unsimplified. A1: both, 3p − 2(1 − p) and −3p + 5(1 − p).
  - (b)(iii) [2] The p that maximises the row player's expected gain. M1: equates the two. A1: p = 7/13.
  - (b)(iv) [1] The value of game 2 for the row player. B1: 9/13.
- **L-7** (15). Game 1: rows I (−4, 5, −3), II (−3, −2, 8), III (−7, 6, −2); columns A, B, C. Game 2: rows R1 (3, 5, −1), R2 (1, −2, 4); columns C1, C2, C3; no stable solution.
  - (a) [4] Show game 1 has a stable solution and state the play-safe strategies. M1: row minima and column maxima both attempted (two errors condoned). A1: all correct. E1: states that max(row minima) = min(column maxima) = −3. B1: II and A.
  - (b)(i) [7] The row player's optimal mixed strategy in game 2; show the value is 3/2. M1: two expected gains. A1: all three, 1 + 2p, 7p − 2, 4 − 5p, with p the probability of R1. M1: a graph with two lines right. A1: all lines for 0 ≤ p ≤ 1 with the end values clear. M1: the highest point, or the correct equation. A1 (CSO): R1 and R2 each half the time. B1: the value shown to be 3/2.
  - (b)(ii) [4] The column player uses C1 with probability p and C2 with q; find p, q and the optimal strategy. M1: either expected loss in p and q. A1: two correct equations using the value 3/2. A1: p = 0, q = 5/12. E1 (CSO): C1 0, C2 5/12, C3 7/12.
- **L-8** (12). Game 1: rows A1 (−1, 0, −2), A2 (4, −2, −3), A3 (−4, −5, −3); columns B1, B2, B3. Game 2: rows R1 (−4, 7, −3), R2 (2, −1, 1); columns C1, C2, C3; no stable solution.
  - (a) [4] Show game 1 has a stable solution and state the play-safe strategies. B1: all row minima and column maxima. M1: both max(row minima) and min(column maxima). A1: both −2, with a statement. E1: A1 and B3.
  - (b)(i) [7] The row player's optimal mixed strategy in game 2. M1: two expected gains. A1: all three, with p the probability of R1: 2 − 6p, 8p − 1, 1 − 4p. M1: plots three gains for 0 ≤ p ≤ 1. A1: accurate. M1: the highest point of the region, or the correct equation. A1: p = 1/6. E1: R1 1/6, R2 5/6.
  - (b)(ii) [1] The value. B1: 1/3.
- **L-10** (10). Game 1: rows I (−7, 8, −5), II (6, 2, −1), III (−2, 4, −3); columns X, Y, Z. Game 2: rows R1 (5, x), R2 (−2, 4); columns C1, C2; x is a constant; no stable solution.
  - (a) [4] Show game 1 has a stable solution and state the play-safe strategies. M1: row minima and column maxima attempted. A1: all values, with the correct words. E1: both −1, with a statement. B1: II and Z.
  - (b)(i) [2] R1 has probability p; the two expected gains. B1: 5p − 2(1 − p). B1: xp + 4(1 − p).
  - (b)(ii) [4] The value is 8/3; find p and x. M1: sets the first gain equal to 8/3. A1: p = 2/3. M1: sets the gain with x equal to 8/3. A1: x = 2.
- **L-14** (13). Game 1: rows I (−4, −3, 0), II (5, −2, 2), III (1, −1, 3); columns X, Y, Z. Game 2: rows R1 (3, 2, 1), R2 (−2, −1, 2); columns C1, C2, C3; no stable solution.
  - (a)(i) [3] Show game 1 has a stable solution. M1: an attempt at row minima and column maxima. A1: all correct. E1: min(column maxima) = max(row minima), so there is a stable solution.
  - (a)(ii) [2] The play-safe strategies and the value. B1: III and Y. B1: −1.
  - (b)(i) [7] The row player's optimal mixed strategy in game 2. M1: at least two expected gains. A1: all three, 5p − 2, 3p − 1, 2 − p, with p the probability of R1. M1: plots them for 0 ≤ p ≤ 1. A1: correct, with 0 or 1 shown or implied on the p-axis, and the highest point visibly right. M1: that pair of lines, or their highest point. A1: p = 3/4. B1F: R1 3/4, R2 1/4.
  - (b)(ii) [1] The value. B1: 5/4.
- **L-21** (12). Game 1: rows I (3, −2, 1, 2), II (3, 5, 2, 6), III (0, 2, −3, 3); columns I, II, III, IV. Game 2: rows I (x + 2, x − 1), II (3, 5); columns I, II.
  - (a)(i) [3] Show game 1 has a stable solution. M1: the row minima. A1: their maximum 2, and the column maxima with their minimum 2. E1: 2 = 2, so stable.
  - (a)(ii) [1] The saddle points. B1: one, row II with column III.
  - (b) [8] With the optimal mixed strategy the value of game 2 is 19/5; find x. M1: the row player plays I with probability p and II with 1 − p. A1: p(x + 2) + 3(1 − p). A1: p(x − 1) + 5(1 − p). M1: sets a gain equal to the value. A1: one equation rearranged. A1: the other. M1: removes p. A1: x = 3.

**Zero-sum meaning first, then one game**

- **L-4** (13). Rows R1 (−2, −6, −1), R2 (−5, 2, −6), R3 (−3, 3, −4); columns C1, C2, C3.
  - (a) [2] Explain "zero-sum game". E2,1: for each pair of strategies the two players' gains add to 0 (one mark for the general idea).
  - (b) [2] The column player's play-safe strategy, with a reason. E1: the column maxima −2, 3, −1 and their minimum −2, all seen. B1: C1.
  - (c)(i) [2] Show the matrix reduces to 2 × 3. M1: deletes R2 (may be implied). A1: because R3 dominates R2.
  - (c)(ii) [7] The row player's optimal mixed strategy. M1: two expected gains. A1: all three, p − 3, 3 − 9p, 3p − 4, with p the probability of R1. M1: plots three gains for 0 ≤ p ≤ 1. A1: accurate. M1 (dependent): the highest point of the region, or the correct pair solved. A1: p = 3/5. E1: R1 3/5, R3 2/5.
- **L-11** (11). Rows R1 (−4, 5, 4), R2 (2, −3, −1), R3 (−5, 4, 3); columns C1, C2, C3.
  - (a) [1] Explain "zero-sum game". E1: the two gains add to 0 for each outcome.
  - (b) [2] The column player's play-safe strategy, with a reason. E1: the column maxima 2, 5, 4 and their minimum 2, all correct. B1: C1.
  - (c) [1] Why the row player never plays R3. E1: R1 dominates it (the mark is lost if R2 is mentioned too).
  - (d) [7] The row player's optimal mixed strategy. M1: at least two expected gains attempted, one right. A1: all three, 2 − 6p, −3 + 8p, −1 + 5p, with p the probability of R1. M1: all three drawn. A1: correct. M1: the highest point of the region. A1: p = 5/14. E1F: R1 5/14, R2 9/14.
- **L-12** (13). Rows R1 (−2, 5, 3), R2 (3, −3, −1), R3 (−3, 3, 2); columns C1, C2, C3.
  - (a) [1] Explain "zero-sum game". E1: one player's gain is the other's loss for every pair of strategies.
  - (b) [3] Show there is no stable solution. B1: all row minima and column maxima. M1: the greatest row minimum −2 or the least column maximum 3. E1: −2 ≠ 3, so no stable solution.
  - (c) [1] Why the row player never plays R3. E1: R1 dominates it.
  - (d)(i) [7] The row player's optimal mixed strategy. M1: one expected gain. A1: all three, 3 − 5p, 8p − 3, 4p − 1, with p the probability of R1. M1: plots them for 0 ≤ p ≤ 1. A1: values at p = 0 and p = 1 clear. M1: where the first two meet, or their highest point. A1: p = 6/13. E1F: a statement of the strategy, R1 6/13, R2 7/13.
  - (d)(ii) [1] The value. B1: 9/13.
- **L-17** (13). Rows R1 (−3, −4, 1), R2 (1, 5, −1), R3 (−2, −3, 4); columns C1, C2, C3.
  - (a) [1] Explain "zero-sum game". E1: the two gains add to 0 for each strategy pair.
  - (b) [3] Show there is no stable solution. M1: row minima and column maxima. A1: all values, or the greatest minimum and least maximum picked out. E1: 1 ≠ −1.
  - (c) [1] Why the row player never plays R1. E1: R3 dominates it.
  - (d)(i) [7] The row player's optimal mixed strategy. M1: one expected gain. A1: all three, 3p − 2, 8p − 3, 4 − 5p, with p the probability of R2. M1: plots them for 0 ≤ p ≤ 1. A1: correct (mirror image condoned). M1: the highest point, using any two lines. A1: p = 3/4. E1F: R2 3/4, R3 1/4.
  - (d)(ii) [1] The value. B1 (CSO): 1/4.

**One game: play-safe or stability, dominance, then a mixed strategy**

- **L-3** (15). Rows A (4, −4, 0), B (−2, −5, 3), C (2, 1, −2); columns D, E, F.
  - (a) [3] Each player's play-safe strategy. B1: C or E. B1: both C and E. E1: all the row minima and column maxima shown.
  - (b) [1] Show there is no stable solution. E1: −2 ≠ 1, with both values stated.
  - (c) [1] Why the column player never plays D. E1: column E dominates column D.
  - (d)(i) [2] A second matrix is given for the column player: rows E (4, 5, −1), F (0, −3, 2); columns A, B, C. Explain why it is suitable. E1: the signs are changed, because the column player's gains are the row player's losses. E1: that player's gains are written as rows.
  - (d)(ii) [7] Using that matrix, the column player's optimal strategy. M1: two expected gains. A1: all three, 4p, 8p − 3, 2 − 3p, with p the probability of E. M1 (dependent): three lines. A1: all correct with values. M1 (dependent): the correct maximum from the graph. A1: p = 5/11. A1 (CSO): E 5/11, F 6/11.
  - (d)(iii) [1] The value of the game for the column player. B1: 7/11.
- **L-6** (13). x < 2; rows R1 (2, 6, 4), R2 (3, −3, −1), R3 (x, x + 3, 3); columns C1, C2, C3.
  - (a)(i) [1] The three row minima. B1: 2, −3, x.
  - (a)(ii) [3] Show there is no stable solution. B1: the column maxima 3, 6, 4. M1: max(row minima) = 2 and min(column maxima) = 3. A1 (CSO): 2 ≠ 3, so no stable solution.
  - (b) [1] Why the row player never plays R3. B1: R1 dominates R3 (x < 2, x + 3 < 6, 3 < 4).
  - (c)(i) [7] The row player's optimal mixed strategy. M1: two expected gains. A1: all three, 3 − p, −3 + 9p, −1 + 5p, with p the probability of R1. M1: two lines drawn for 0 ≤ p ≤ 1, both vertical axes to the same scale. A1: all three lines, with numbers on an axis. M1: the highest point of the region. A1: p = 2/3. E1F: R1 2/3, R2 1/3.
  - (c)(ii) [1] The value. B1: 7/3.
- **L-15** (14). Rows R1 (5, 2, −1), R2 (−3, −1, 5), R3 (4, 1, −2); columns C1, C2, C3.
  - (a)(i) [2] The row player's play-safe strategy, with a reason. E1: the row minima −1, −3, −2. B1: R1.
  - (a)(ii) [2] Show there is no stable solution. M1: the column maxima 5, 2, 5 and their minimum 2. A1: 2 ≠ −1, so no stable solution.
  - (b) [1] Why the row player never plays R3. E1: every entry of R3 is less than that of R1.
  - (c)(i) [3] With R1 probability p and R2 probability 1 − p, the three expected gains, simplified. M1: any one unsimplified. A1: one simplified. A1: all, 8p − 3, 3p − 1, 5 − 6p.
  - (c)(ii) [2] Draw them for 0 ≤ p ≤ 1. M1: at least two lines. A1: all correct, with values at p = 0 and p = 1.
  - (c)(iii) [3] Hence the optimal mixed strategy. M1: solves 3p − 1 = 5 − 6p (the highest point of the region). A1 (CSO): p = 2/3. E1F: R1 2/3, R2 1/3.
  - (c)(iv) [1] The value. B1: 1.
- **L-16** (12). A computer game. The player picks a car S1, S2 or S3 and the computer picks road conditions C1, C2 or C3; entries are the player's points. Rows S1 (−2, 2, 4), S2 (2, 4, 5), S3 (5, 1, 2). The player wants the most points and the computer tries to stop that.
  - (a) [2] Why the player never picks S1, and why the computer should not choose C3. E1: S2 dominates S1. E1: C2 dominates C3.
  - (b) [4] Find the play-safe strategies in the 2 × 2 game left, and hence show there is no stable solution. M1: a correct method for either side. A1: S2. A1: C2. E1: 2 ≠ 4, so not stable.
  - (c)(i) [3] S2 has probability p and S3 1 − p; the expected gain against each remaining road condition. M1: an expression. A1: 5 − 3p. A1: 1 + 3p.
  - (c)(ii) [2] The p that maximises the player's points. M1: equates the two. A1: p = 2/3 (the scheme prints three codes).
  - (c)(iii) [1] The expected points. B1: 3.
- **L-18** (11). Rows P1 (4, 3, 5), P2 (−1, 5, −2), P3 (1, 2, 3); columns Q1, Q2, Q3.
  - (a) [3] Show there is no stable solution. M1: the row minima or the column maxima. A1: all correct. A1: 3 ≠ 4, so no stable solution.
  - (b) [1] Why the row player should not play P3. E1: P1 dominates P3.
  - (c) [7] The row player's optimal mixed strategy. M1: at least two expected gains. A1: all three, 5p − 1, 5 − 2p, 7p − 2, with p the probability of P1. M1: plots them for 0 ≤ p ≤ 1. A1: correct graph. M1: the highest point of the region below the lines. A1: p = 6/7. B1F: P1 6/7, P2 1/7.
- **L-25** (11). Rows I (5, 1, 3), II (2, 5, 4), III (4, −1, 2); columns I, II, III.
  - (a) [2] Show there is no stable solution. A1: max(row minima) = 2 ≠ 4 = min(column maxima). The scheme prints only this one code.
  - (b) [1] Why the row player never plays III. E1: row I is greater in every column.
  - (c)(i) [7] The row player's optimal mixed strategy, in exact fractions. M1: p for I and 1 − p for II. A1: the three gains 3p + 2, 5 − 4p, 4 − p. M1, A1, A1: a graph, or solving the three pairs (p = 3/7, 1/2, 1/3). B1F: chooses the middle value, p = 3/7. B1F: I 3/7, II 4/7.
  - (c)(ii) [1] The value. B1: 23/7.

**Dominance, then a mixed strategy, with no stability part**

- **L-2** (12). Rows A (−2, 0, 3), B (3, −2, −2), C (4, 1, −1); columns D, E, F.
  - (a) [1] Why the row player should not use B. E1: row C is greater than row B.
  - (b) [7] The row player's optimal mixed strategy and the value. M1: two expected gains. A1: all three, 4 − 6p, 1 − p, 4p − 1, with p the probability of A. M1: three lines. A1: with values shown. M1: the correct maximum from the graph. A1: A 2/5 and C 3/5, both stated, from equating the correct two expressions, with M2 scored. B1: value 3/5.
  - (c) [4] The column player's optimal mixed strategy. M1: an expected loss in p, q and 1 − p − q. M1 (dependent): both set equal to the value. A1 (CSO): q = 4/5 (or p found). E1: D 0, E 4/5, F 1/5, all three and only with that A1. The scheme also allows D = 0 to be argued first.
- **L-19** (13). Rows I (4, −1, 2), II (2, 3, 1), III (1, −2, 1); columns I, II, III.
  - (a) [1] Why it is never best for the row player to use III. E1: row I or row II beats row III.
  - (b)(i) [7] The row player's optimal mixed strategy. M1: probabilities p and 1 − p. A2,1,0: the gains 2 + 2p, 3 − 4p, 1 + p. M1, A1: a graph. A1: p = 2/5. B1: I 2/5, II 3/5.
  - (b)(ii) [1] Show the value is 7/5. B1: 1 + 2/5.
  - (c) [4] By considering the column player's mixed strategies, show that II is played with probability 1/5. The scheme prints two routes together, with more codes than marks: M for the column player's probabilities (I taken as 0, or all three kept), M and A for expected returns set against 7/5 or against each other, A for II = 1/5.
- **L-24** (11). Squash: each player chooses a boast (B), drop shot (D) or lob (L). Rows B (12, 5, 2), D (5, −2, −3), L (8, 10, 13); columns B, D, L.
  - (a) [2] Which shot the row player should not play, with a reason. B1: the drop shot. E1: the boast row or the lob row beats it.
  - (b) [8] By considering mixed strategies, the ratio in which the other two shots should be played. M1: p for B and 1 − p for L. A1: the three gains. A1: simplified, 4p + 8, 10 − 5p, 13 − 11p. M1, A2: a graph. B1: identifies the maximum. B1: p = 2/9. B1: boast to lob 2 : 7. The codes total 9.
  - (c) [1] The value. B1F: 80/9.

**Explain the reduction, then both players' strategies and the value**

- **L-20** (11). Rows I (1, 2, 2), II (3, 1, 7), III (2, 3, 6); columns I, II, III.
  - (a) [2] Explain why the matrix reduces to rows (3, 1) and (2, 3). E1: for the row player, III dominates I. E1: for the column player, I (or II) is better than III.
  - (b) [9] Both players' optimal strategies and the value. M1: p and 1 − p. M1: a return in that form. A1: both returns. A1: p = 1/3. B1F: value 7/3. M1: q and 1 − q. M1: a return in that form. A1: the equation. A1: q = 2/3.
- **L-27** (12). Rows I (5, 2, 7), II (4, 1, 5), III (3, 5, 6); columns I, II, III.
  - (a) [3] Explain why the matrix reduces to rows (5, 2) and (3, 5). M1: either comparison, such as row I beating row II. A1, A1: with the column comparison, III never being used by the column player.
  - (b) [9] Both players' optimal strategies and the value. M1: the row player's probabilities and an equation or graph. A1, A1. M1. A1: p = 2/5. M1: the column player's probabilities. A1: their equation. B1: q = 3/5. B1: value 19/5. If the two players are swapped, at most 7 marks.

**A mixed strategy, the value, then the column player's strategy**

- **L-9** (13). Rows R1 (7, 3, −5), R2 (−2, −1, 4); columns C1, C2, C3.
  - (a)(i) [7] The row player's optimal mixed strategy. M1: one expected gain. A1: all three, 9p − 2, 4p − 1, 4 − 9p, with p the probability of R1. M1: two lines drawn. A1: all correct for 0 ≤ p ≤ 1. M1: the highest point of the region. A1: p = 5/13. E1: R1 5/13, R2 8/13.
  - (a)(ii) [1] Show the value is 7/13. B1: the calculation must be seen.
  - (b) [5] Given the value 7/13, the column player's optimal mixed strategy. M1: any correct expected value. A1: either equation simplified. M1 (dependent), A1 (CSO): q = 9/13, p = 0. E1: C1 0, C2 9/13, C3 4/13.
- **L-13** (13). Rows R1 (−3, 2, 3), R2 (2, −1, −4); columns C1, C2, C3.
  - (a)(i) [7] The row player's optimal mixed strategy. M1: one expected gain. A1: all three, 2 − 5p, 3p − 1, 7p − 4, with p the probability of R1. M1: two lines drawn. A1: values at p = 0 and p = 1 clear. M1: the highest point. A1: p = 1/2 (a special case gives B1 if only read from the graph). E1F: the strategy, R1 half the time.
  - (a)(ii) [1] Show the value is −1/2. B1 (CSO): p = 1/2 in correct expressions.
  - (b)(i) [1] The column player uses C1 with probability p and C2 with q; the probability of C3. B1: 1 − p − q.
  - (b)(ii) [4] Given the value −1/2, the column player's optimal mixed strategy. M1: the left side of either equation. A1: either equation simplified. A1 (CSO): p = 7/12, q = 0. E1: C1 7/12, C3 5/12.

**No stable solution and a dominated row, then the column player's strategy from a given value**

- **L-22** (10). Rows I (1, 3, 6), II (6, 1, 1), III (7, 4, 2); columns I, II, III.
  - (a) [3] Show there is no stable solution. M1: the row minima. A1: the column maxima, with greatest minimum 2 and least maximum 4. E1: 2 ≠ 4.
  - (b) [2] Why the row player never uses II, and the reduced matrix. B1: III beats II. B1: rows (1, 3, 6) and (7, 4, 2).
  - (c) [5] The value is 18/5; find the column player's optimal strategy (the row player's is not required). M1: probabilities p, q, 1 − p − q. A1: one equation. A1: the other. A1: q = 4/5, p = 0. B1: I 0, II 4/5, III 1/5.

**Linear programming and Simplex inside a game (A level only, J)**

- **L-23** (18). Rows I (4, 2, 6), II (2, 10, 1), III (3, 1, 5); columns I, II, III. The row player's probabilities are p1, p2 once III is removed, v is the value, p1 + p2 ≤ 1 and p1, p2 ≥ 0.
  - (a) [1] Why the row player never uses III. E1: I dominates III.
  - (b) [3] Three inequalities in the form v ≤ ap1 + bp2. B1 each: v ≤ 4p1 + 2p2, v ≤ 2p1 + 10p2, v ≤ 6p1 + p2.
  - (c)(i) [4] One Simplex iteration from a printed initial tableau with columns P, v, p1, p2, r, s, t, u, value and rows (1, −1, 0, 0, 0, 0, 0, 0, 0), (0, 0, 1, 1, 1, 0, 0, 0, 1), (0, 1, −4, −2, 0, 1, 0, 0, 0), (0, 1, −2, −10, 0, 0, 1, 0, 0), (0, 1, −6, −1, 0, 0, 0, 1, 0). M1: row reduction. A1: only one non-zero entry left in the v column. A1: top row. A1: all correct. The three constraint rows tie at ratio 0 and this scheme pivots on the second of them (the t row), where C-5 and C-12 print a pivot on the first. The top-row and all-correct marks are starred "or equivalent", and the report says whole-number working was not penalised. This is the only printed sign here that another tied pivot may be accepted (J).
  - (c)(ii) [1] Why the tableau is not yet optimal. E1: there are negative values in the top row.
  - (c)(iii) [3] After two more iterations the rows are (5, 0, 0, 0, 18, 4, 1, 0, 18), (0, 0, 0, 10, 2, 1, −1, 0, 2), (0, 0, 10, 0, 8, −1, 1, 0, 8), (0, 5, 0, 0, 18, 4, 1, 0, 18), (0, 0, 0, 0, 14, −13, 3, 10, 14). Show the value is 18/5 and find the row player's strategy. B1: 18/5. B1: p1 = 4/5. B1: p2 = 1/5.
  - (d) [6] Given the value 18/5, and by considering mixed strategies, the column player's optimal strategy. M1: probabilities p, q, 1 − p − q. M1: equations set to 18/5. A1: the pair simplified. B1: q = 1/5. B1: p = 4/5. Only five codes are printed.
