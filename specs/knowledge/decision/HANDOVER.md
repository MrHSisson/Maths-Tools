# Handover: read all of this before planning or starting anything

Written 24 Dec 2026, after two long sessions: the Mechanics reruns (MA to ME) and the Graphs (DA) session. It records how the current standard was reached, so a new session starts there and does not make the owner go through it again.

**After reading, before doing anything:** tell the owner in a few plain lines the standard you are working to, where things stand, and what the next step would cost. Wait for a yes. Then read [RUNBOOK.md](RUNBOOK.md), [agents/](agents/README.md) and `../reruns/audit-criteria.md`, and open one finished topic (`../reruns/DA/`, `../reruns/MD/`) to see what "done" looks like.

## 1. What a knowledge base is for

In the owner's words: "it just has to be able to be a source I can ask too and you reply from, rather than me having to go through 3 textbooks and 100+ exam questions". It also feeds tools, decks and exam question generators, so an error in it is repeated everywhere.

The bar, in the owner's words: "there is no true blockers. Nothing is catagorically wrong on a generalised scale, and the only discrepancies are potentially mistyped numbers, a slightly wrong count or minor details."

A **blocker** changes what would be built or what a built question may ask. A **discrepancy** does not (`../reruns/audit-criteria.md`, addendum). Be able to answer from the folder alone: where each book starts and in what order; the typical exam chains; formulas and variants; key vocabulary; how students go wrong.

## 2. How Mechanics got there (so it is not repeated)

1. **Original process** (four layers, `../workflow.md`): extraction, extraction audit, consolidation, its audit. Superseded for these topics.
2. **First rerun guides** were organised around generator families and abstracted rules as pages were read. Audit returned them: rules and conditions wrong, errors in the exam record. They also could not answer simple questions about chains, formulas or vocabulary. **Format rejected.**
3. **Roadmap plus catalogues.** The owner asked for "a conglomerate textbook/roadmap of the topic, the ways it is examined and the ways students go wrong" and, as well, "the complete sort of indexing and cataloguing". No generator material, no invented textbook exercises.
4. **Overview first.** Writing chronologically then generalising kept producing rules that broke on later examples. Now: read every source, make a case table, only then write statements that hold for every row.
5. **General marking rules** kept producing blockers.
6. **Counted evidence** ("12 of 14 give the mark") replaced them and **still** produced blockers: about half the schemes say nothing either way, so the counts were inference, and two readers got very different numbers from the same schemes. **Dropped.**
7. **Exam chains** replaced all of it (section 5), then a loose layer of **question styles** on top, after the owner asked whether so many chains really shared nothing.
8. Also learned: confidence scores given to the owner were too high; only a few chains got a mark-by-mark check (DA now checks every one).

Mechanics took about 34 agent audit reports and about 18,800 lines of record.

## 3. How DA went, and the mistakes not to repeat

1. **A one-pass knowledge base was written by the main session and presented as one.** It was not audited, past sessions had not been searched, and it was under 500 lines. The owner rejected it: "I don't think you have completed this to the standard of the mechanics". It is in `../reruns/DA-first-pass/`; do not build from it.
2. **The second plan was still too light.** "I currently do not believe you are working to the correct scale I am looking for and believe you are going to end up cutting corners." Only after reading the earlier sessions was the process right.
3. The first pass had already repeated a Mechanics mistake: a general rule ("these questions are 4 to 7 marks and always end the same way") that its own records disproved.
4. **Full run**, agents, about 3,000 lines. **Nine blockers** were found and fixed:

