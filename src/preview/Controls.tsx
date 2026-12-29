import { useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronUp, ChevronDown, Keyboard, Move } from "lucide-react";
import { padGain } from "./preview";

type Point = { x: number; y: number };
const keyStyle = "rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm active:bg-indigo-100 min-h-10";

// Synthetic wheel events have no browser default action. Scroll the first pane
// under the cursor that can move, unless the tool handled the wheel itself.
function scrollAt(doc: Document | null | undefined, point: Point, deltaY: number) {
  const target = doc?.elementFromPoint(point.x, point.y);
  if (!doc || !target || !deltaY) return;
  const wheel = new WheelEvent("wheel", {
    bubbles: true, cancelable: true, clientX: point.x, clientY: point.y, deltaY,
  });
  if (!target.dispatchEvent(wheel)) return;
  for (let el: Element | null = target; el; el = el.parentElement) {
    const style = getComputedStyle(el);
    const root = el === doc.scrollingElement;
    if (!root && !["auto", "scroll", "overlay"].includes(style.overflowY)) continue;
    if (el.scrollHeight <= el.clientHeight) continue;
    const before = el.scrollTop;
    el.scrollBy({ top: deltaY, behavior: "instant" });
    if (el.scrollTop !== before || style.overscrollBehaviorY !== "auto") return;
  }
}

