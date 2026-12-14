import { Trash2 } from "lucide-react";
import { insertFormula } from "./questionEditing";
import { RectilinearAuthor } from "./RectilinearAuthor";
import { defaultRectilinear } from "../../api/_rectilinear";
import { authoredRectilinear } from "./rectilinear";
import { useState } from "react";
import { ALL_TOOLS } from "../registry";
import { EquationEditor } from "./EquationEditor";
import { misconceptionChoices, questionId, readyProblems } from "./questions";
import type { CuratedQuestion } from "./types";

const input = "min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
const label = "block text-sm font-semibold text-slate-700";
const action = "min-h-10 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-50";
export function QuestionAuthor({ question: q, onChange, library, openOnly = false, onValidityChange }: { question: CuratedQuestion; onChange: (q: CuratedQuestion) => void; library: CuratedQuestion[]; openOnly?: boolean; onValidityChange?: (valid: boolean) => void }) {
  const [maths, setMaths] = useState<{ insert: (latex: string) => void } | null>(null);
  const patch = (p: Partial<CuratedQuestion>) => onChange({ ...q, ...p, status: Object.keys(p).every((k) => k === "title") ? q.status : "draft" } as CuratedQuestion);
  const [activeField, setActiveField] = useState("");
  let field = 0;
  /** A text field that takes $…$ maths, with a small Insert maths link beside its label. */
  const rich = (name: string, value: string, change: (value: string) => void, rows = 3, disabled = false) => {
    const id = `qa-${q.id}-${field++}`;
    return <div><div className="mb-1 flex items-end justify-between gap-2"><label htmlFor={id} className={label}>{name.startsWith("Worked steps") ? "Working" : name}</label>
      {!disabled && <button type="button" className="shrink-0 max-sm:min-h-10 max-sm:min-w-10 rounded-md px-1.5 py-0.5 text-xs font-semibold text-blue-800 hover:bg-blue-50"
        title="Insert maths" aria-label={`Insert maths into ${name}`} onClick={() => {
          const field = document.getElementById(id) as HTMLTextAreaElement;
          const start = activeField === id ? field.selectionStart : value.length;
          const end = activeField === id ? field.selectionEnd : value.length;
          setMaths({ insert: latex => {
            const result = insertFormula(value, start, end, latex);
            change(result.text);
            requestAnimationFrame(() => { field.focus(); field.setSelectionRange(result.caret, result.caret); });
          } });
        }}>Σ</button>}</div>
      <textarea id={id} onFocus={() => setActiveField(id)} aria-label={name} disabled={disabled} rows={rows} value={value} onChange={(e) => change(e.target.value)} className={input} placeholder={name.startsWith("Worked steps") ? "One step per line" : "Type here…"} /></div>;
  };
  const choices = misconceptionChoices([...library, q]).filter(([id]) => id.startsWith(`${q.tool}-`) || id === q.misconception?.id);
  const problems = readyProblems(q);
  const removeRow = (name: string, remove: () => void, disabled = false) =>
    <button type="button" aria-label={name} title={name} disabled={disabled || !!q.visual || !!q.rectilinear}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-700 disabled:opacity-30" onClick={remove}><Trash2 size={15} /></button>;
  const locked = !!q.visual || !!q.rectilinear;
  return <div className="space-y-4">
    {!locked && !openOnly && (
      <label className="flex items-center gap-2 text-sm font-medium text-slate-600"><span className="sr-only">Format</span>
        <select aria-label="Question format" className="min-w-0 max-w-full rounded-md border-0 bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700" value={q.format} onChange={(e) => {
        const format = e.target.value;
        if (format === "shape") {
          const written = [...q.question, ...q.answer, ...q.explanation].some(line => line.trim());
          if (!written || window.confirm("Replace this question, answer and working with a rectilinear shape problem?")) {
            onChange(authoredRectilinear(q.id, defaultRectilinear(), q));
          }
          return;
        }
        if (q.format !== "open" && !window.confirm("Switch format? The current choices, claims or error lines will be reset.")) return;
        const base = { ...q, status: "draft" as const };
        if (format === "open") onChange({ ...base, format: "open" });
        if (format === "choice") onChange({ ...base, format: "choice", options: [{ text: "", correct: true, reasoning: "" }, { text: "", correct: false, reasoning: "" }] });
        if (format === "claims") onChange({ ...base, format: "claims", claims: [{ name: "Student A", text: "" }, { name: "Student B", text: "" }], options: [] });
        if (format === "error") onChange({ ...base, format: "error", lines: [""], wrongLine: 0 });
      }}><option value="open">Open response</option><option value="choice">Multiple choice</option><option value="claims">Compare students’ claims</option><option value="error">Find the first error</option>{q.format === "open" && !q.depth && q.source?.kind !== "depth" && <option value="shape">Rectilinear shape</option>}
        </select></label>
    )}
    {q.rectilinear && <RectilinearAuthor question={q} onChange={onChange} onValidityChange={onValidityChange} />}
    {q.visual && <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">This activity uses a built-in diagram. Its question, choices, answer and format stay together so the diagram remains accurate. Remove the diagram to change those fields; you can still edit the teaching guidance.<button className={`${action} mt-2 block`} onClick={() => patch({ visual: undefined })}>Remove diagram and unlock content</button></div>}
    {rich("Question", q.question.join("\n"), (text) => patch({ question: text.split("\n") }), 2, locked)}
    {q.format === "claims" && <fieldset className="space-y-2">
      <legend className={label}>Students’ claims</legend>
      {q.claims.map((c, i) => <div key={i} className="flex items-end gap-1 border-b border-slate-100 pb-2">
        <div className="min-w-0 flex-1">
          <input aria-label={`Student ${i + 1} name`} placeholder="Student name" disabled={locked} className="mb-1 w-full rounded-md bg-slate-50 px-2 py-1.5 text-sm font-medium" value={c.name}
            onChange={e => patch({ claims: q.claims.map((x, j) => j === i ? { ...x, name: e.target.value } : x) })} />
          {rich(`Claim ${i + 1}`, c.text, text => patch({ claims: q.claims.map((x, j) => j === i ? { ...x, text } : x) }), 2, locked)}
        </div>
        {removeRow(`Remove claim ${i + 1}`, () => patch({ claims: q.claims.filter((_, j) => j !== i) }))}
      </div>)}
      <button disabled={locked} className={action} onClick={() => patch({ claims: [...q.claims, { name: "Student", text: "" }] })}>Add claim</button>
    </fieldset>}
    {(q.format === "choice" || q.format === "claims") && <fieldset className="space-y-2">
      <legend className={label}>{q.format === "claims" ? "Choices (optional)" : "Choices"}</legend>
      {q.options.map((o, i) => {
        const letter = String.fromCharCode(65 + i);
        return <div key={i} className="border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">{rich(`Choice ${letter}`, o.text, text => patch({ options: q.options.map((x, j) => j === i ? { ...x, text } : x) }), 1, locked)}</div>
            <label className="mt-5 flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-600">
              <input type="checkbox" aria-label={`Choice ${letter} is correct`} className="h-4 w-4 accent-blue-800" disabled={locked} checked={o.correct}
                onChange={e => patch({ options: q.options.map((x, j) => j === i ? { ...x, correct: e.target.checked } : x) })} />Correct
            </label>
            <div className="mt-5">{removeRow(`Remove choice ${letter}`, () => patch({ options: q.options.filter((_, j) => j !== i) }))}</div>
          </div>
          <details><summary className="cursor-pointer text-xs text-slate-500">Reasoning{o.reasoning.trim() && " •"}</summary>
            {rich(`Reasoning for ${letter}`, o.reasoning, reasoning => patch({ options: q.options.map((x, j) => j === i ? { ...x, reasoning } : x) }), 2, locked)}
          </details>
        </div>;
      })}
      <button disabled={locked} className={action} onClick={() => patch({ options: [...q.options, { text: "", correct: false, reasoning: "" }] })}>Add choice</button>
    </fieldset>}
    {q.format === "error" && <fieldset className="space-y-2">
      <legend className={label}>Mark the first incorrect line</legend>
      {q.lines.map((line, i) => <div key={i} className="flex items-center gap-2">
        <input type="radio" className="h-4 w-4 shrink-0 accent-blue-800" name="first-error" disabled={locked} checked={q.wrongLine === i} onChange={() => patch({ wrongLine: i })} aria-label={`First error is line ${i + 1}`} />
        <input disabled={locked} className={input} placeholder="LaTeX" value={line} aria-label={`Worked line ${i + 1}`} onChange={e => patch({ lines: q.lines.map((s, j) => j === i ? e.target.value : s) })} />
        {removeRow(`Remove line ${i + 1}`, () => patch({ lines: q.lines.filter((_, j) => j !== i), wrongLine: Math.max(0, q.wrongLine >= i ? q.wrongLine - 1 : q.wrongLine) }), q.lines.length < 2)}
      </div>)}
      <button disabled={locked} className={action} onClick={() => patch({ lines: [...q.lines, ""] })}>Add worked line</button>
    </fieldset>}
    {rich("Answer", q.answer.join("\n"), (text) => patch({ answer: text.split("\n") }), 2, locked)}
    {rich("Worked steps (one reveal per line)", q.explanation.join("\n"), (text) => patch({ explanation: text.split("\n") }), 3, locked)}
    <details className="border-t border-slate-100"><summary className="cursor-pointer py-3 text-sm font-medium text-slate-500">Teaching notes</summary><div className="space-y-4 pb-3">
    <label className="block"><span className={`${label} mb-1`}>Title</span><input className={input} value={q.title} onChange={(e) => patch({ title: e.target.value })} /></label>
    <div className="grid gap-3"><label><span className={`${label} mb-1`}>Tool</span><select className={input} value={q.tool} onChange={(e) => patch({ tool: e.target.value, misconception: undefined, relatedMisconceptions: undefined })}>{ALL_TOOLS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label></div>
    <div><label><span className={`${label} mb-1`}>Teaching purpose</span><select className={input} value={q.purpose} onChange={(e) => patch({ purpose: e.target.value as CuratedQuestion["purpose"] })}><option value="practice">Targeted practice</option><option value="diagnose">Diagnose a misconception</option><option value="explain">Explain reasoning</option><option value="extend">Extend thinking</option></select></label>
</div>
    <section className="space-y-4 border-t border-slate-200 pt-4"><h3 className="text-lg font-semibold">Teaching guidance</h3>
      <label><span className={`${label} mb-1`}>Choose a misconception</span><select className={input} value={q.misconception?.id ?? ""} onChange={(e) => { const found = choices.find(([id]) => id === e.target.value); patch({ misconception: found ? { id: found[0], label: found[1] } : undefined }); }}><option value="">General practice / no misconception named</option>{choices.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
      <label className="block"><span className={`${label} mb-1`}>Or describe the misconception in your own words</span><input className={input} value={q.misconception?.label ?? ""} onChange={(e) => patch({ misconception: e.target.value ? { id: q.misconception?.id.startsWith(`${q.tool}-q-`) ? q.misconception.id : `${q.tool}-${questionId()}`, label: e.target.value } : undefined })} /></label>
      {rich("Why this example exposes that thinking", q.rationale, (rationale) => patch({ rationale }))}
      <fieldset className="space-y-3"><legend className={`${label} mb-1`}>Expected wrong responses</legend>{q.expectedErrors.map((error, i) => <div key={i} className="space-y-2 rounded-xl border border-slate-200 p-3">{rich("Wrong response", error.response, (response) => patch({ expectedErrors: q.expectedErrors.map((x, j) => j === i ? { ...x, response } : x) }), 2)}{rich("What to listen for / reasoning", error.reasoning, (reasoning) => patch({ expectedErrors: q.expectedErrors.map((x, j) => j === i ? { ...x, reasoning } : x) }), 2)}<button className={action} onClick={() => patch({ expectedErrors: q.expectedErrors.filter((_, j) => j !== i) })}>Remove expected response</button></div>)}<button className={action} onClick={() => patch({ expectedErrors: [...q.expectedErrors, { response: "", reasoning: "" }] })}>Add expected wrong response</button></fieldset>
      {rich("Follow-up question / next teaching move", q.followUp, (followUp) => patch({ followUp }))}

      {problems.length > 0 && <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-950"><b>Draft — to complete:</b><ul className="list-disc pl-5">{problems.map((p) => <li key={p}>{p}</li>)}</ul><p className="mt-2">You can save this unfinished question as a draft on the slide.</p></div>}
    </section>
    </div></details>
    {maths && <EquationEditor initial="" title="Insert maths" action="Insert" onClose={() => setMaths(null)} onDone={(latex) => { maths.insert(latex); setMaths(null); }} />}
  </div>;
}
