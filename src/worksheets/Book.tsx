import { Axes, Workspace } from "./Diagrams";
import {useLayoutEffect, useRef, useState} from "react";
import {InlineMath} from "../shared/components/MathRenderer";
import {partLetter} from "../decks/textbookSheet";
import {packRows, type Sheet} from "./model";

export default function Book({sheet,answers,index,select,zoom}: {
  sheet: Sheet; answers:boolean; index:number; select:(i:number)=>void; zoom:number;
}) {
  const probe = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState<number[][]>([]);
  const sections = sheet.sections!;
  const continuation: (number|null)[] = [];
  const rows = sections.flatMap((g,i) => {
    const end = sections[i+1]?.start ?? sheet.items.length;
    const number = (sheet.firstQuestion ?? 1)+i;
    const cols = g.columns;
    return Array.from({length:Math.ceil((end-g.start)/cols)},(_,r) => {
      const start = g.start + r*cols;
      continuation.push(r ? number : null);
      return <section key={start} className="book-row">
        {!r && <h2><b>{number}.</b> <InlineMath text={g.instruction}/></h2>}
        <div style={{display:"grid",gridTemplateColumns:"repeat("+cols+",minmax(0,1fr))",gap:"4mm"}}>
          {sheet.items.slice(start,Math.min(start+cols,end)).map((q,k) => {
            const n = start+k, label = partLetter(n-g.start);
            return <button key={n} title={"Question "+number+label} data-group={number} aria-pressed={index===n}
              className="book-part" onClick={() => select(n)}>
              <span>({label})</span><div><InlineMath text={answers?q.answer:q.question}/>{q.line && <Axes line={q.line} answers={answers}/>}{!answers && g.working && <Workspace {...g.working}/>}</div>
            </button>;
          })}
        </div>
      </section>;
    });
  });
  const heading = <div className="book-heading"><h1>{sheet.title}{answers?" · Answers":""}</h1>
    {!answers && <InlineMath text={sheet.instruction}/>}</div>;
  useLayoutEffect(() => {
    const nodes = Array.from(probe.current!.children);
    const measure = () => {
      const [body,header,...rest] = nodes.map(n=>n.getBoundingClientRect().height);
      if (!body) return;
      const starts = nodes.slice(2).flatMap((n,i)=>n.querySelector("h2") ? [i] : []);
      const next = packRows(rest,body-header-3,starts);
      setPlan(old => JSON.stringify(old)===JSON.stringify(next)?old:next);
    };
    const observer = new ResizeObserver(measure);
    nodes.forEach(node=>observer.observe(node));
    measure();
    return () => observer.disconnect();
  }, [sheet,answers]);
  return <div className={answers?"ws-book key-copy":"ws-book"}>
    <div ref={probe} className="book-probe" aria-hidden>
      <div style={{height:"261mm",position:"absolute"}}/>{heading}{rows}
    </div>
    {plan.map((ids,i) => <article key={i} style={{zoom}}>
      <div className="book-body" title={"page "+(i+1)}>{heading}
        {continuation[ids[0]] && <small className="book-cont">Question {continuation[ids[0]]} continued</small>}
        {ids.map(j=>rows[j])}</div>
      <footer>Maths Tools <span>{i+1} / {plan.length}</span></footer>
    </article>)}
  </div>;
}