function ScrollWheel({ scroll }: { scroll: (delta: number) => void }) {
  const finger = useRef<{ id: number; y: number }>();
  function start(e: PointerEvent) {
    if (finger.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    finger.current = { id: e.pointerId, y: e.clientY };
  }
  function roll(e: PointerEvent<HTMLDivElement>) {
    if (finger.current?.id !== e.pointerId) return;
    const dy = e.clientY - finger.current.y;
    finger.current.y = e.clientY;
    e.currentTarget.style.backgroundPositionY = e.clientY + "px";
    scroll(dy * 5);
  }
  return <div role="group" aria-label="Scroll wheel" className="flex w-11 shrink-0 flex-col items-center rounded-2xl border border-slate-300 bg-slate-100 text-slate-600">
    <button aria-label="Scroll up" className="grid h-9 w-full place-items-center active:text-indigo-700" onClick={() => scroll(-160)}><ChevronUp size={18} /></button>
    <div aria-hidden="true" className="w-full flex-1 touch-none cursor-ns-resize active:text-indigo-700"
      style={{ backgroundImage: "linear-gradient(currentColor 2px, transparent 2px)", backgroundSize: "16px 7px", backgroundRepeat: "repeat-y", backgroundPosition: "center" }}
      onPointerDown={start} onPointerMove={roll} onContextMenu={e => e.preventDefault()}
      onLostPointerCapture={() => { finger.current = undefined; }} />
    <button aria-label="Scroll down" className="grid h-9 w-full place-items-center active:text-indigo-700" onClick={() => scroll(160)}><ChevronDown size={18} /></button>
  </div>;
}

type Gestures = { scroll: (delta: number) => void; zoom: (factor: number) => void };

function Trackpad({ move, tap, dragging, gestures, overlay }: { gestures?: Gestures; overlay?: boolean; dragging: boolean; move: (dx: number, dy: number) => void; tap: () => void }) {
  const contact = useRef<{ id: number; x: number; y: number; start: number; time: number; moved: boolean }>();
  const fingers = useRef(new Map<number, Point>());
  const pair = useRef<{ gap: number; y: number; mode?: "scroll" | "zoom" }>();
  function measure() {
    const [a, b] = fingers.current.values();
    return { gap: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), y: (a.y + b.y) / 2 };
  }

  function start(e: PointerEvent) {
    if (gestures && e.pointerType === "touch") {
      e.currentTarget.setPointerCapture(e.pointerId);
      fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (fingers.current.size > 1) {
        contact.current = undefined;
        pair.current = measure();
        return;
      }
    }
    if (contact.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    contact.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: e.timeStamp, time: e.timeStamp, moved: false };
  }
  function slide(e: PointerEvent) {
    if (gestures && fingers.current.has(e.pointerId)) {
      fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const prev = pair.current;
      if (prev && fingers.current.size === 2) {
        const next = measure();
        const dy = prev.y - next.y;
        const spread = Math.abs(next.gap - prev.gap);
        if (!prev.mode && Math.max(spread, Math.abs(dy)) < 6) return;
        const mode = prev.mode ?? (spread > 1.5 * Math.abs(dy) ? "zoom" : "scroll");
        if (mode === "zoom") gestures.zoom(next.gap / prev.gap);
        else gestures.scroll(dy * 3);
        pair.current = { ...next, mode };
        return;
      }
    }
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
    if (fingers.current.delete(e.pointerId)) {
      pair.current = fingers.current.size === 2 ? measure() : undefined;
    }
    const finger = contact.current;
    if (!finger || finger.id !== e.pointerId) return;
    contact.current = undefined;
    if (e.type === "pointerup" && !finger.moved && e.timeStamp - finger.start < 300
      && Math.hypot(e.clientX - finger.x, e.clientY - finger.y) < 3) tap();
  }
  return <div aria-label="Move cursor" role="group"
    onPointerDown={start} onPointerMove={slide} onPointerUp={finish}
    onPointerCancel={finish} onLostPointerCapture={finish} onContextMenu={e => e.preventDefault()}
    className={overlay ? "absolute inset-0 touch-none select-none" : "grid h-full touch-none place-items-center rounded-2xl border border-slate-300 bg-slate-100 text-center text-xs font-medium text-slate-500 shadow-inner active:bg-indigo-50"}>
    {!overlay && <span className="pointer-events-none">{dragging ? "Swipe to drag · Tap to drop" : "Swipe to move · Tap to click"}</span>}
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

export function Controls({ landscape, frame, point, move, dock, slot, zoom }: {
  dock: boolean; slot: HTMLDivElement | null; zoom: Gestures["zoom"];
  landscape: boolean; frame: React.RefObject<HTMLIFrameElement | null>; point: Point;
  move: (dx: number, dy: number) => void;
}) {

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

  const scroll = (delta: number) => scrollAt(frame.current?.contentDocument, point, delta);
  const shortcuts = keys && <div className={landscape
    ? "absolute bottom-[max(8px,env(safe-area-inset-bottom))] right-[calc(4rem+env(safe-area-inset-right))] z-[4] grid w-64 grid-cols-4 gap-1 rounded-xl bg-white p-2 shadow-lg"
    : "mb-2 grid grid-cols-4 gap-1"}>
      {["Escape","Tab"," ","Enter","ArrowLeft","ArrowUp","ArrowDown","ArrowRight"].map((key,i) =>
        <button key={key} className={keyStyle + " !px-1"} onClick={() => {
          const doc = frame.current?.contentDocument;
          if (doc) shortcut(doc, key);
        }}>{["Esc","Tab","Space","Enter","←","↑","↓","→"][i]}</button>)}
    </div>;
  const actions = <>
        <button className={keyStyle + " flex flex-1 flex-col items-center justify-center gap-0.5 !px-1" + (drag ? " !border-indigo-700 !bg-indigo-700 !text-white" : "")}
          aria-pressed={!!drag} onClick={() => press(true)}>
          <Move size={17} />{drag ? "Drop" : "Drag"}
        </button>
        <button className={keyStyle + " flex flex-1 flex-col items-center justify-center gap-0.5 !px-1" + (keys ? " !bg-indigo-100" : "")}
          aria-label="Shortcuts" aria-expanded={keys} onClick={() => setKeys(!keys)}>
          <Keyboard size={19} />{!landscape && "Keys"}
        </button>
  </>;

  if (landscape) return <>
    {dock ? <section aria-label="Side trackpad" className="flex w-[clamp(168px,25vw,288px)] shrink-0 gap-1.5 bg-white p-2">
      <ScrollWheel scroll={scroll} />
      <div className="min-w-0 flex-1">
        <Trackpad move={move} tap={() => press(false)} dragging={!!drag} gestures={{ scroll, zoom }} />
      </div>
    </section> : <Trackpad overlay move={move} tap={() => press(false)} dragging={!!drag} gestures={{ scroll, zoom }} />}
    {slot && createPortal(actions, slot)}
    {slot && shortcuts}
  </>;

  return <section aria-label="Trackpad controls" onMouseDown={e => e.preventDefault()}
    className="mx-2 mb-2 max-h-[90dvh] flex-none select-none overflow-auto rounded-3xl border border-slate-200 bg-white/95 p-2 shadow-lg">
    {shortcuts}
    <div className="flex gap-1.5">
      <ScrollWheel scroll={scroll} />
      <div className="min-w-0 flex-1" style={{ height: "clamp(112px, 22dvh, 180px)" }}>
        <Trackpad move={move} tap={() => press(false)} dragging={!!drag} />
      </div>
      <div className="flex w-14 flex-col gap-1.5">{actions}</div>
    </div>
  </section>;
}
