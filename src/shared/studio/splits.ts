/** How a laptop's width is shared between the picture (on the left) and the words beside it, in fifths or halves: the question page and the working
 *  use the same four. Written out whole so Tailwind sees them. */
export const SPLITS = [
  { id: "23", label: "2:3", title: "Picture two fifths", pic: "lg:w-[40%]", work: "lg:w-[60%]" },
  { id: "11", label: "1:1", title: "Picture half", pic: "lg:w-[50%]", work: "lg:w-[50%]" },
  { id: "32", label: "3:2", title: "Picture three fifths", pic: "lg:w-[60%]", work: "lg:w-[40%]" },
  { id: "21", label: "2:1", title: "Picture two thirds", pic: "lg:w-[66%]", work: "lg:w-[34%]" },
] as const;
export type SplitId = (typeof SPLITS)[number]["id"];
