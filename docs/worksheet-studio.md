# Authoring a worksheet

Use Node 22.18 or newer. Create a starter file with `node scripts/worksheet.mjs sample > lesson.json`. Edit the file and run `node scripts/worksheet.mjs check lesson.json`.

Version 1 stores a plain title, instruction, columns (1–3), rows per page (1–10), paper (Blank, Lined or Squared) and 1–200 ordered items. Each item has question and answer strings. Wrap inline maths in dollar signs and escape backslashes in JSON. Include solutions in the answer field if needed. The checker verifies required fields and maths syntax. Verify correctness separately.

Open /worksheets and use the upload arrow to import a new local draft. Select each question to edit it. Check both Pupil and Answers with Print / PDF, using A4 portrait, 100% scale, no browser headers. Reduce rows or columns if a prompt overflows. Export JSON for backup or transfer. Each copy uses the same question order. To reuse lesson content, open File → Worksheets in a deck and copy text-only open questions. Visual, depth, choice, error and generated activities stay in the deck.
