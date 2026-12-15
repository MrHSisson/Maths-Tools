import {lazy,Suspense,useEffect,useRef} from "react";
import {createPortal} from "react-dom";
import type {Choice} from "./Gallery";

const Gallery=lazy(()=>import("./Gallery"));
export function RepresentationPicker({action,insert,close}:{action:string;insert:(choice:Choice)=>void;close:()=>void}){
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=ref.current!;
    dialog.showModal();
    return ()=>dialog.close();
  },[]);
  return createPortal(<dialog ref={ref} aria-label="Choose a representation" onCancel={close}
    onKeyDown={e=>e.stopPropagation()} onPointerDown={e=>e.stopPropagation()}
    style={{width:"min(1160px,96vw)",height:"92dvh",margin:"auto",padding:0,borderRadius:16,background:"#f5f3f0",overscrollBehavior:"contain"}}>
    <div className="sticky top-0 z-10 flex justify-between items-center bg-white border-b px-5 py-2">
      <strong className="text-sm text-slate-600">{action}</strong>
      <button aria-label="Close gallery" className="text-xl px-3" onClick={close}>×</button>
    </div>
    <Suspense fallback={<p className="p-6">Loading representations…</p>}>
      <Gallery picker={{action,insert,scroll:()=>ref.current?.scrollTo(0,0)}}/>
    </Suspense>
  </dialog>,document.body);
}
