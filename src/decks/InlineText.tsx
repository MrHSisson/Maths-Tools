import { useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent, type RefObject } from "react";
import { cssFor, styleAt, type Span, type TextBox } from "./textStyles";

export function selectionIn(root: HTMLElement): Span | null {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return null;
  const range = selection.getRangeAt(0);
  if (!root.contains(range.commonAncestorContainer)) return null;
  const prefix = range.cloneRange();
  prefix.selectNodeContents(root);
  prefix.setEnd(range.startContainer, range.startOffset);
  const start = prefix.toString().length;
  return { start, end: start + range.toString().length };
}

export function selectText(root: HTMLElement, span: Span) {
  const range = document.createRange();
  range.selectNodeContents(root);
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let offset = 0, started = false;
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const end = offset + (node.textContent?.length ?? 0);
    if (!started && span.start <= end) {
      range.setStart(node, span.start - offset);
      started = true;
    }
    if (span.end <= end) {
      range.setEnd(node, span.end - offset);
      break;
    }
    offset = end;
  }
  if (!started) range.collapse(false);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

// Keep browser selection and IME composition out of React's DOM reconciliation.
// Only plain strings and style properties cross the boundary into the deck.
export function InlineText({ box, root, style, onText, onKeys, onSelection }: {
  box: TextBox; root: RefObject<HTMLDivElement>; style: CSSProperties;
  onText: (text: string, caret: number) => void;
  onKeys: (e: KeyboardEvent) => void; onSelection: (span: Span) => void;
}) {
  const composing = useRef(false);
  const pending = useRef<Span | null>(null);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || composing.current) return;
    const restore = pending.current ?? selectionIn(el);
    pending.current = null;
    const points = [...new Set([0, ...(box.runs ?? []).flatMap(r => [r.start, r.end]), box.text.length])];
    const spans = points.slice(1).map((end, i) => {
      const span = document.createElement("span");
      span.textContent = box.text.slice(points[i], end);
      Object.assign(span.style, cssFor(styleAt(box, points[i]), box.size));
      return span;
    });
    el.replaceChildren(...spans);
    if (!box.text || box.text.endsWith("\n")) el.append(document.createElement("br"));
    if (restore && document.activeElement === el) selectText(el, restore);
  }, [box, root]);
  useLayoutEffect(() => {
    const changed = () => {
      const el = root.current;
      const range = el && selectionIn(el);
      if (range) onSelection(range);
    };
    document.addEventListener("selectionchange", changed);
    return () => document.removeEventListener("selectionchange", changed);
  }, [root, onSelection]);
  const insert = (value: string) => {
    const el = root.current;
    if (!el) return;
    const range = selectionIn(el);
    if (!range) return;
    const at = range.start + value.length;
    pending.current = { start: at, end: at };
    onText(box.text.slice(0, range.start) + value + box.text.slice(range.end), at);
  };
  const read = () => {
    const el = root.current;
    if (!el || composing.current) return;
    const text = el.textContent ?? "";
    const at = selectionIn(el)?.end ?? text.length;
    pending.current = { start: at, end: at };
    onText(text, at);
  };
  return <div ref={root} role="textbox" aria-label="Slide text" aria-multiline="true"
    contentEditable="plaintext-only" spellCheck={false} suppressContentEditableWarning
    style={{ ...style, whiteSpace: "pre-wrap", overflowWrap: "anywhere", cursor: "text", userSelect: "text" }}
    onPointerDown={e => e.stopPropagation()}
    onCompositionStart={() => { composing.current = true; }}
    onCompositionEnd={() => { composing.current = false; read(); }}
    onInput={read}
    onDrop={e => e.preventDefault()}
    onPaste={e => { e.preventDefault(); insert(e.clipboardData.getData("text/plain").replace(/\r\n?/g, "\n")); }}
    onKeyDown={e => {
      if (composing.current) return;
      if (e.key === "Enter") {
        e.preventDefault();
        const caret = selectionIn(e.currentTarget);
        const line = box.text.slice(0, caret?.start).split("\n").pop() ?? "";
        if (!e.shiftKey && line === "• " && caret) {
          selectText(e.currentTarget, { start: caret.start - 2, end: caret.end });
          insert("");
        } else insert(!e.shiftKey && line.startsWith("• ") ? "\n• " : "\n");
      }
      else onKeys(e);
    }} />;
}
