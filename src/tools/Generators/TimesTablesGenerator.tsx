import { Fragment, useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { GeneratorWorkspace, GeneratorSection, GeneratorChip } from '../../shared/components/GeneratorChrome';
import { shuffle, openPrintWindow } from "../../shared";

const TOOL_CONFIG = {
  pageTitle: 'Times Tables Generator',
};

type LayoutMode = 'list' | 'cells';

type Question = {
  question: string; // full string including ___ for the blank
  answer: number;
  missing?: boolean; // true = missing-factor format
  key: string;       // canonical identity — commutative/duplicate questions share a key
  tables: number[];  // the selected tables among this fact's two factors (for distribution)
};

// ── QUESTION GENERATION ───────────────────────────────────────────────────────


// Build the standard and missing-factor question pools with duplicate questions
// removed. Two questions are treated as "the same" when they test an identical
// task, even if the operands are written in a different order:
//   • Missing multiply — the known factor + product fix the answer, so
//     `4 × ___ = 12` and `___ × 4 = 12` are one question (commutative blank).
//   • Missing/standard divide — the tt/other swap produces byte-identical
//     strings (`12 ÷ 3` twice, `___ ÷ 3 = 4` twice), collapsed to one.
// Optional toggles:
//   • excludedFactors — drop facts using any of these as a factor, e.g. [1,2,10]
//     removes the ×1/÷1, ×2/÷2 and ×10/÷10 facts.
//   • suppressCommutative — treat standard multiply `3 × 4` and `4 × 3` as one
//     question. (Missing multiply always collapses its commutative pair; this
//     only controls the standard-format ordering.)
//   • suppressSelfDivide — drop the trivial `n ÷ n = 1` division facts, whichever
//     way round they are written (kept independent so ×1 / ÷1 drilling can stay
//     on while these go).
const buildPools = (
  selectedTables: number[],
  includeMultiply: boolean,
  includeDivide: boolean,
  excludedFactors: number[],
  suppressCommutative: boolean,
  suppressSelfDivide: boolean
): { standardPool: Question[]; missingPool: Question[] } => {
  const standardPool: Question[] = [];
  const missingPool: Question[] = [];
  const stdSeen = new Set<string>();
  const misSeen = new Set<string>();

  const addStd = (q: Question) => { if (!stdSeen.has(q.key)) { stdSeen.add(q.key); standardPool.push(q); } };
  const addMis = (q: Question) => { if (!misSeen.has(q.key)) { misSeen.add(q.key); missingPool.push(q); } };

  const selectedSet = new Set(selectedTables);
  const excludedSet = new Set(excludedFactors);

  selectedTables.forEach(tt => {
    for (let other = 1; other <= 12; other++) {
      if (excludedSet.has(tt) || excludedSet.has(other)) continue;
      const product = tt * other;

      // A fact's two factors are always tt and other; credit it to every
      // selected table among them so distribution reflects both, not just the
      // (smaller) table it happened to be generated under.
      const tables = other !== tt && selectedSet.has(other) ? [tt, other] : [tt];

      if (includeMultiply) {
        const stdMulKey = suppressCommutative
          ? `sm|${Math.min(tt, other)}|${Math.max(tt, other)}`
          : `sm|${tt}|${other}`;
        addStd({ question: `${tt} × ${other} = ___`, answer: product, key: stdMulKey, tables });
        addMis({ question: `${tt} × ___ = ${product}`, answer: other, missing: true, key: `mm|${tt}|${product}`, tables });
        addMis({ question: `___ × ${other} = ${product}`, answer: tt, missing: true, key: `mm|${other}|${product}`, tables });
      }
      if (includeDivide) {
        // `${product} ÷ ${tt} = ${other}` has quotient `other` → n÷n=1 when other===1.
        if (!(suppressSelfDivide && other === 1)) {
          addStd({ question: `${product} ÷ ${tt} = ___`, answer: other, key: `sd|${product}|${tt}`, tables });
          addMis({ question: `___ ÷ ${tt} = ${other}`, answer: product, missing: true, key: `md|${tt}|${other}`, tables });
        }
        // `${product} ÷ ${other} = ${tt}` has quotient `tt` → n÷n=1 when tt===1.
        if (other !== tt && !(suppressSelfDivide && tt === 1)) {
          addStd({ question: `${product} ÷ ${other} = ___`, answer: tt, key: `sd|${product}|${other}`, tables });
          addMis({ question: `___ ÷ ${other} = ${tt}`, answer: product, missing: true, key: `md|${other}|${tt}`, tables });
        }
      }
    }
  });

  return { standardPool, missingPool };
};

// Even distribution across the selected tables. A plain shuffle-and-slice lets a
// few tables dominate by chance. This repeatedly serves the *least-covered* table
// and draws a random unused question that involves it, so coverage stays balanced
// across tables. Because a fact is credited to both of its factors, a high table
// is fed mostly by the many `k × N` facts — its own square/×1 are just one option
// each and so stay rare rather than being force-included.
const pickEvenSpread = (pool: Question[], count: number): Question[] => {
  if (count >= pool.length) return shuffle([...pool]);

  // Per-table queue of the questions that involve that table (shuffled).
  const queues = new Map<number, Question[]>();
  for (const q of pool) {
    for (const t of q.tables) {
      const arr = queues.get(t) ?? [];
      arr.push(q);
      queues.set(t, arr);
    }
  }
  queues.forEach((arr, t) => queues.set(t, shuffle(arr)));

  const counts = new Map<number, number>();
  queues.forEach((_, t) => counts.set(t, 0));

  const used = new Set<Question>();
  const result: Question[] = [];

  while (result.length < count) {
    // Pick the least-covered table that still has an unused question.
    let bestTable: number | null = null;
    let bestCount = Infinity;
    for (const t of shuffle([...queues.keys()])) {
      const arr = queues.get(t)!;
      while (arr.length && used.has(arr[arr.length - 1])) arr.pop(); // drop already-used
      if (arr.length === 0) continue;
      const c = counts.get(t)!;
      if (c < bestCount) { bestCount = c; bestTable = t; }
    }
    if (bestTable === null) break; // pool exhausted

    const chosen = queues.get(bestTable)!.pop()!;
    used.add(chosen);
    result.push(chosen);
    for (const t of chosen.tables) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return result;
};

const generateQuestions = (
  selectedTables: number[],
  numQuestions: number,
  includeMultiply: boolean,
  includeDivide: boolean,
  includeStandard: boolean,
  includeMissingFactor: boolean,
  missingPct: number,        // % of questions in missing-factor format (both formats on)
  separateSections: boolean, // true = standard block first, then missing factors
  excludedFactors: number[],
  suppressCommutative: boolean,
  suppressSelfDivide: boolean
): Question[] => {
  const { standardPool, missingPool } = buildPools(selectedTables, includeMultiply, includeDivide, excludedFactors, suppressCommutative, suppressSelfDivide);

  // pickEvenSpread handles the sampling (and its own shuffling) so every selected
  // table gets a fair share rather than a few dominating.
  if (!includeMissingFactor) return pickEvenSpread(standardPool, numQuestions);
  if (!includeStandard) return pickEvenSpread(missingPool, numQuestions);

  // Both formats — honour the requested split, topping up from the other
  // pool if one runs short of questions.
  let missingCount = Math.round((numQuestions * missingPct) / 100);
  missingCount = Math.min(missingCount, missingPool.length);
  let standardCount = Math.min(numQuestions - missingCount, standardPool.length);
  missingCount = Math.min(numQuestions - standardCount, missingPool.length);

  const standard = pickEvenSpread(standardPool, standardCount);
  const missing = pickEvenSpread(missingPool, missingCount);

  return separateSections ? [...standard, ...missing] : shuffle([...standard, ...missing]);
};

// ── CELLS PDF ─────────────────────────────────────────────────────────────────

function handlePrintCells(questions: Question[], separate = false) {
  const MARGIN_MM = 12;
  const HEADER_MM = 16;
  const GAP_MM = 1.5;
  const DIV_MM = 4; // vertical space taken by the section divider line
  const PAGE_H_MM = 297 - MARGIN_MM * 2;
  const PAGE_W_MM = 210 - MARGIN_MM * 2;
  const COLS = 3;
  const totalQ = questions.length;
  // Section headings only apply when both formats are present in separate blocks.
  const firstMissing = questions.findIndex(q => q.missing);
  const hasSections = separate && firstMissing > 0;
  const stdQs = hasSections ? questions.slice(0, firstMissing) : questions;
  const misQs = hasSections ? questions.slice(firstMissing) : [];
  const rows = hasSections
    ? Math.ceil(stdQs.length / COLS) + Math.ceil(misQs.length / COLS)
    : Math.ceil(totalQ / COLS);
  const usableH = PAGE_H_MM - HEADER_MM - (hasSections ? DIV_MM + GAP_MM : 0);
  const cellH_MM = (usableH - GAP_MM * (rows - 1)) / rows;
  const cellW_MM = (PAGE_W_MM - GAP_MM * (COLS - 1)) / COLS;

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const FONT_PX = 14;
  const ANS_PX = Math.round(FONT_PX * 1.55);

  const qHtml = (idx: number, showAnswer: boolean): string => {
    const q = questions[idx];
    if (showAnswer) {
      return `<div class="qbody qbody-ans"><div class="q-text">${q.question}</div><div class="q-ans">${q.answer}</div></div>`;
    }
    return `<div class="qbody">${q.question}</div>`;
  };

  const buildGrid = (showAnswer: boolean): string => {
    const gridOf = (qs: Question[], offset: number): string => {
      const cells = qs
        .map((_q, i) => `<div class="cell" style="width:${cellW_MM}mm;height:${cellH_MM}mm;">${qHtml(offset + i, showAnswer)}</div>`)
        .join('');
      return `<div class="grid" style="grid-template-columns:repeat(${COLS},${cellW_MM}mm);">${cells}</div>`;
    };
    if (!hasSections) return gridOf(questions, 0);
    return `${gridOf(stdQs, 0)}<div class="divider"></div>${gridOf(misQs, firstMissing)}`;
  };

  const buildPage = (showAnswer: boolean): string => {
    const title = showAnswer ? 'Times Tables — Answers' : 'Times Tables Worksheet';
    return `<div class="page">
      <div class="page-header"><h1>${title}</h1><div class="meta">${dateStr} · ${totalQ} questions</div></div>
      ${buildGrid(showAnswer)}
    </div>`;
  };

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Times Tables Worksheet</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  @page { size:A4; margin:${MARGIN_MM}mm; }
  body { font-family:"Segoe UI",Arial,sans-serif; background:#fff; }
  @media print { body { -webkit-print-color-adjust:exact; print-color-adjust:exact; } }
  .page { width:${PAGE_W_MM}mm; height:${PAGE_H_MM}mm; overflow:hidden; page-break-after:always; }
  .page:last-child { page-break-after:auto; }
  .page-header {
    display:flex; justify-content:space-between; align-items:baseline;
    border-bottom:0.4mm solid #1e3a8a; padding-bottom:1.5mm; margin-bottom:2.5mm;
  }
  .page-header h1 { font-size:5mm; font-weight:700; color:#1e3a8a; }
  .page-header .meta { font-size:3mm; color:#6b7280; }
  .grid { display:grid; gap:${GAP_MM}mm; margin-bottom:${GAP_MM}mm; }
  .divider { width:60%; margin:${(DIV_MM - 0.3) / 2}mm auto; border-top:0.3mm solid #d1d5db; }
  .cell {
    border:0.3mm solid #000; border-radius:3mm;
    overflow:hidden; display:flex; align-items:stretch; justify-content:flex-start;
  }
  .qbody { padding:2mm; flex:1; font-size:${FONT_PX}px; line-height:1.4; text-align:center; }
  .qbody-ans { display:flex; flex-direction:column; justify-content:space-between; align-items:center; padding:2mm; flex:1; }
  .q-text { text-align:center; width:100%; font-size:${FONT_PX}px; }
  .q-ans { font-size:${ANS_PX}px; font-weight:700; color:#059669; text-align:center; width:100%; }
</style>
</head>
<body>
${buildPage(false)}
${buildPage(true)}
<script>setTimeout(function(){ window.print(); }, 300);</script>
</body>
</html>`;

  openPrintWindow(html);
}

// ── LIST ("No Cells") PDF ─────────────────────────────────────────────────────

function handlePrintList(questions: Question[], separate = false) {
  // Answers render inline where the blank was, in the same bold green as the
  // cells layout — important for missing-factor questions where the answer
  // sits mid-expression.
  const answerHtml = (q: Question): string => {
    const [before, after] = q.question.split('___');
    return `${before}<span class="ans">${q.answer}</span>${after ?? ''}`;
  };

  // Section headings only apply when both formats are present in separate blocks.
  const firstMissing = questions.findIndex(q => q.missing);
  const hasSections = separate && firstMissing > 0;

  const buildPage = (showAnswer: boolean): string => {
    const title = showAnswer ? 'Answer Key' : 'Times Tables Quiz';
    const listOf = (qs: Question[]): string =>
      `<div class="list">${qs.map(q => `<div class="q">${showAnswer ? answerHtml(q) : q.question}</div>`).join('')}</div>`;
    const items = hasSections
      ? `${listOf(questions.slice(0, firstMissing))}<div class="divider"></div>${listOf(questions.slice(firstMissing))}`
      : listOf(questions);
    return `<div class="page">
      <h1>${title}</h1>
      ${showAnswer ? '' : '<div class="name">Name: ________________________________</div>'}
      ${items}
      <div class="footer">Times Tables Generator</div>
    </div>`;
  };

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Times Tables Quiz</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  @page { size:A4 portrait; margin:14mm 20mm; }
  body { font-family:Helvetica,Arial,sans-serif; background:#fff; }
  @media print { body { -webkit-print-color-adjust:exact; print-color-adjust:exact; } }
  .page { width:170mm; height:269mm; position:relative; page-break-after:always; }
  .page:last-child { page-break-after:auto; }
  h1 { font-size:7mm; font-weight:700; text-align:center; }
  .name { font-size:3.9mm; margin-top:6mm; }
  .list { display:grid; grid-template-columns:repeat(3,1fr); column-gap:4mm; margin-top:7mm; }
  .q { font-size:4.6mm; height:11.5mm; white-space:nowrap; }
  .divider { width:60%; margin:0 auto 6mm; border-top:0.3mm solid #d1d5db; }
  .divider + .list { margin-top:0; }
  .ans { color:#059669; font-weight:700; text-decoration:underline; text-decoration-thickness:0.4mm; text-underline-offset:0.8mm; }
  .footer { position:absolute; bottom:0; left:0; right:0; text-align:center; font-size:2.5mm; color:#646464; }
</style>
</head>
<body>
${buildPage(false)}
${buildPage(true)}
<script>setTimeout(function(){ window.print(); }, 300);</script>
</body>
</html>`;

  openPrintWindow(html);
}

// ── COMPONENT ─────────────────────────────────────────────────────────────────

export default function TimesTablesQuizGenerator() {
  const [selectedTables, setSelectedTables] = useState<number[]>([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const [numQuestions, setNumQuestions] = useState<number>(40);
  const [qInput, setQInput] = useState<string>('40');
  const [includeMultiply, setIncludeMultiply] = useState<boolean>(true);
  const [includeDivide, setIncludeDivide] = useState<boolean>(false);
  const [includeStandard, setIncludeStandard] = useState<boolean>(true);
  const [includeMissingFactor, setIncludeMissingFactor] = useState<boolean>(false);
  const [missingPct, setMissingPct] = useState<number>(50);
  const [pctInput, setPctInput] = useState<string>('50');
  const [separateSections, setSeparateSections] = useState<boolean>(false);
  const [excludedFactors, setExcludedFactors] = useState<number[]>([]);
  const [suppressCommutative, setSuppressCommutative] = useState<boolean>(true);
  const [suppressSelfDivide, setSuppressSelfDivide] = useState<boolean>(true);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('list');
  const [error, setError] = useState<string>('');
  const [previewQuestions, setPreviewQuestions] = useState<Question[]>([]);

  // Switch-style toggle used inside the Question Options popover (matches the
  // standard tool's QO menu).
  const TogglePill = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) => (
    <label className="flex items-center gap-3 cursor-pointer py-1">
      <div
        onClick={() => onChange(!checked)}
        className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 cursor-pointer ${checked ? 'bg-indigo-600' : 'bg-slate-300'}`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-7' : 'translate-x-1'}`} />
      </div>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
    </label>
  );

  const maxQ = layoutMode === 'cells' ? 45 : 60;
  const hasOperation = includeMultiply || includeDivide;
  const hasFormat = includeStandard || includeMissingFactor;
  const bothFormats = includeStandard && includeMissingFactor;

  const toggleFactor = (f: number) =>
    setExcludedFactors(prev => (prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]));

  const commitQInput = () => {
    const parsed = parseInt(qInput);
    const clamped = isNaN(parsed) ? 21 : Math.min(maxQ, Math.max(21, parsed));
    setNumQuestions(clamped);
    setQInput(String(clamped));
  };

  const commitPctInput = () => {
    const parsed = parseInt(pctInput);
    const clamped = isNaN(parsed) ? 50 : Math.min(95, Math.max(5, parsed));
    setMissingPct(clamped);
    setPctInput(String(clamped));
  };

  const setLayoutAndClamp = (mode: LayoutMode) => {
    setLayoutMode(mode);
    if (mode === 'cells' && numQuestions > 45) {
      setNumQuestions(45);
      setQInput('45');
    }
  };

  const toggleTable = (table: number): void => {
    setSelectedTables(prev =>
      prev.includes(table)
        ? prev.filter(t => t !== table)
        : [...prev, table].sort((a, b) => a - b)
    );
    setError('');
  };

  const selectAll = () => setSelectedTables(Array.from({ length: 20 }, (_, i) => i + 1));
  const selectNone = () => setSelectedTables([]);

  const validate = (): boolean => {
    if (selectedTables.length === 0) { setError('Please select at least one times table.'); return false; }
    if (!hasOperation) { setError('Please select at least one operation (× or ÷).'); return false; }
    if (!hasFormat) { setError('Please select at least one question format (Standard or Missing Factor).'); return false; }
    return true;
  };

  const getQuestions = (): Question[] =>
    generateQuestions(selectedTables, numQuestions, includeMultiply, includeDivide, includeStandard, includeMissingFactor, missingPct, separateSections, excludedFactors, suppressCommutative, suppressSelfDivide);

  // The worksheet preview is live: it redraws whenever an option changes, and Shuffle draws a new set.
  // Download prints exactly what is shown.
  const shuffleQuestions = (): void => {
    if (selectedTables.length === 0 || !hasOperation || !hasFormat) { setPreviewQuestions([]); return; }
    setPreviewQuestions(getQuestions());
  };
  useEffect(shuffleQuestions, [selectedTables, numQuestions, includeMultiply, includeDivide, includeStandard, includeMissingFactor, missingPct, separateSections, excludedFactors, suppressCommutative, suppressSelfDivide]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: redraw only when an option changes, not on every render

  // Refresh a single preview question — replace it with a fresh one of the same
  // format (standard vs missing) that isn't already on the sheet.
  const regenPreviewQuestion = (idx: number): void => {
    setPreviewQuestions(prev => {
      const target = prev[idx];
      if (!target) return prev;
      const { standardPool, missingPool } = buildPools(selectedTables, includeMultiply, includeDivide, excludedFactors, suppressCommutative, suppressSelfDivide);
      const pool = target.missing ? missingPool : standardPool;
      const usedKeys = new Set(prev.map(q => q.key));
      const candidates = pool.filter(q => !usedKeys.has(q.key));
      if (candidates.length === 0) return prev; // no unused question available
      const replacement = candidates[Math.floor(Math.random() * candidates.length)];
      return prev.map((q, i) => (i === idx ? replacement : q));
    });
  };

  const handleGeneratePDF = (): void => {
    if (!validate()) return;
    const questions = previewQuestions.length > 0 ? previewQuestions : getQuestions();

    const separate = separateSections && bothFormats;
    if (layoutMode === 'cells') {
      handlePrintCells(questions, separate);
    } else {
      handlePrintList(questions, separate);
    }
    setError('');
  };

  const canGenerate = selectedTables.length > 0 && hasOperation && hasFormat;

  const Chip = ({ label, active, onToggle }: { label: string; active: boolean; onToggle: () => void }) => (
    <GeneratorChip active={active} onClick={onToggle}>{label}</GeneratorChip>
  );
  const miniBtn = 'rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-slate-400 hover:text-slate-900';

  return (
    <GeneratorWorkspace
      title={TOOL_CONFIG.pageTitle}
      subtitle="Build a custom times tables worksheet, then export it to PDF"
      previewLabel={`Worksheet preview · ${previewQuestions.length} questions`}
      canAct={canGenerate}
      error={error}
      onShuffle={shuffleQuestions}
      onDownload={handleGeneratePDF}
      controls={
        <>
          <GeneratorSection label="Operations">
            <div className="flex flex-wrap gap-2">
              <Chip label="× Multiply" active={includeMultiply} onToggle={() => setIncludeMultiply(v => !v)} />
              <Chip label="÷ Divide" active={includeDivide} onToggle={() => setIncludeDivide(v => !v)} />
            </div>
          </GeneratorSection>

          <GeneratorSection label="Question format">
            <div className="flex flex-wrap gap-2">
              <Chip label="Standard" active={includeStandard} onToggle={() => setIncludeStandard(v => !v)} />
              <Chip label="Missing factor" active={includeMissingFactor} onToggle={() => setIncludeMissingFactor(v => !v)} />
            </div>
            {bothFormats && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Chip label="Mixed in" active={!separateSections} onToggle={() => setSeparateSections(false)} />
                <Chip label="Separate" active={separateSections} onToggle={() => setSeparateSections(true)} />
                <input
                  type="number"
                  min={5}
                  max={95}
                  step={5}
                  value={pctInput}
                  onChange={e => setPctInput(e.target.value)}
                  onBlur={commitPctInput}
                  aria-label="Percentage of questions with a missing factor"
                  className="w-14 rounded-lg border border-slate-300 px-2 py-1.5 text-center text-sm font-semibold text-slate-800 focus:border-indigo-600 focus:outline-none"
                />
                <span className="text-xs font-semibold text-slate-400">% missing</span>
              </div>
            )}
          </GeneratorSection>

          <GeneratorSection label="Times tables">
            <div className="mb-2 flex gap-2">
              <button onClick={selectAll} className={miniBtn}>All</button>
              <button onClick={selectNone} className={miniBtn}>None</button>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: 20 }, (_, i) => i + 1).map(table => (
                <button
                  key={table}
                  onClick={() => toggleTable(table)}
                  aria-pressed={selectedTables.includes(table)}
                  className={`rounded-lg border py-1.5 text-sm font-semibold transition-colors ${
                    selectedTables.includes(table)
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900'
                  }`}
                >
                  {table}
                </button>
              ))}
            </div>
          </GeneratorSection>

          <GeneratorSection label="Layout and length">
            <div className="flex items-center gap-2">
              <div className="flex overflow-hidden rounded-lg border border-slate-300">
                <button
                  onClick={() => setLayoutAndClamp('list')}
                  className={`px-3 py-1.5 text-sm font-semibold ${layoutMode === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:text-slate-900'}`}
                >No cells</button>
                <button
                  onClick={() => setLayoutAndClamp('cells')}
                  className={`border-l border-slate-300 px-3 py-1.5 text-sm font-semibold ${layoutMode === 'cells' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:text-slate-900'}`}
                >Cells</button>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="number"
                min={21}
                max={maxQ}
                value={qInput}
                onChange={e => setQInput(e.target.value)}
                onBlur={commitQInput}
                aria-label={`Number of questions, 21 to ${maxQ}`}
                className="w-16 rounded-lg border border-slate-300 px-2 py-1.5 text-center text-sm font-semibold text-slate-800 focus:border-indigo-600 focus:outline-none"
              />
              <span className="text-xs font-semibold text-slate-400">questions (21–{maxQ})</span>
            </div>
          </GeneratorSection>

          <GeneratorSection label="Fine-tuning">
            <p className="mb-2 text-xs text-slate-500">Leave out facts</p>
            <div className="mb-3 flex flex-wrap gap-2">
              {[1, 2, 5, 10].map(f => (
                <Chip key={f} label={`×${f} / ÷${f}`} active={excludedFactors.includes(f)} onToggle={() => toggleFactor(f)} />
              ))}
            </div>
            {includeMultiply && (
              <TogglePill label="No 4×5 / 5×4 duplicates" checked={suppressCommutative} onChange={setSuppressCommutative} />
            )}
            {includeDivide && (
              <TogglePill label="No n ÷ n = 1" checked={suppressSelfDivide} onChange={setSuppressSelfDivide} />
            )}
          </GeneratorSection>
        </>
      }
    >
      {previewQuestions.length === 0 ? (
        <p className="py-16 text-center text-slate-500">Choose a times table, an operation and a question format to see your worksheet.</p>
      ) : (
        <>
          <p className="mb-3 flex items-center gap-1 text-sm text-slate-400">
            Hover a question and click <RefreshCw size={13} className="inline" /> to swap just that one
          </p>
          <div className="grid grid-cols-3 gap-2">
            {previewQuestions.map((q, idx) => (
              <Fragment key={q.key}>
                {separateSections && bothFormats && q.missing && idx > 0 && !previewQuestions[idx - 1].missing && (
                  <div className="col-span-full mx-auto my-1 w-3/5 border-b border-slate-300" />
                )}
                <div className="group relative rounded-lg border border-slate-100 bg-slate-50 p-3 transition-colors hover:border-slate-300">
                  <span className="block pr-5 text-sm font-semibold text-slate-800">
                    {idx + 1}. {q.question}
                  </span>
                  <button
                    onClick={() => regenPreviewQuestion(idx)}
                    title="Swap this question"
                    className="absolute right-2 top-2 rounded p-1 text-slate-300 opacity-0 transition-all hover:bg-indigo-50 hover:text-indigo-600 group-hover:opacity-100"
                  >
                    <RefreshCw size={13} />
                  </button>
                </div>
              </Fragment>
            ))}
          </div>
        </>
      )}
    </GeneratorWorkspace>
  );
}
