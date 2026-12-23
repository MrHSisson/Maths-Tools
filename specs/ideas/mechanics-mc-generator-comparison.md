# MC Work, Energy and Power: Knowledge Base against the app

Proposals only; nothing here is decided. Compared with [the MC Knowledge Base](../knowledge/reruns/MC/guide.md) (23 December 2026). **Ran** means I ran the generators and checked the output. **Read** means I inferred it from the code or records.

## Verdict

The single-skill practice is broad and its arithmetic is sound: work, KE and GPE, falls, P = Fv, steady speeds on slopes, Hooke's law, elastic energy and "dropped from the support" are all there, and my own solver agreed with nearly every answer. Four faults need fixing first: half the default Level 2 Conservation questions never ask anything, a third of the default Level 3 Work-Energy questions give the answer away, "distance slid" often sends the particle through the wall, and cranes drive along roads. The larger gap is the exam side. MC has no exam-style questions at all, so there are no linked parts, marks, circle-your-answer items, "fully justify", assumptions or verdicts. Angled pulls on rough ground and the proof of the elastic energy formula are missing, and vertical strings only ever start from the support.

## What the app holds

| Item | State |
|---|---|
| Work Done (`/work-done`), Energy (`/energy`), Power (`/power`), Elastic Strings and Springs (`/elastic-strings`) | **Live**: 15 sub-tools, 43 sub-tool levels |
| Studio pages for the four tools | Listed only in Developing-tools mode, but the live addresses **open the Studio page by default**; Classic shows if chosen (ran) |
| Flashcards, MC deck | **Live**: 70 cards (62 text, 8 diagram) |
| Specification hub | Live, all seven statements linked |
| Exam-style practice | **None** for MC; only MA has it (read) |
| Print | Saved questions one at a time, with worked answers; no worksheet batch. A question saved with its picture hidden, which is the default, prints without it (read) |
| Decks, lessons, Depth bank, stored exam questions | None found (read) |

**How I checked (ran):** 348,250 questions covering every sub-tool, level and option choice, at the pages' default options, with each choice changed in turn, and with everything ticked. I re-solved more than 200,000 from the wording alone, reaching every sub-tool. No generator threw an error, and all the maths strings I tested display. I read one full working per sub-tool level, and ran the seven MC test files (89 tests, all pass). In a browser I confirmed that all four live pages load in both designs, and saw fault 1 on the Classic page. I did not check pictures or printed pages.

## Coverage: the exam families

Entries are the KB's (138). Marks are my own totals from its exam record.

| KB family | Entries (marks) | Cover | What is there, and what is short |
|---|---|---|---|
| F1 circle-your-answer | 15 (15) | **Missing** as a format | The facts are practised; no four options, no graph-area item |
| F2 gravity-only energy | 19 (145) | **Partly** | Falls, throws, smooth slopes. No linked chain with marks, assumptions, claims to judge, or throw at an angle (KE at the top is not zero, C-6) |
| F3 resisted motion | 7 (69) | **Partly** | Resistance on a road or slope. No throw upwards against air resistance (C-9, L2-13), slide then rough level (C-42, L2-26) or comment on a constant resistance |
| F4 angled pull, rough surface | 3 (29) | **Missing** | Angled pull is work only; the normal reaction never changes |
| F5 variable force into energy | 2 (15) | **Partly** | A vehicle's speed or stopping distance. Never finds a constant from an energy change, or comments on the model |
| F6 static Hooke | 1 (2) | **Well** | |
| F7 elastic, horizontal | 11 (130) | **Partly** | Release, speed at natural length, friction. Friction is given, never μ; no "next rest: does it stay?" (L1-12), string slack at first (L1-24) or joined bodies (L1-6) |
| F8 elastic, vertical or inclined | 20 (213) | **Partly** | Dropped from the support only. Never released already stretched, never finds λ or natural length by energy, no rise after going slack, no verdict |
| F9 elastic maximum speed | 2 (17) | **Partly** | Vertical or smooth slope. No rough slope (C-7), no effect of drag |
| F10 proof of λe²/2l | 4 (55) | **Missing** | One flashcard only |
| F11 vehicle, level road | 18 (138) | **Well** as skills | Maximum speed, k, acceleration at another speed. Missing: linked parts, the justification mark, k from a stated resistance (C-38), comparing two models (C-15) |
| F12 vehicle on a slope | 6 (45) | **Partly** | Steady speed up or down; kv uphill only (C-52 is downhill); acceleration used only to find the angle |
| F13 pump | 2 (9) | **Partly** | Power from flow. Not the reverse, water speed from power (C-28) |
| F16 direct work | 2 (6) | **Well** | |
| F14 circular, F15 oscillation | 26 (291) | Not MC's | Belong to MD and other topics |

## Coverage: textbook question types

S numbers are the KB's style register. My matching, from the questions generated.

