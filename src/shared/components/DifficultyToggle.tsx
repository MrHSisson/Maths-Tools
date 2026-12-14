import { LV_LABELS } from "../colors";

export const DifficultyToggle = ({
  value,
  onChange,
  levels = ["level1", "level2", "level3"],
  fullWidth = false,
}: {
  value: string;
  onChange: (v: string) => void;
  /** The levels to show (a sub-tool's ToolEntry.levels); others are hidden. */
  levels?: string[];
  /** stretch to the container, each level an equal share (phone option sheets) */
  fullWidth?: boolean;
}) => (
  <div className={`flex rounded-full bg-slate-300/50 p-1 ring-1 ring-slate-300 ${fullWidth ? "w-full" : ""}`}>
    {levels.map((val) => {
      const label = LV_LABELS[val];
      return (
        <div key={val} className={fullWidth ? "flex-1" : ""}>
          <button
            onClick={() => onChange(val)}
            className={`${fullWidth ? "w-full" : ""} ${fullWidth ? "px-1 text-sm" : "px-5 text-base"} py-1.5 whitespace-nowrap rounded-full font-semibold transition-colors ${
              value === val ? "bg-indigo-600 text-white shadow-sm" : "text-slate-700 hover:text-slate-900"
            }`}
          >
            {label}
          </button>
        </div>
      );
    })}
  </div>
);
