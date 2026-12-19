import { CameraBoard } from "../shared/components/CameraBoard";
import { useEffect, useRef } from "react";
import { MoreHorizontal, Video, VideoOff } from "lucide-react";
import { useVisualiser } from "../shared/useVisualiser";

/** Camera controls are a single quiet menu; previews never request camera access. */
export function WhiteboardWorkspace({ live, visualiser, autoStart = false }: { live: boolean; visualiser: boolean; autoStart?: boolean }) {
  const camera = useVisualiser(live && visualiser);
  const menu = useRef<HTMLDetailsElement>(null);
  const { setPresenterMode } = camera;
  useEffect(() => { if (!live || !visualiser) setPresenterMode(false); }, [live, visualiser, setPresenterMode]);
  useEffect(() => { if (live && visualiser && autoStart) setPresenterMode(true); }, [live, visualiser, autoStart, setPresenterMode]);
  const active = live && camera.presenterMode;
  return <section className="whiteboard-workspace" aria-label="Writing space" data-camera-active={active}>
    <div className="whiteboard-workspace-body">
      {active && <CameraBoard camera={camera}/>}
    </div>
    {live && visualiser && <details ref={menu} className="workspace-options" onKeyDown={(e) => { if (e.key === "Escape") { e.currentTarget.open = false; e.currentTarget.querySelector("summary")?.focus(); e.stopPropagation(); } }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) e.currentTarget.open = false; }}>
      <summary role="button" aria-label="Workspace options" title="Workspace options"><MoreHorizontal size={26} /></summary>
      <div className="workspace-options-panel"><button onClick={() => { setPresenterMode((v) => !v); if (menu.current) menu.current.open = false; }}>{active ? <VideoOff size={22} /> : <Video size={22} />}{active ? "Stop visualiser" : "Start visualiser"}</button>
      </div>
    </details>}
  </section>;
}
