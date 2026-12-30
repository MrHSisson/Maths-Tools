import { ALL_TOOLS } from "../../registry";
import { SpecLanding, type SpecChapter } from "./SpecLanding";
import { chaptersFor, generators, practice, type Chapter, type Strand } from "../../tools/ALevel/course";

const skills: Record<string, { label: string; as: boolean }> = {
  "factor-theorem": { label: "Find factors and solve polynomials", as: true },
  "partial-fractions": { label: "Decompose rational expressions", as: false },
  "binomial-expansion": { label: "Expand negative and fractional powers", as: false },
  "solving-trig-equations": { label: "Solve equations in a given interval", as: true },
};

/** one line for each chapter's card */
const summaries: Record<string, string> = {
  A: "Building a watertight argument, and knocking down a false one.",
  B: "The toolkit: indices, surds, polynomials, graphs and functions.",
  C: "Lines, circles and curves described by equations.",
  D: "Binomial expansions, sequences and the sums of series.",
  E: "Angles, trigonometric graphs, identities and equations.",
  F: "Growth, decay and the logarithms that undo them.",
  G: "Rates of change: gradients, turning points and curve shape.",
  H: "Reversing differentiation to find areas and totals.",
  I: "Getting accurate answers when algebra will not.",
  J: "Quantities with both size and direction.",
  K: "Choosing a sample that tells you about a population.",
  L: "Picturing and summarising data, and judging what it shows.",
  M: "Measuring chance, including when one event affects another.",
  N: "Modelling random outcomes with the binomial and Normal.",
  O: "Deciding whether evidence is strong enough to reject a claim.",
  P: "The units that mechanics is measured in.",
  Q: "Describing motion: position, velocity and acceleration.",
  R: "What forces do, and how objects respond to them.",
  S: "The turning effect of a force.",
};

function buildChapter(chapter: Chapter): SpecChapter {
  const tools = generators(chapter).flatMap(id => {
    const tool = ALL_TOOLS.find(t => t.id === id);
    return tool ? [{ id, name: tool.name, path: tool.path, live: tool.enabled !== false }] : [];
  });
  return {
    id: chapter.id, name: chapter.name, summary: summaries[chapter.id], resources: [], tools,
    statements: chapter.statements.map(s => ({
      ...s, as: !!s.asPage, legacy: [], status: "unverified",
      links: tools.filter(t => practice[s.ref]?.includes(t.id)).map(t => ({
        ...skills[t.id], href: t.path, live: t.live,
      })),
    })),
  };
}

export default function Hub({ strand }: { strand: Strand }) {
  return <SpecLanding title={strand.name} subtitle="AQA A-level Mathematics"
    chapters={chaptersFor(strand).map(buildChapter)} />;
}
