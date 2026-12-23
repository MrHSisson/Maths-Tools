// Marks bracketed source references (page numbers, entry and catalogue IDs) so the reader can hide
// them. Only brackets made entirely of references are marked: "(J)", worked values and short
// explanations stay. Tables and headings are left alone, because there the references are the content.
const id = String.raw`[A-Z]{1,4}-?\d+(?:[-–.][A-Z]{0,4}\d+)*[A-Z]?(?:\([a-z0-9]+\))*`;
const atom = `(?:${id}|pp?\\d+(?:[–-]\\d+)?|\\d+(?:\\.\\d+)*[A-Z]?(?:[–-]\\d+)?(?:\\([a-z0-9]+\\))*|C\\d?m?|H|O|AS|WE|Eg|Ex|KP|RP|OB|MP|Q\\d*|and|to|from|see|section|wording)`;
const references = new RegExp(`^\\s*${atom}(?:(?:\\s*[;,]\\s*|\\s+)${atom})*\\s*$`);
const hasSource = /[A-Z]-?\d|\bpp?\d|\b(?:O|H|WE|Eg|Ex|KP) \d/;
const bracket = /\s?\(((?:[^()]|\([^()]*\))*)\)/g;

export const isCitation = (body: string) => hasSource.test(body) && references.test(body);

type Node = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: Node[] };
const skip = new Set(["table", "code", "pre", "h1", "h2", "h3", "h4"]);

function split(text: string): Node[] {
  const parts: Node[] = [];
  let from = 0;
  for (const match of text.matchAll(bracket)) {
    if (!isCitation(match[1])) continue;
    parts.push({ type: "text", value: text.slice(from, match.index) }, {
      type: "element", tagName: "span", properties: { className: ["kb-cite"] },
      children: [{ type: "text", value: match[0] }],
    });
    from = match.index + match[0].length;
  }
  if (!parts.length) return [{ type: "text", value: text }];
  parts.push({ type: "text", value: text.slice(from) });
  return parts;
}

function walk(node: Node) {
  if (!node.children || skip.has(node.tagName ?? "") || String(node.properties?.className ?? "").includes("katex")) return;
  node.children = node.children.flatMap(child => {
    if (child.type === "text") return split(child.value ?? "");
    walk(child);
    return [child];
  });
}

// Everything above the first section heading is housekeeping (how to read the references, status,
// sources); the roadmap tucks it away with them.
function markFront(root: Node) {
  const first = root.children?.findIndex(child => child.tagName === "h2") ?? -1;
  for (const child of root.children?.slice(0, Math.max(first, 0)) ?? []) {
    if (child.type === "element") child.properties = { ...child.properties, dataFront: true };
  }
}

export const citations = () => (tree: unknown) => { walk(tree as Node); markFront(tree as Node); };