| Round | Blocker | Lesson |
|---|---|---|
| 1 | Adjacency matrix described only as square; five legacy questions use a two-set table | Cover every form of a representation |
| 1 | Only two ways to show a graph is not Hamiltonian; two examined ways missing | Method lists must cover every entry of the kind |
| 1 | No way to show a graph is planar by Kuratowski, which textbooks ask | Check both directions of "show that" |
| 1 | Isomorphism definition missed matching repeated edges and loops (one textbook has the same fault) | Test definitions on edge cases; books can be wrong |
| 2 | Roadmap row counted components only for "connected", not Eulerian or Hamiltonian | Summaries can contradict correct catalogues |
| 3 | "Counting faces cannot rule out planarity": the edge bound does | Absolute statements in new text |
| Chain check | A chain part dropped the condition y ≥ x from an earlier part: five answers instead of three | Carry every given into each part |
| 4 | New degree rule false for complete graphs | Fixes introduce errors |
| 4 | Legacy row lost "vertex A" and "positive integer" | Fixes introduce errors |

**The audits found no blocker in the builders' exam records.** Put checking effort on summaries, chains and changed lines.

5. Smaller slips in the run: one fixer opened an old record folder it was told to leave; `handoff.mjs DA --verify` failed because the old HTML parts had not been downloaded, so PDF hashes were checked against the manifest by script instead.

## 4. The owner's decisions (keep them)

- "no marks marking needs assigning to textbook questions. We should only be working with exam style questions."
- "mark allocation should bias the current spec and not the legacy spec. If discrepancies arrive due to legacy spec, we note but move in favour of current questions."
- "We do not guess, our exam questions are going to be built entirely off of exam chains that we see. So if there is a 3 part question, we give me the marks where that original 3 part question gave marks."
- "Marks will always be noted as speculative... They are guided marks from exam style questions. Not exam board backed."
- Clashing schemes: "note all of the different criteria and bias towards either the most recent or most commonly occuring", and the owner resolves them with you, unless an earlier part of the question explains the difference.
- "a question from 15 years ago shouldn't sway our ability to create questions that match today's styles." Legacy only adds variations.
- "We don't need one golden thread of rules, we look at the rules of each question style individually."
- Styles are "in addition too this layer" and "not gospel". Regrouping chains waits until building.
- Knowledge Base work: thoroughness outranks token savings (CLAUDE.md). Still give the cost first (section 7).

## 5. The finished shape of a topic

`../reruns/<TOPIC>/`: guide, roadmap (a combined textbook: ideas in order, how examined, how students go wrong), catalogues (lookup, counted over every entry), cases (every textbook example and exercise), books-notes, exam-record-current, exam-record-legacy (every entry solved before its scheme is read), chains (parts, order, marks and what each mark is for, from real current questions), styles, coverage, correction-register, agent-audit/. Published on the Knowledge Base tab (`api/_knowledgeTopics.ts`) with an honest status: built and audited by agents, not independently approved.

No general marking rules, no counted marking tables, no percentage confidence, no copied question text, no names of people or schools.

## 6. Running a topic

1. **Agree the run and its size with the owner.** One topic per session.
2. Download the sources from the private Drive index in the topic's `sources.json` into temporary storage outside Git; check PDF hashes against `manifest.json`; open one page of each kind; record paper series, year and level if printed (DA's packs print none).
3. Three builders in parallel (current, legacy, textbooks).
4. Check their files and counts yourself, then one synthesis writer.
5. Audit round 1: three fresh auditors. Fix. Publish.
6. Audit round 2: three fresh auditors, stronger model. Fix.
7. Any blocker: check the whole family, and a fresh check of what changed.
8. Chains and styles, then the chain check (every chain against its pages). Fix.
9. Changed-lines check until a pass finds no blocker. Then status, patch note, planner Build Log.

While agents work: never run a fixer on files an auditor is reading; auditors commit nothing and never see each other's reports; report blockers to the owner as they arrive; an agent's report is information, not the owner's approval. DA used 18 agent runs in all. The instructions they worked from are in [agents/](agents/README.md).

## 7. Usage

