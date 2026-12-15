import {useLayoutEffect, useRef, useState} from "react";
import {InlineMath} from "../shared/components/MathRenderer";
import {pages, typeset, type Sheet} from "./model";
import {fitGrid} from "./layout";

export default function Grid({sheet,answers,index,select,zoom,heading:onHeading}:{
  sheet: Sheet; answers:boolean; index:number; select:(i:number)=>void; zoom:number; heading:()=>void;
}) {
  const probe=useRef<HTMLDivElement>(null);
  const [shape,setShape]=useState({columns:sheet.columns,rows:sheet.rows});
  useLayoutEffect(()=>{
    const root=probe.current!;
    let frame=0;
    const measure=()=>{
      if (!root.offsetWidth) return;
      const options=Array.from(root.children,(group,i)=>{
        const cells=Array.from(group.children) as HTMLElement[];
        return {
          columns:i+1,
          overflow:cells.some(c=>c.scrollWidth>c.clientWidth+1),
          height:Math.max(...cells.map(c=>c.getBoundingClientRect().height))
        };
      });
      const next=fitGrid(options,sheet.rows,sheet.items.length);
      setShape(prev=>prev.rows===next.rows && prev.columns===next.columns?prev:next);
    };
    const schedule=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(measure);
    };
    const observer=new ResizeObserver(schedule);
    root.querySelectorAll(".ws-cell").forEach(cell=>observer.observe(cell));
    const changes=new MutationObserver(schedule);
    changes.observe(root,{childList:true,subtree:true});
    document.fonts.addEventListener("loadingdone",schedule);
    measure();
    return ()=>{observer.disconnect();changes.disconnect();cancelAnimationFrame(frame);document.fonts.removeEventListener("loadingdone",schedule);};
  },[sheet]);
  const sheets=pages({...sheet,...shape});
  function cell(n:number,measuring=false) {
    const q=sheet.items[n];
    return <button key={n} title={"Question "+(n+1)} className="ws-cell" aria-pressed={index===n} onClick={()=>select(n)}>
      <b>{n+1}</b><div><InlineMath text={typeset(q.question)}/></div>
      {answers || measuring ? <div className="ws-answer"><InlineMath text={typeset(q.answer)}/></div> : <div className={sheet.paper}/>}
    </button>;
  }
  return <>
    <div className="grid-probe" ref={probe} aria-hidden>
      {Array.from({length:sheet.columns},(_,i)=><div className="ws-grid" key={i} style={{gridTemplateColumns:"repeat("+(i+1)+",minmax(0,1fr))"}}>
        {sheet.items.map((_,n)=>cell(n,true))}
      </div>)}
    </div>
    {sheets.map((group,p)=><article key={p} style={{zoom}}>
      <div className="ws-head" role="button" tabIndex={0} onClick={onHeading} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onHeading();}}}>
        <div className="flex justify-between text-xs font-bold uppercase tracking-widest"><span>{answers?"Answer sheet":"Practice"}</span>{!answers && <span>Name ___________________</span>}</div>
        <h1>{sheet.title}</h1><InlineMath text={typeset(sheet.instruction)}/>
      </div>
      <div className="ws-grid" data-columns={shape.columns} style={{gridTemplateColumns:"repeat("+shape.columns+",minmax(0,1fr))",gridTemplateRows:"repeat("+shape.rows+",minmax(0,1fr))"}}>
        {group.map((_,i)=>cell(p*shape.rows*shape.columns+i))}
      </div>
      <footer>Maths Tools <span>{p+1} / {sheets.length}</span></footer>
    </article>)}
  </>;
}
