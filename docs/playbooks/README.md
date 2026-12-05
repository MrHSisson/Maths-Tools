# Playbooks

A **playbook** is where we write down how we handle one of the essential chunks of the site: what it is for, the decisions and rules we have made about it, and the routines we follow when we work on it. It is the standing answer to "how do we do X here?", not a to-do list and not a route with an end. One file per playbook, so two agents rarely collide.

Concrete work is not a playbook. A fix or a progression for one tool, one deck feature or one screen belongs on that item's card in the Project plan. A playbook is for the overarching decisions, rules and routines around a feature that is new or still growing (decks, exam-style questions, student revision, saved questions, the Question Options selector, worked solutions…).

A playbook can keep its own tasks: things that belong to the whole chunk and not to one card.

**File shape** (the Project plan reads this, so keep the headings and the header line):

```
# Title
- **Updated:** YYYY-MM-DD

## Intention             what the chunk is, and what we expect of it
## Decisions and rules   what we have settled, and the rules that follow; dated when it matters
## Routines              the steps we follow for the jobs that come round again (building an exam generator, adding a deck…); a long routine goes in docs/routines/ and is linked here
## Tasks                 work that belongs to the whole playbook, one line each, with who it waits on if it is waiting
## Where to read more    specs, reference docs, tools
```

**Moving over from pathways (in progress).** Playbooks used to be called pathways and had a status, a Progress log and Next steps. Files still in that shape keep their `Status`, `Progress` and `Next steps` until they are rewritten: the Progress log is folded into Decisions and rules, and the Next steps become Tasks (for the whole playbook) or progressions on a card (for one tool or feature). Do not add a new section in the old shape.

**Never add a playbook, a task or a routine on your own:** only when Harry asks, or after you suggest it in chat and he approves.
