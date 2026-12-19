import { LV_SELECTOR, LV_LABELS } from "../colors";
import { useRestyle } from "../useRestyle";

export const DifficultyToggle = ({
  value,
  onChange,
  levels = ["level1", "level2", "level3"],
  fullWidth = false,
  compact = false,
}: {
  value: string;
  onChange: (v: string) => void;
  /** The levels to show (a sub-tool's ToolEntry.levels); others are hidden. */
  levels?: string[];
  /** stretch to the container, each level an equal share (phone option sheets) */
  fullWidth?: boolean;
  /** the restyled laptop header: the same height as the other ovals beside it */
  compact?: boolean;
}) => {
  const restyle = useRestyle();
  if (restyle) return (
    <div className={`flex rounded-full bg-slate-300/50 ring-1 ring-slate-300 ${compact ? "h-9 p-0.5" : "p-1"} ${fullWidth ? "w-full" : ""}`}>
      {levels.map((val) => (
        <div key={val} className={fullWidth ? "flex-1" : ""}>
          <button onClick={() => onChange(val)}
            className={`${fullWidth ? "w-full px-1 text-sm" : compact ? "h-full px-4 text-sm" : "px-5 text-base"} ${compact ? "" : "py-1.5"} whitespace-nowrap rounded-full font-semibold transition-colors ${value === val ? "bg-indigo-600 text-white shadow-sm" : "text-slate-700 hover:text-slate-900"}`}>
            {LV_LABELS[val]}
          </button>
        </div>
      ))}
    </div>
  );
  return (
  <div className={`flex rounded-xl border border-slate-200 bg-white ${fullWidth ? "w-full" : ""}`}>
    {levels.map((val, idx, arr) => {
      const label = LV_LABELS[val];
      const col = LV_SELECTOR[val as keyof typeof LV_SELECTOR];
      // Recreate the look of overflow-hidden by rounding the outer buttons individually
      const roundClass = idx === 0 ? "rounded-l-[10px]" : idx === arr.length - 1 ? "rounded-r-[10px]" : "";
      const borderClass = idx > 0 ? "border-l border-slate-200" : "";

      return (
        <div key={val} className={fullWidth ? "flex-1" : ""}>
          <button
            onClick={() => onChange(val)}
            className={`${fullWidth ? "w-full" : ""} px-5 py-2 whitespace-nowrap font-bold text-base transition-colors ${roundClass} ${borderClass} ${
              value === val ? `${col.bg} ${col.text}` : "bg-white text-gray-500 hover:bg-gray-50"
            }`}
          >
            {label}
          </button>
        </div>
      );
    })}
  </div>  );
};
