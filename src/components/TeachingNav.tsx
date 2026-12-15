import { Calculator, FileText, Presentation, Shapes } from "lucide-react";
import { NavLink } from "react-router-dom";

const areas = [
  ["/", "Tools", Calculator],
  ["/deck-gallery", "Decks", Presentation],
  ["/worksheets", "Worksheets", FileText],
  ["/representations", "Representations", Shapes],
] as const;

export default function TeachingNav({ dark = false }: { dark?: boolean }) {
  return <nav aria-label="Teaching resources" className="flex w-full items-center justify-center gap-0.5 sm:gap-1">
    {areas.map(([to, name, Icon]) =>
      <NavLink key={to} to={to} end className={({ isActive }) =>
        "flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[11px] font-semibold sm:flex-row sm:gap-2 sm:px-3 sm:text-sm " +
        (isActive ? "bg-blue-100 text-blue-950" : dark ? "text-white hover:bg-blue-800" : "text-blue-900 hover:bg-blue-50")
      }>
        <Icon aria-hidden size={17} />{name}
      </NavLink>)}
  </nav>;
}
