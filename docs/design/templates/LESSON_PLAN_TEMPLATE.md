# Lesson plan (for a deck)

Fill in what you have; leave out what you don't. House rules for the shape of a deck are in `../LESSON_STYLE.md`. Anything missing, the agent chooses, and says so in the slide's short brief. A rough list of slide ideas is a perfectly good plan.

**Lesson:** <topic> · **Class / year:** · **Length:** <minutes> · **Tool it uses (if any):** <tool>

**Objective:** what pupils can do by the end.

**Starting point:** what they should already know, and anything they usually get wrong.

**Class profile:** the set and attainment, the calculator (which model), how much writing they can do in a lesson, and the pace you want (for example "one lesson; no book set longer than nine questions"). The numbers, the amount of practice and the wording are sized to this, so a first draft is not too long, too easy or too full of jargon.

**Flow** (one line per step; the slide type is optional, see `../SLIDE_FEATURES.md`)

| Min | What happens | Slide type |
|---|---|---|
| 5 | Starter: … | Retrieval starter |
| 10 | Teach: … | Board |
| 10 | Practise: … (numbers to use or avoid) | Fixed question set |
| 5 | Check: … | Exit ticket |

**Question forms** (the help each question gets, written out as it will appear, one example per level of help; Claude shows these on the look card):

| Where | Help | As it appears |
|---|---|---|
| Whiteboard 1 | partly completed | `List all the factors of 48.` then `1 × 48`, `2 × 24`, `3 × □` ... |
| Whiteboard 2 | a count, small and grey | `List all the factors of 60 (6 pairs).` |
| Whiteboard 3 | none | `List all the factors of 30.` |
| Book work | the number, a tiny grey hint under it | `28` with `Hint: 3 pairs` under it; the last three have no hint |

**Numbers already used** (the worked examples and discussions). No question asks about them; no number is asked about twice inside a section; the exit ticket uses numbers used nowhere else. The build script asserts all three.

**Look card:** before the whole deck is built, Claude shows one slide of each kind in every state (`npm run deck -- looks <script>`). Say yes, or say what to change, on those pictures.

**Words and definitions to teach:** …

**Must include / must avoid:** …


## Agent notes

Harry can give the route in ordinary language. The agent records the chosen example and what to transfer in one line. For automatic checks in build and verify, add the following HTML comments to `specs/decks/<id>.md` using the actual reference ID and ordered slide IDs or distinctive titles. Omit any unused line.

    <!-- reference-deck: ratio-sharing -->
    <!-- teaching-order: Sharing a total > A known share > A difference > Mixed -->
