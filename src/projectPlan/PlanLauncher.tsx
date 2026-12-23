import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ListTodo } from "lucide-react";

const KEY = "mt-project-plan-launcher";
const MARGIN = 8;
type Position = { x: number; y: number };

function load(): Position | undefined {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (value && Number.isFinite(value.x) && Number.isFinite(value.y)) return { x: value.x, y: value.y };
  } catch { /* Storage is unavailable or the saved position is invalid. */ }
}

/** The phone's floating Project dashboard button (logged in only). Drag it out of the way; the place is remembered on the device. */
export default function PlanLauncher({ onOpen }: { onOpen: () => void }) {
  const [position, setPosition] = useState(load);
  const drag = useRef<{ id: number; start: Position; origin: Position; moved: boolean }>();
  const dragged = useRef(false);

  function moved(event: ReactPointerEvent<HTMLButtonElement>): Position | undefined {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.start.x, dy = event.clientY - current.start.y;
    if (!current.moved && Math.hypot(dx, dy) < 5) return;
    current.moved = true;
    const size = event.currentTarget.offsetWidth, view = document.documentElement;
    const clamp = (value: number, limit: number) => Math.max(MARGIN, Math.min(value, limit - size - MARGIN));
    return { x: clamp(current.origin.x + dx, view.clientWidth), y: clamp(current.origin.y + dy, view.clientHeight) };
  }

  return <button type="button" aria-label="Open Project dashboard" title="Project dashboard (drag to move)"
    className="fixed bottom-24 left-3 z-[2000] grid size-11 touch-none select-none place-items-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-lift print:hidden"
    style={position && { left: `min(${position.x}px, calc(100% - 3.25rem))`, top: `min(${position.y}px, calc(100% - 3.25rem))`, bottom: "auto" }}
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      dragged.current = false;
      drag.current = { id: event.pointerId, start: { x: event.clientX, y: event.clientY }, origin: { x: bounds.left, y: bounds.top }, moved: false };
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerMove={event => { const next = moved(event); if (next) setPosition(next); }}
    onPointerUp={event => {
      const next = moved(event);
      drag.current = undefined;
      if (!next) return;
      dragged.current = true;
      setPosition(next);
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Keep it for this visit. */ }
    }}
    onPointerCancel={() => { drag.current = undefined; }}
    onClick={event => { if (dragged.current && event.detail !== 0) { dragged.current = false; return; } onOpen(); }}>
    <ListTodo size={20} aria-hidden />
  </button>;
}