| Cover | Types |
|---|---|
| **Well** | Work and units (S01–S05, S07, S10), angled force (S11–S14, S96), work and energy on a slope (S15–S21, S23, S24, S34, S38, S45), KE and GPE (S25–S29, S39–S41), work–energy on the level (S30–S32, S36), falls and throws (S42, S44, but see fault 1), average power (S51–S54), P = Fv (S55–S58, S86), integrals (S64–S66), Hooke (S70–S73), EPE (S75–S78), drop from support (S79, S81, S82), two fixed points (S91), power on a slope (S94, S95, S109), motion data (S89, S90) |
| **Partly** | Rough table (S102, no μ), smooth slope with a string (S93, no equilibrium distance), rough slope (S98, finds μ or distance, not the angle), kv² but not kv^½ or kv^(3/2) (S61), speed from an acceleration (S60, constant resistance, so no quadratic), kv on a slope (S101, uphill only), stages (S06, level only), resistance on a slope (S37, S46, S47, force only), pulley (S48, speed or tension, not height), up a smooth slope (S99, stopping distance only), constant power from rest (S62, time only), constant force plus kx (S68, a drive, not a brake), train (S87), vertical string positions (S106) |
| **Missing** | Two resistances together, or a lift against one (S08, S09), force through a thickness (S35), assumptions (S43), upper limit for a 1/x force (S67), rope slack at first (S108), rest-to-rest journeys (S49), hill climb in parts (S50), greatest acceleration (S59), vector displacement at maximum power (S63), numerical cubic (S69), two parallel strings (S74), already stretched and released (S80), sphere on a spring (S83), proofs (S84, S88), choose the right energy equation (S85), string on a rough slope (S92), strap up a slope (S97), up and back on a rough slope (S100), slack then "does it reach?" (S103), two particles through a hole (S104), bungee v² and critique (S105), stages with "does it stay?" (S107) |

## Errors and misleading output (all ran)

Seeds are test seeds (`src/tests/seededRandom.ts`) with the page's default options, not share links. Percentages are of 1,500 questions at that level. Fix 1–4 first.

1. **The question is missing.** Energy, Conservation, Level 2: every "maximum height" question gives the throw, then "Give your answer to 3 significant figures", and never says what to find. **50%** of default questions. Seed 1 (the answer is 11.5 m).
2. **The answer is given away.** Energy, Work-Energy, Level 3, "the work done by the driver": the prompt states the driving force and the distance, then asks for the work twice in two sentences. **33%** of default questions. Seed 1: 300 N over 130 m, answer 39 000 J.
   - The app works back from a rounded speed instead, so about one in ten disagrees with force × distance. Seed 28: 2830 J against 2800 J.
   - With Forces set to "Resistance only" there is no driving force, so the true answer is 0 and the app prints rounding error. At Level 2's default settings with only "work" ticked, seed 1 answers 13 800 J.
3. **The particle slides through the wall.** Elastic Energy, Level 3, "distance slid after the string goes slack": the string is fixed to a wall, yet **61%** of these questions slide further than the natural length. Seed 199: a 0.6 m string, 25 m slide. In 41% the slide passes twice the natural length, so the string would be taut again.
4. **Cranes used as cars, with almost no resistance.** At Level 2 a crane is driven along a road in 18% of Force and Speed, 23% of Motion Data and 13% of Slope questions. Vehicles of 800 kg or more get a resistance of 5 N or less in 9–12%. Force and Speed seed 4: 800 kg crane, 3 N. Work and Gravity seed 6: a crane falls 5 m.
   - With story and standard units, climbers and cyclists get "its engine" (Force and Speed, Level 1, seed 6), and skiers and balls travel along roads.
5. **Impossible slopes.** Work-Energy, Level 3: the road rises or falls by at least its own length in 6% of questions, and by more than half its length in another 8%. Seed 4: rises 24 m in 20 m. Several Forces does it too with standard units (Level 1, "journey", seed 13).
6. **Wrong question for the answer.** Conservation, Level 3, slope, with only "maximum height" ticked: the prompt asks for the speed at the bottom, the answer is a height in metres. Every question; seed 1 says 13.1 m where the speed is 33.7 m s⁻¹.
7. **Half an answer.** Work, Force at an Angle, Level 3: asks for the work **and** the average power, but the answer line gives only the power (51% of questions; seed 5). The work is in the steps.
8. **"Brakes alone" with a resistance.** Power, Motion Data, Level 2, 15% of questions: the stem gives a constant resistance, then says the vehicle is "slowed by its brakes alone". The answer subtracts the resistance (seed 1).
9. **One stock question instead of the one asked for.** When the numbers do not work out, Power shows the same car question. Default Level 2: 8% of Force and Speed (seed 2), 13% of Slope (seed 2). With "new power" chosen it is 26%, and it asks for a resistance.
10. **Choices that do nothing.**
    - Force and Speed, Level 3, with resistance kv: power, force, speed, resistance and new power all give "find k".
    - Hooke, Level 3, between two strings: always the extension of AP.
    - Conservation, Level 3 slope: "projected upwards" gives a downward question, and the four-part chain never appears.
    - Average Power, Level 3: "work" or "time" changes nothing for the pump or accelerating questions.
