import { CATEGORIES } from "../../registry";
import { PAGE_BG } from "../../shared/colors";

// Workbench — the one place the internal pages live: labs where a layout is judged on real content, libraries to browse, and the guides. Developing-tools mode only.
// Every page of the Workshop strand appears here as a card (so a new one shows up with no edit), grouped by what it is for. One column on a phone, two on a laptop.

const GROUPS: { title: string; blurb: string; ids: string[] }[] = [
  { title: "Labs", blurb: "Judge a layout on real content, at the phone and laptop sizes.", ids: ["toolshell-lab", "studio-lab", "print-elements", "grapher-lab"] },
  { title: "Libraries", blurb: "Browse the building blocks.", ids: ["skills", "techniques"] },
  { title: "Guides", blurb: "How a page is meant to be laid out.", ids: ["studio-layouts", "tool-shell"] },
];

/** The groups of cards on their own, so the Project dashboard can show them in its Workbench view as well as the /workbench page. */
export function WorkbenchBody() {
  const all = CATEGORIES.find((c) => c.name === "Workshop")?.tools.filter((t) => t.id !== "workbench") ?? [];
  const used = new Set(GROUPS.flatMap((g) => g.ids));
  const groups = [...GROUPS.map((g) => ({ ...g, tools: g.ids.map((id) => all.find((t) => t.id === id)).filter(Boolean) as typeof all })), { title: "Other", blurb: "", ids: [], tools: all.filter((t) => !used.has(t.id)) }].filter((g) => g.tools.length);
  const extra = { href: "/grapher", name: "Grapher Lab", description: "Test bench for the embeddable SmartGrapher." };
  return (
    <>
        {groups.map((g) => (
          <section key={g.title} className="mt-8">
            <h2 className="text-lg font-semibold text-slate-900">{g.title}</h2>
            {g.blurb && <p className="mb-3 text-sm text-slate-500">{g.blurb}</p>}
            <div className="grid gap-3 sm:grid-cols-2">
              {g.tools.map((t) => <Card key={t.id} href={t.path} name={t.name} about={t.description} />)}
              {g.title === "Labs" && <Card href={extra.href} name={extra.name} about={extra.description} />}
            </div>
          </section>
        ))}
    </>
  );
}

export default function Workbench() {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-8 sm:py-8" style={{ background: PAGE_BG }}>
      <div className="mx-auto max-w-4xl">
        <a href="/" className="inline-flex h-10 items-center text-sm font-medium text-slate-500 hover:text-slate-800">‹ Home</a>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Workbench</h1>
        <p className="mt-2 text-sm text-slate-500">Internal pages for building the site. Not shown to teachers.</p>
        <WorkbenchBody />
      </div>
    </div>
  );
}

function Card({ href, name, about }: { href: string; name: string; about: string }) {
  return (
    <a href={href} className="block min-h-[64px] rounded-2xl border border-slate-300 bg-white p-4 no-underline shadow-card transition hover:shadow-lift active:bg-slate-50">
      <div className="text-base font-semibold text-slate-900">{name}</div>
      <div className="mt-1 text-sm leading-snug text-slate-500">{about}</div>
    </a>
  );
}