- The owner was surprised by DA's usage. **Say the expected size before starting, and get a yes.**
- On the session counter at API prices: the Mechanics session (five topics) about $391; the whole DA session about $72, including the exam tool and dashboard work. Another counter read the DA session somewhat higher.
- DB to DG: DB 404 pages and 141 entries, DC 234/53, DD 434/117, DE 246/50, DF 200/46, DG 131/26, against DA's 214/90. Roughly five to eight times DA in total.
- The owner cannot be told a weekly percentage from inside a session; they check Settings, then Usage, before and after a topic.
- The owner's worry: ending with knowledge bases and no usage left to build. But knowledge bases are best done while usage is plentiful. Agree a ceiling, and order topics by which tools come first.
- Never leave a topic half built.
- Savings to **propose, not assume**: round 2 checks summaries against records, opening pages only where needed (risk: a record error slips through); reuse solved entries where packs overlap (DA's legacy pack holds many network questions); a new session per topic.

## 8. Exam questions and practice tools (the other work from this session)

What the owner decided, using mechanics Dimensional Analysis as the first case:

- **Exam questions keep their own tab**, not merged into practice. Practice is "specific, targeted practice"; exams build "questions similar to those they will actually face".
- The exam tab has a **Randomise button** across all chains (not an "any AS question" option), and chains are grouped into categories with subcategories shown.
- **Mock the layout behind the developing-tools gate first**, before generators.
- **Exam generators draw on the practice generators**, so a new question kind must work with the practice levels and Question Options too. Explain the current structure and what is added before building.
- Generators must be rich, not static verbatim questions: **10 or more natural wording styles**, "Not just awkwardly tweaked". Invented scenarios are allowed if labelled simulated and about fictional devices. The owner reviews the whole tool when done.

State: `/dimensional-analysis-exam` is built (commit 120aafd), developing-tools only, **not yet reviewed**. Details in `specs/dimensional-analysis.md`. Still to do: offer the new question kinds in the practice tool; four powers with one given; retire the old exam sub-tools on `/dimensional-analysis` once approved (two of them have faults). After the last wording fixes the samples were not re-read.

## 9. Working with the owner

- Short, plain, direct answers; layman terms when asked. Lead with the answer.
- Say what was not checked or not done, without being asked.
- When the owner refers to earlier work, search past sessions before answering.
- Ask before spending heavily, merging, or adding tasks to the dashboard.

## 10. Where things stand

- DA: merged (PR #229). Six mark-scheme points to settle at the end of `../reruns/DA/chains.md`. Not approved by a person. 29 of its 30 chains rest on one current question.
- MA to ME: done. Sixteen marking points across their chains are still unsettled. Old general marking rules remain in some MA to MC files and counted evidence in MD and ME: build from chains, not those.
- DD, DF and DG: built (`../reruns/<code>/`), checked by agents, not independently approved.
- DB: built on branch `claude/kind-bohr-57dzai` (`../reruns/DB/`), checked by agents; the final check found no blocker, its small fixes are not rechecked. Not independently approved.
- DC and DE: not started. Old record folders there are unaudited drafts; builders write from the originals.
- Not done for DA: Project dashboard records; checking the DA reader tab on the live site.
- **DG notes** (it was taken before DB, owner, 24 Dec 2026, and is now built):
  - AQA 7366 PDF 23-24, 7367 PDF 30-31. DG1-6 at AS; A level adds DG7-12. 131 page positions in 9 PDFs, 26 exam entries, 17 numbered reports. Index link in `DG-binary-operations/handoff.json`.
  - **No dedicated legacy question and scheme pair is in the collection.** Say so in the folder; do not treat it as "never examined". Overlap with legacy MFP1 and D1 items was noted in an earlier audit.
  - So builders are two (current exams with specification; textbooks), and audits have two parts.
  - Rough size (a judgement): a third to a half of DA.

## 11. Starting a tool from a topic (a suggestion, not a rule)

The owner expects the open points to be settled when a topic is used to build, not before. It may help to start by:

1. Showing the topic's "To settle" points (end of `../reruns/<code>/chains.md`) with their suggestions, for the parts being built.
2. Checking the scope and families with the owner.
3. Checking the chains being built from against their source pages.

This applies to Mechanics (MA to ME) as well as Decision.
