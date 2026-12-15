import { useLayoutEffect, useRef, type ReactNode } from "react";

export function ObjectMenu({ x, y, close, children }: {
  x: number; y: number; close: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const menu = ref.current!;
    const anchor = document.activeElement;
    const position = () => {
      menu.style.left = Math.max(8, Math.min(x, innerWidth - menu.offsetWidth - 8)) + "px";
      menu.style.top = Math.max(8, Math.min(y, innerHeight - menu.offsetHeight - 8)) + "px";
    };
    position();
    const buttons = () => Array.from(menu.querySelectorAll<HTMLButtonElement>("button:enabled"));
    buttons()[0]?.focus({ preventScroll: true });
    const outside = (event: PointerEvent) => { if (!menu.contains(event.target as Node)) close(); };
    const keys = (event: KeyboardEvent) => {
      const items = buttons();
      const index = items.indexOf(document.activeElement as HTMLButtonElement);
      if (event.key === "Escape") {
        close();
        if (anchor instanceof HTMLElement) anchor.focus({ preventScroll: true });
      } else if (["ArrowDown", "ArrowUp", "Tab"].includes(event.key)) {
        const step = event.key === "ArrowUp" || event.shiftKey ? -1 : 1;
        items[(index + step + items.length) % items.length]?.focus();
      } else return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("keydown", keys, true);
    window.addEventListener("pointerdown", outside, true);
    window.addEventListener("resize", position);
    return () => {
      window.removeEventListener("keydown", keys, true);
      window.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("resize", position);
    };
  }, [x, y, close]);
  return <div ref={ref} role="dialog" aria-label="Object actions" onContextMenu={e => e.preventDefault()}
    className="fixed z-[2600] max-h-[calc(100dvh-16px)] w-60 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-xl"
    onClick={e => { if ((e.target as HTMLElement).closest("button")) close(); }}>{children}</div>;
}
