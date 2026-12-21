import { ALL_TOOLS } from "../../registry";
import { SpecLanding, type SpecChapter } from "../../shared/components/SpecLanding";
import { chaptersFor, generators, practice, type Chapter, type Strand } from "./course";

const skills: Record<string, { label: string; as: boolean }> = {
  "factor-theorem": { label: "Find factors and solve polynomials", as: true },
  "partial-fractions": { label: "Decompose rational expressions", as: false },
  "binomial-expansion": { label: "Expand negative and fractional powers", as: false },
  "solving-trig-equations": { label: "Solve equations in a given interval", as: true },
};

function buildChapter(chapter: Chapter): SpecChapter {
  const tools = generators(chapter).flatMap(id => {
    const tool = ALL_TOOLS.find(t => t.id === id);
    return tool ? [{ id, name: tool.name, path: tool.path, live: tool.enabled !== false }] : [];
  });
  return {
    id: chapter.id, name: chapter.name, resources: [], tools,
    statements: chapter.statements.map(s => ({
      ...s, as: !!s.asPage, legacy: [], status: "unverified",
      links: tools.filter(t => practice[s.ref]?.includes(t.id)).map(t => ({
        ...skills[t.id], href: t.path, live: t.live,
      })),
    })),
  };
}

export default function Hub({ strand }: { strand: Strand }) {
  return <SpecLanding public title={strand.name} subtitle="AQA A-level Mathematics"
    about={`AQA 7357. ${strand.assessment} Each chapter lists the available generators and summarises the specification. A2 marks content beyond AS.`}
    chapters={chaptersFor(strand).map(buildChapter)} />;
}
