/** When an element is on the slide, by click. `step` is the click it appears on; `hideAt` (optional) is the click it goes away on, so a
 *  highlight can follow the working from one click to the next. While presenting (`upTo` is the click reached) it shows for
 *  `step <= upTo < hideAt`. With no click (the editor, print, review) it shows in the editor, so it can be placed and edited, and
 *  not in print, where a stack of highlights would only smudge the page. */
export const isConcealed = (el: { step?: number; hideAt?: number }, upTo: number | undefined, editor = false): boolean => {
  if (upTo === undefined) return el.hideAt !== undefined && !editor;
  return (el.step ?? 0) > upTo || (el.hideAt !== undefined && upTo >= el.hideAt);
};
