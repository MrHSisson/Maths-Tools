function toRad(d: number) { return d * Math.PI / 180; }
function toDeg(r: number) { return r * 180 / Math.PI; }

// ─── INTERFACES ───────────────────────────────────────────────────────────────
export interface Pt { x: number; y: number; }

export interface AngleLabel {
  label: string;
  isUnknown: boolean;
  hideLabel?: boolean;
  value: number;
  pos: Pt;
  arcVertex: Pt;
  arcFrom: Pt;
  arcTo: Pt;
  showRightAngleSquare?: boolean;
  /** A value the working finds (not given in the question): drawn only once the Worked Example reaches this step. */
  appearsAt?: number;
  /** A label that is hidden until the Worked Example reaches this step (e.g. the second equal base angle). */
  showAtStep?: number;
  /** Authoring form of the two above: the `id` of the working entry that finds / reveals it (resolved to a step index). */
  appearsAtId?: string;
  showAtId?: string;
}

export interface AngleDrawing {
  edges: [Pt, Pt][];
  isoTickEdges?: [Pt, Pt][];
  straightLineExt?: { from: Pt; to: Pt };
  angles: AngleLabel[];
  answer: string;
}

// ─── GEOMETRY HELPERS ─────────────────────────────────────────────────────────
export function placeTriangle(a0: number, a1: number, a2: number, cx: number, cy: number, scale: number, rotDeg: number): Pt[] {
  const sinA0 = Math.sin(toRad(a0)), sinA1 = Math.sin(toRad(a1)), sinA2 = Math.sin(toRad(a2));
  const maxSin = Math.max(sinA0, sinA1, sinA2);
  const sideC = sinA2 / maxSin, sideB = sinA1 / maxSin;
  const v0: Pt = { x: 0, y: 0 };
  const v1: Pt = { x: sideC, y: 0 };
  const v2: Pt = { x: sideB * Math.cos(toRad(a0)), y: -sideB * Math.sin(toRad(a0)) };
  const allX = [v0.x, v1.x, v2.x], allY = [v0.y, v1.y, v2.y];
  const minX = Math.min(...allX), maxX = Math.max(...allX);
  const minY = Math.min(...allY), maxY = Math.max(...allY);
  const w = maxX - minX, h = maxY - minY;
  const factor = scale / Math.max(w, h, 0.001);
  const centred = [v0, v1, v2].map(v => ({ x: (v.x - minX - w / 2) * factor, y: (v.y - minY - h / 2) * factor }));
  const cos = Math.cos(toRad(rotDeg)), sin = Math.sin(toRad(rotDeg));
  return centred.map(v => ({ x: cx + v.x * cos - v.y * sin, y: cy + v.x * sin + v.y * cos }));
}

export function interiorAngleDeg(va: Pt, vb: Pt, vc: Pt): number {
  const ax = va.x - vb.x, ay = va.y - vb.y;
  const cx = vc.x - vb.x, cy = vc.y - vb.y;
  const dot = ax * cx + ay * cy;
  const len = Math.sqrt((ax * ax + ay * ay) * (cx * cx + cy * cy));
  return toDeg(Math.acos(Math.max(-1, Math.min(1, dot / Math.max(len, 0.0001)))));
}

export function labelPos(va: Pt, vb: Pt, vc: Pt, offset: number): Pt {
  const ax = va.x - vb.x, ay = va.y - vb.y;
  const cx = vc.x - vb.x, cy = vc.y - vb.y;
  const lenA = Math.sqrt(ax * ax + ay * ay), lenC = Math.sqrt(cx * cx + cy * cy);
  if (lenA < 0.001 || lenC < 0.001) return vb;
  const nx = ax / lenA + cx / lenC, ny = ay / lenA + cy / lenC;
  const len = Math.sqrt(nx * nx + ny * ny);
  if (len < 0.001) return vb;
  return { x: vb.x + (nx / len) * offset, y: vb.y + (ny / len) * offset };
}

export function estTW(s: string, fs: number) { return s.length * fs * 0.6; }

export function tickMark(v1: Pt, v2: Pt): { x1: number; y1: number; x2: number; y2: number }[] {
  const mx = (v1.x + v2.x) / 2, my = (v1.y + v2.y) / 2;
  const dx = v2.x - v1.x, dy = v2.y - v1.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 0.001) return [];
  const nx = -dy / len, ny = dx / len;
  const tickLen = 10;
  return [{ x1: mx - nx * tickLen / 2, y1: my - ny * tickLen / 2, x2: mx + nx * tickLen / 2, y2: my + ny * tickLen / 2 }];
}

/** Extend a segment beyond its end by a distance in drawing units. */
export function extend(from:Pt,to:Pt,distance:number):Pt {
  const length=Math.hypot(to.x-from.x,to.y-from.y);
  if(!length) throw Error("A segment needs two distinct points.");
  return {x:to.x+(to.x-from.x)*distance/length,y:to.y+(to.y-from.y)*distance/length};
}

export function angleMark(from:Pt,vertex:Pt,to:Pt,value:number,unknown=false):AngleLabel {
  return {label:unknown?"x":value+"°",isUnknown:unknown,value,
    pos:labelPos(from,vertex,to,40),arcFrom:from,arcVertex:vertex,arcTo:to,
    showRightAngleSquare:!unknown && value===90};
}

export type TriangleSpec = {a:number;b:number;rotation:number;mode:"interior"|"isosceles"|"exterior"};
export function validTriangle(t:TriangleSpec):boolean {
  return ["interior","isosceles","exterior"].includes(t.mode) &&
    Number.isInteger(t.rotation) && t.rotation>=0 && t.rotation<360 &&
    Number.isInteger(t.a) && Number.isInteger(t.b) && t.a>=20 && t.b>=20 && t.a+t.b<=160 &&
    (t.mode!=="isosceles" || t.a===t.b);
}

/** a and b are the two supplied interior angles. For isosceles, a single
 * labelled base and matching side ticks supply both. */
export function triangleDrawing(t:TriangleSpec):AngleDrawing {
  if(!validTriangle(t)) throw Error("Choose integer angles of at least 20° totalling at most 160°, equal bases for isosceles and rotation 0–359°.");
  const {a,b,rotation,mode}=t;
  const c=180-a-b;
  const exterior=mode==="exterior";
  const [left,right,top]=placeTriangle(a,exterior?c:b,exterior?b:c,200,195,230,rotation);
  const edges:[Pt,Pt][]=[[left,right],[right,top],[top,left]];
  const first=angleMark(top,left,right,a);
  if(exterior) {
    const tip=extend(left,right,80);
    return {edges,straightLineExt:{from:right,to:tip},
      angles:[first,angleMark(left,top,right,b),angleMark(top,right,tip,a+b,true)],
      answer:"x = "+(a+b)+"°"};
  }
  const second=angleMark(left,right,top,b);
  const picture:AngleDrawing={edges,angles:[first,second,angleMark(right,top,left,c,true)],answer:"x = "+c+"°"};
  if(mode==="isosceles"){
    picture.isoTickEdges=[[left,top],[right,top]];
    second.hideLabel=true;
    second.showAtStep=1;
  }
  return picture;
}
