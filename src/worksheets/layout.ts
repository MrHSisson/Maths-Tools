import { packRows } from "./model";

export type Option = {columns:number; heights:number[]; overflow:number; crowd:number};
export function choose(options:Option[]) {
  const score = (o:Option) => o.overflow*100000 + o.crowd + o.heights.reduce((a,b)=>a+b,0) + o.columns*0.3;
  return options.reduce((best,o)=>score(o)<score(best)?o:best);
}

function inspect(el:HTMLElement):Option {
  const columns=Number(el.dataset.columns);
  const heights=Array.from(el.children,row=>row.getBoundingClientRect().height);
  let overflow=0, crowd=0;
  const parts=el.querySelectorAll<HTMLElement>(".book-part");
  const cells=Array.from(parts);
  for (const part of cells) {
    const body=part.lastElementChild as HTMLElement;
    const width=body.getBoundingClientRect().width;
    const axes=body.querySelector("svg.ws-axes");
    if (part.scrollWidth>part.clientWidth+1 || body.scrollWidth>body.clientWidth+1 ||
        (axes && axes.getBoundingClientRect().width<210)) overflow++;
    const prose=(body.querySelector(".ws-copy") as HTMLElement);
    const maths=prose.querySelectorAll<HTMLElement>(".katex");
    for (const expression of maths) {
      const rect=expression.getBoundingClientRect();
      // Fractions and tall operators need more surrounding space.
      const reserve=rect.height>25 ? 20 : 10;
      const spare=width-rect.width;
      if (spare<reserve) crowd+=6*(reserve-spare);
    }
    if (prose.offsetHeight>42 && width<240 && !maths.length) crowd+=35;
    if (prose.offsetHeight>31 && width<180 && maths.length) crowd+=18;
  }
  if (columns>2 && cells.length%columns===1) crowd+=10;
  return {columns,heights,overflow,crowd};
}

function measureAtSize(probe:HTMLElement, size:number) {
  probe.style.fontSize=size+"pt";
  const [body,heading,...groups]=Array.from(probe.children);
  const capacity=body.getBoundingClientRect().height-heading.getBoundingClientRect().height-6;
  const choices=groups.map(group=>choose(Array.from(group.children,el=>inspect(el as HTMLElement))));
  const heights:number[]=[], starts:number[]=[];
  for (const option of choices) {
    starts.push(heights.length);
    heights.push(...option.heights);
  }
  const pages=packRows(heights,capacity,starts).map(ids=>{
    const space=capacity-ids.reduce((sum,id)=>sum+heights[id],0);
    const weights=ids.map(id=>starts.includes(id)?1.6:1);
    const unit=Math.max(0,Math.min(12,space*0.8/weights.reduce((sum,w)=>sum+w,0)));
    return {ids,gaps:weights.map(w=>Math.round(unit*w*10)/10)};
  });
  const overflow=choices.some(c=>c.overflow || c.heights.some(h=>h>capacity));
  const slack=1-heights.reduce((sum,h)=>sum+h,0)/(capacity*pages.length);
  return {columns:choices.map(c=>c.columns),pages,size,overflow,slack};
}

// Prefer the larger face only when it keeps the page count and leaves
// enough room to distinguish groups. Both measurements use print dimensions.
export function measureBook(probe:HTMLElement) {
  const normal=measureAtSize(probe,11);
  let result=normal;
  if (!normal.overflow && normal.slack>0.21) {
    const larger=measureAtSize(probe,12);
    if (!larger.overflow && larger.pages.length===normal.pages.length && larger.slack>0.06)
      result=larger;
  }
  probe.style.fontSize=result.size+"pt";
  return result;
}

// Measure both copies together so a teacher and pupil can refer to the same cell.
export function fitGrid(options:{columns:number;overflow:boolean;height:number}[],maxRows:number,count:number) {
  const px=96/25.4;
  const choices=options.map(({columns,overflow,height})=>{
    const rows=Math.max(1,Math.min(maxRows,Math.floor(230*px/(height+4*px+2))));
    const pages=Math.ceil(count/(columns*rows));
    const balanced=Math.max(1,Math.ceil(count/(columns*pages)));
    return {columns,rows:balanced,score:(overflow?10000:0)+pages*100+Math.abs(maxRows-rows)*2-columns};
  });
  const {columns,rows}=choices.reduce((a,b)=>a.score<=b.score?a:b);
  return {columns,rows};
}
