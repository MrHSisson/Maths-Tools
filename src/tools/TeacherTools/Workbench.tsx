import { CATEGORIES } from "../../registry";

// Workbench — the one place the design spaces live: the labs where a layout is judged on real content, and the Studio pages (one per skill). Developing-tools mode only.

interface Lab { href: string; name: string; about: string }
const LABS: Lab[] = [
  { href: "/toolshell-lab", name: "ToolShell Lab", about: "Any tool's Whiteboard, Worked Example and Worksheet at the phone's size and the laptop's, side by side." },
  { href: "/studio-lab", name: "Studio Lab", about: "The exam question template on real Linear Programming exam questions." },
  { href: "/print-elements", name: "Print Elements", about: "Every kind of element a printed question holds, on every question type that sends it, with left or centre for each." },
  { href: "/grapher", name: "Grapher Lab", about: "Test bench for the embeddable SmartGrapher." },
];

export default function Workbench() {
  const studio = CATEGORIES.flatMap((c) => c.tools).filter((t) => t.id.startsWith("studio-") && t.id !== "studio-lab");
  return (
    <div className="min-h-screen px-4 py-8" style={{ background: "#f8f9fb" }}>
      <div className="max-w-5xl mx-auto">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-700">← Home</a>
        <h1 className="text-3xl font-semibold text-slate-900 mt-2">Workbench</h1>
        <p className="text-slate-600 mt-2 max-w-3xl">The design spaces in one place: open a lab to work on how something looks, or a Studio page to see a skill as a student gets it.</p>

        <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-3">Labs</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {LABS.map((l) => (
            <a key={l.href} href={l.href} className="block rounded-2xl border border-slate-300 bg-white shadow-card hover:shadow-lift p-5 no-underline">
              <div className="text-lg font-semibold text-slate-900">{l.name}</div>
              <div className="text-sm text-slate-600 mt-1">{l.about}</div>
            </a>
          ))}
        </div>

        <h2 className="text-xl font-semibold text-slate-900 mt-10 mb-3">Studio pages <span className="text-sm font-normal text-slate-500">· {studio.length}</span></h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {studio.map((t) => (
            <a key={t.id} href={t.path} className="block rounded-xl border border-slate-300 bg-white p-3 no-underline">
              <div className="text-sm font-semibold text-slate-900">{t.name.replace(/^Studio /, "")}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