11. **Wording and layout in the steps.**
    - Falling body: "work done by gravity is weight × height **gained**" (half of Work and Gravity).
    - "−300 000 − −680 000" in the last step (every default Work-Energy Level 2 question).
    - Unrounded values such as 1 952.94117647 N (Slope, Level 1, seed 7).
    - A hanging **spring** is asked for "the length of the string" (Hooke, Level 3, seed 18).
    - F = kx¹, and k with no units (Variable Force, "kxⁿ").
12. **Rounded data moves the angle.** Finding the angle from work to 3 s.f. gives an answer different from the angle used in 59% of cases, by up to 1° (Force at an Angle, Level 3, seed 1118: 8.98° where the drawing's angle is 10°). The answer is right for the data given, but the revealed picture shows the other value (read).

**Smaller:** KE "gain or loss" is always a gain, and with story and standard units can be 0 J (KE and PE, Level 3, seed 13). "Two stages" sometimes has the same resistance in both (6%). About a quarter of "3 significant figures" answers show fewer figures (1.3 kg, not 1.30 kg). One fixed-points answer in 958 was out in the third figure.

## Exam wording and marking

- **Accuracy.** The app always asks for 3 s.f. and offers g = 9.8 or 10. The KB records 2 s.f. expected with 9.8 and 1 s.f. with 10 in some entries (E14; C-17, C-48). C-6 uses 9.81, which the app never offers.
- **"Fully justify"** (C-10, C-21, C-35, C-41) carries a mark for zero acceleration or drive = resistance. The app's steps say it, but no question asks for it.
- **"Energy method required"** is in many stems (KB §7.3). It never appears in a prompt, nor does a warning that constant-acceleration equations score nothing there.
- **"Show that"** exists only for vertical or inclined strings, switched off by default. It is then followed by "Give your answers to 3 significant figures".
- **Assumptions, refinements, comments, verdicts:** none in 348,250 questions. The KB tags 46 of 138 entries for these.
- **"Light".** About 70% of string questions say only "an elastic string"; spring questions say "a light spring". Exam stems say "light" for both.
- **Two roots.** The steps take the positive root, but the other root is always negative. Students never choose between two possible roots (C-54, L1-26).
- **No marks anywhere**, and no algebraic answers (C-12, C-49).

## Flashcards (read all 70)

I found no wrong formula or fact. To fix or add:

- `mc3-root` and `mc1-slope-angle` ask for "the common mistake", but the back gives only the right method.
- `mc2-full` leaves out elastic energy, so it fails for string questions. Say "with no elastic string", or add the term.
- **Missing cards**, each a repeated examiner point: friction uses the distance moved, not the extension; an angled pull changes the normal reaction; elastic energy may remain at the start or the next rest; drive is P/v at the **new** speed; give a reason when rejecting a root; the air-resistance and particle assumptions; accuracy to match g; what "energy method" rules out.

## Over-represented or beyond the sources

- Coupling tension in a train, and work as a scalar product from position vectors: I found neither in the KB's MC question types (S87 asks for resistance and maximum power, S63 for work after a power step). Keep as extension, not core.
- Displacement as a function of time (S89), speed–time graph power (S90) and trigonometric forces (S64) are textbook types with no matching exam entry in the families above.
- Hub note on MC4, "the most common legacy M2 topic": the KB does not support this. It tags 30 entries for Hooke's law and 84 for work–energy.

## Thin variety (ran)

| Default options | Different questions in 1,500 |
|---|---|
| Variable Force, Level 2 | 215 |
| Variable Force, Level 1 | 493 |
| Force and Speed, Level 1 | 570 |
| Conservation, Level 1 | 646 |

The other levels give at least 1,050. Structure is thinner than numbers: Conservation Level 1 is always "speed on reaching the ground".

## What I would do, in order (my judgement)

1. **Fix faults 1–4.** They are at default settings on live pages. The first two are small wording changes; the others need tighter number ranges.
2. **Fix faults 5–10**, and add a test that every prompt asks something and every choice has an effect.
3. **Build exam-style practice for MC**, as MA has, with marks: gravity-only energy (F2), vehicle at maximum speed then acceleration (F11), elastic release (F7, F8). These three areas hold 68 of the 112 MC entries.
4. **Open up the elastic starts:** released already stretched, thrown, find λ, slack then "does it reach?", μ instead of a given friction force.
5. **Add the angled pull on rough ground** (F4) and a throw against air resistance (F3).
6. **Add short written parts:** assumption, justify, comment, verdict. They reach across most families.
7. **Correct the three flashcards and add the missing ones.** Quick, and it covers points no generator tests.
8. **Add the proofs** (F10, S88), downhill kv, and an accuracy option that matches g.
