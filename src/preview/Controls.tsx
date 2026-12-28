import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeftRight, Keyboard, MousePointer2 } from "lucide-react";
import { padGain } from "./preview";

type Point = { x: number; y: number };
const keyStyle = "rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm active:bg-indigo-100 min-h-10";

function Trackpad({ move, tap }: { move: (dx: number, dy: number) => void; tap: () => void }) {
  const contact = useRef<{ id: number; x: number; y: number; start: number; time: number; moved: boolean }>();
  function start(e: PointerEvent) {
    if (contact.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    contact.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: e.timeStamp, time: e.timeStamp, moved: false };
  }
  function slide(e: PointerEvent) {
    const finger = contact.current;
    if (!finger || finger.id !== e.pointerId) return;
    const dx = e.clientX - finger.x, dy = e.clientY - finger.y;
    const distance = Math.hypot(dx, dy);
    if (!finger.moved && distance < 3) return;
    const gain = padGain(distance, e.timeStamp - finger.time);
    move(dx * gain, dy * gain);
    finger.moved = true;
    finger.x = e.clientX;
    finger.y = e.clientY;
    finger.time = e.timeStamp;
  }
  function finish(e: PointerEvent) {
    const finger = contact.current;
    if (!finger || finger.id !== e.pointerId) return;
    contact.current = undefined;
    if (e.type === "pointerup" && !finger.moved && e.timeStamp - finger.start < 300
      && Math.hypot(e.clientX - finger.x, e.clientY - finger.y) < 3) tap();
  }
  return <div aria-label="Move cursor" role="group"
    onPointerDown={start} onPointerMove={slide} onPointerUp={finish}
    onPointerCancel={finish} onLostPointerCapture={finish} onContextMenu={e => e.preventDefault()}
    className="grid h-full touch-none place-items-center rounded-2xl border border-slate-300 bg-slate-100 text-center text-xs font-medium text-slate-500 shadow-inner active:bg-indigo-50">
    <span className="pointer-events-none">Swipe to move<br />Tap to click</span>
  </div>;
}

// Dispatch into the frame's own document, with coordinates before the CSS scale.
function mouse(target: Element, type: string, point: Point, down: boolean) {
  const view = target.ownerDocument.defaultView!;
  const init = { view, bubbles: true, cancelable: true, clientX: point.x, clientY: point.y, buttons: down ? 1 : 0 };
  if (type !== "click") {
    target.dispatchEvent(new PointerEvent("pointer" + type, { ...init, pointerType: "mouse", pointerId: 1, isPrimary: true }));
  }
  target.dispatchEvent(new MouseEvent(type === "click" ? type : "mouse" + type, init));
}

function shortcut(doc: Document, key: string) {
  const target = doc.activeElement ?? doc.body;
  const init = { key, code: key === " " ? "Space" : key, bubbles: true, cancelable: true };
  if (target.dispatchEvent(new KeyboardEvent("keydown", init))) {
    if (key === "Tab") {
      const items = Array.from(doc.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea, [tabindex]"))
        .filter(el => el.tabIndex >= 0 && !el.matches(":disabled") && el.getClientRects().length && !el.closest("[inert]"));
      items[(items.indexOf(target as HTMLElement) + 1) % items.length]?.focus();
    } else if (key === "Enter" || key === " ") {
      if (target.matches("button,a[href],input[type=checkbox],[role=button]")) (target as HTMLElement).click();
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      doc.defaultView?.scrollBy(0, key === "ArrowDown" ? 80 : -80);
    }
  }
  target.dispatchEvent(new KeyboardEvent("keyup", init));
}

export function Controls({ landscape, frame, point, move }: {
  landscape: boolean; frame: React.RefObject<HTMLIFrameElement | null>; point: Point;
  move: (dx: number, dy: number) => void;
}) {
  const [left, setLeft] = useState(false);
  const [keys, setKeys] = useState(false);
  const [drag, setDrag] = useState<Element>();
  const hover = useRef<Element | null>(null);
  const current = useRef(point);
  useEffect(() => {
    const el = frame.current;
    const reset = () => { hover.current = null; setDrag(undefined); };
    el?.addEventListener("load", reset);
    return () => el?.removeEventListener("load", reset);
  }, [frame]);
  useEffect(() => {
    current.current = point;
    const target = frame.current?.contentDocument?.elementFromPoint(point.x, point.y);
    if (!target) return;
    if (hover.current !== target) {
      if (hover.current?.isConnected) mouse(hover.current, "out", point, !!drag);
      mouse(target, "over", point, !!drag);
      hover.current = target;
    }
    mouse(drag ?? target, "move", point, !!drag);
  }, [frame, point, drag]);
  useEffect(() => () => {
    if (drag?.isConnected && drag.ownerDocument.defaultView) mouse(drag, "up", current.current, false);
  }, [drag]);
  useEffect(() => () => {
    if (hover.current?.isConnected) mouse(hover.current, "out", current.current, false);
  }, []);

  function press(hold: boolean) {
    if (drag) { setDrag(undefined); return; }
    const target = frame.current?.contentDocument?.elementFromPoint(point.x, point.y);
    if (!target) return;
    mouse(target, "down", point, true);
    target.closest<HTMLElement>("button, a, input, select, textarea, [tabindex]")?.focus({ preventScroll: true });
    if (hold) { setDrag(target); return; }
    mouse(target, "up", point, false);
    mouse(target, "click", point, false);
  }

  return <section aria-label="Trackpad controls" onMouseDown={e => e.preventDefault()}
    className={"select-none flex-none max-h-[90dvh] overflow-auto rounded-3xl border border-slate-200 bg-white/95 p-2 shadow-lg " +
      (landscape ? "absolute bottom-[max(8px,env(safe-area-inset-bottom))] " + (left ? "left-[max(8px,env(safe-area-inset-left))]" : "right-[calc(3.5rem+env(safe-area-inset-right))]") : "mx-2 mb-2")}>
    {keys && <div className="mb-2 grid grid-cols-4 gap-1">
      {["Escape","Tab"," ","Enter","ArrowLeft","ArrowUp","ArrowDown","ArrowRight"].map((key,i) =>
        <button key={key} className={keyStyle + " !px-1"} onClick={() => {
          const doc = frame.current?.contentDocument;
          if (doc) shortcut(doc, key);
        }}>{["Esc","Tab","Space","Enter","←","↑","↓","→"][i]}</button>)}
    </div>}
    <div className="flex items-center justify-evenly gap-3">
      <div className={landscape ? "w-[min(24vw,190px)]" : "min-w-0 flex-1"} style={{ height: landscape ? "min(38dvh, 144px)" : "min(23dvh, 184px, 46vw)" }}><Trackpad move={move} tap={() => press(false)} /></div>
      <div className="grid grid-cols-2 gap-1.5">
        <button className="col-span-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-700 font-semibold text-white active:bg-indigo-900" onClick={() => press(false)}>
          <MousePointer2 size={17} />{drag ? "Drop" : "Click"}
        </button>
        <button className={keyStyle} onClick={() => press(true)} disabled={!!drag} style={{ opacity: drag ? 0.5 : 1 }}>Drag</button>
        <button className={keyStyle} aria-label="Shortcuts" aria-expanded={keys} onClick={() => setKeys(!keys)}><Keyboard size={20} /></button>
        {landscape && <button className={keyStyle+" col-span-2 flex justify-center items-center"} aria-label="Switch trackpad side" onClick={() => setLeft(!left)}><ArrowLeftRight size={18} /></button>}
      </div>
    </div>
  </section>;
}
