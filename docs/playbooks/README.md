# Playbooks

A **playbook** is where we write down how we handle one of the essential chunks of the site: what it is for, the decisions and rules we have made about it, and the routines we follow when we work on it. It is the standing answer to "how do we do X here?", not a to-do list and not a route with an end. One file per playbook, so two agents rarely collide.

Concrete work is not a playbook. A fix or a progression for one tool, one deck feature or one screen belongs on that item's card in the Project plan. A playbook is for the overarching decisions, rules and routines around a feature that is new or still growing (decks, exam-style questions, student revision, saved questions, the Question Options selector, worked solutions…).

Each playbook has **one card** in the Project plan. Its **Actions** (the playbook's own to-do list, split into fixes and progressions, for work across the whole chunk) live on that card, and any per-chapter checklists (a rollout) sit inside it. A **task** is different: small and specific to one tool or sub-tool, it lives on that tool's card. Neither is written in the playbook file.

**Write for a smart 15-year-old.** The top of a playbook is what Harry reads, so it is short, plain and jargon-free: the whole visible part should fit on one screen, each rule is one sentence, a routine is a few plain steps. Anything more (exact numbers, function and file names, edge cases, the long reasoning) goes in the **For agents** section at the end, which the Project plan folds away. A visible section that grows past a few bullets gets cut back, with the detail moved down. A routine too long for a few steps goes in its own file in `docs/routines/`, linked from the playbook.

**Stage.** *Established*: how we do it is settled and in use. *Developing*: being built or reshaped now, so the rules may still move. *Conceptual*: an idea we want, not yet started. A playbook moves up a stage only when Harry says so.

**File shape** (the Project plan reads this, so keep the headings and the header line):

```
# Title
- **Stage:** established | developing | conceptual
- **Updated:** YYYY-MM-DD

## Intention             one or two plain sentences: what the chunk is for
## Decisions and rules   a few one-sentence rules we have settled
## Routines              the jobs that come round again, as a few plain steps
## Where to read more    specs, reference docs, tools
## For agents            the detail for sessions: numbers, names, edge cases, history. Folded away in the Project plan.
```

**The playbooks.** Decks · A-Level Further Maths (with Further Discrete and Further Mechanics as its two parts) · Studio migration · Saved questions and printing · Question Options selector · Project plan · Worked solutions and techniques · Building a tool · Pictures · Depth · Smart Progressor · Viewports · Workbench · Ideas. The old pathway files were merged into these; their full older notes are kept at the end of each file's **For agents** section, marked "older notes".

**Never add a playbook, a task or a routine on your own:** only when Harry asks, or after you suggest it in chat and he approves.
