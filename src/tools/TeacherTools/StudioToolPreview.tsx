import { Suspense, lazy, useMemo } from "react";
import { StudioLook } from "../../shared/studio/studioLook";
import { ALL_TOOLS } from "../../registry";

// Studio Tool Preview — any ToolShell tool shown in the Studio look, through the tool's own page and nothing else changed.
// /studio-tool?tool=/ratio-sharing  (default: Ratio Sharing). Developing-tools mode only; live tools are untouched.
export default function StudioToolPreview() {
  const path = new URLSearchParams(window.location.search).get("tool") ?? "/ratio-sharing";
  const Tool = useMemo(() => {
    const t = ALL_TOOLS.find((x) => x.path === path);
    return t ? lazy(t.load as () => Promise<{ default: React.ComponentType }>) : null;
  }, [path]);
  if (!Tool) return <div className="p-8 text-slate-600">No tool at {path}.</div>;
  return <StudioLook value={true}><Suspense fallback={null}><Tool /></Suspense></StudioLook>;
}
