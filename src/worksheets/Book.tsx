import { Axes, Workspace, SharingBars, WorksheetDiagram } from "./Diagrams";
import {useLayoutEffect, useRef, useState} from "react";
import {InlineMath} from "../shared/components/MathRenderer";
import {partLetter} from "../decks/textbookSheet";
import {typeset, type Sheet} from "./model";
import {measureBook} from "./layout";

export default function Book({sheet,answers,index,select,zoom,heading:onHeading,section}: {
  sheet: Sheet; answers:boolean; index:number; select:(i:number)=>void; zoom:number; heading:()=>void; section:(i:number)=>void;
}) {
  const probe = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState<ReturnType<typeof measureBook>>({columns:[],pages:[],size:11,overflow:false,slack:0});
  const sections = sheet.sections!;
  function renderRows(i:number,cols:number) {
    const g=sections[i];
    const end = sections[i+1]?.start ?? sheet.items.length;
    const number = (sheet.firstQuestion ?? 1)+i;
    const single = end === g.start + 1;
    const inlineNumber = single && !g.instruction.trim();
    return Array.from({length:Math.ceil((end-g.start)/cols)},(_,r) => {
      const start = g.start + r*cols;
      const row=<section key={start} className="book-row" data-columns={cols}>
        {!inlineNumber && !r && <h2 role="button" tabIndex={0} onClick={()=>section(g.start)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();section(g.start);}}}><b>{number}.</b> <InlineMath text={typeset(g.instruction)}/></h2>}
        <div style={{display:"grid",gridTemplateColumns:"repeat("+cols+",minmax(0,1fr))",gap:"5mm"}}>
          {sheet.items.slice(start,Math.min(start+cols,end)).map((q,k) => {
            const n = start+k, label = partLetter(n-g.start);
            return <button key={n} title={"Question "+number+(single?"":label)} data-group={number} aria-pressed={index===n}
              className="book-part" onClick={() => select(n)}>
              {inlineNumber ? <b>{number}.</b> : !single && <span>({label})</span>}<div>
                <div className="ws-copy"><InlineMath text={typeset(answers?q.answer:q.question)}/></div>
                {q.diagram && <WorksheetDiagram diagram={q.diagram} answers={answers}/>}
                {q.bars && <SharingBars rows={q.bars} answers={answers}/>}
                {q.line && <Axes line={q.line} answers={answers}/>}
                {!answers && g.working && <Workspace {...g.working}/>}
              </div>
            </button>;
          })}
        </div>
      </section>;
      return {row,continued:r?number:null};
    });
  }
  const rows=sections.flatMap((g,i)=>renderRows(i,plan.columns[i]??g.columns));
  const heading = <div className="book-heading" role="button" tabIndex={0} onClick={onHeading} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onHeading();}}}><h1>{sheet.title}{answers?" · Answers":""}</h1>
    {!answers && <InlineMath text={typeset(sheet.instruction)}/>}</div>;
  useLayoutEffect(() => {
    const root=probe.current!;
    let frame=0, active=true;
    const measure=()=>{
      if (!active || !root.offsetWidth) return;
      const next=measureBook(root);
      setPlan(old => JSON.stringify(old)===JSON.stringify(next)?old:next);
    };
    const schedule=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(measure);
    };
    const observer=new ResizeObserver(schedule);
    root.querySelectorAll(".book-heading,.book-row").forEach(node=>observer.observe(node));
    const mutations=new MutationObserver(schedule);
    mutations.observe(root,{childList:true,subtree:true,characterData:true});
    document.fonts.addEventListener("loadingdone",schedule);
    measure();
    return ()=>{active=false;cancelAnimationFrame(frame);observer.disconnect();mutations.disconnect();document.fonts.removeEventListener("loadingdone",schedule);};
  }, [sheet,answers]);
  return <div className={answers?"ws-book key-copy":"ws-book"}>
    <div ref={probe} className="book-probe" aria-hidden>
      <div style={{height:"261mm",position:"absolute"}}/>{heading}
      {sections.map((g,i)=><div key={g.start}>
        {Array.from({length:Math.min(g.columns,(sections[i+1]?.start??sheet.items.length)-g.start)},(_,j)=>
          <div key={j} data-columns={j+1}>{renderRows(i,j+1).map(r=>r.row)}</div>)}
      </div>)}
    </div>
    {plan.pages.map(({ids,gaps},i) => <article key={i} style={{zoom}}>
      <div className="book-body" style={{fontSize:plan.size+"pt"}} title={"page "+(i+1)}>{heading}
        {rows[ids[0]]?.continued && <small className="book-cont">Question {rows[ids[0]].continued} continued</small>}
        {ids.map((j,k)=><div key={j} style={{paddingTop:gaps[k]}}>{rows[j]?.row}</div>)}</div>
      <footer>Maths Tools <span>{i+1} / {plan.pages.length}</span></footer>
    </article>)}
  </div>;
}
