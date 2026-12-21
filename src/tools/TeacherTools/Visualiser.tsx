import { useEffect, useState } from "react";
import { Home, Info, X } from "lucide-react";
import { Link } from "react-router-dom";
import { CameraBoard } from "../../shared/components/CameraBoard";
import { useVisualiser } from "../../shared/useVisualiser";
import { PAGE_BG } from "../../shared/colors";
import { useDesign } from "../../shared/designMode";
import { DesignSwitch } from "../../shared/components/DesignSwitch";

const round = "grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900";

export default function Visualiser() {
  const camera = useVisualiser(true, true);
  const [fullscreen, setFullscreen] = useState(false);
  const [help, showHelp] = useState(false);
  const classic = useDesign() === "classic";
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setFullscreen(false); showHelp(false); }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  return <main className="flex h-[100dvh] flex-col bg-slate-950 text-white">
    {!fullscreen && (classic
      ? <header className="flex items-center justify-between bg-blue-900 px-3 py-1">
          <Link to="/" className="grid h-11 w-11 place-items-center" aria-label="Home"><Home size={20}/></Link>
          <h1 className="font-semibold">Visualiser</h1>
          <button className="grid h-11 w-11 place-items-center" aria-label="About this tool" aria-expanded={help} onClick={()=>showHelp(!help)}>
            {help ? <X size={20}/> : <Info size={20}/>}
          </button>
        </header>
      : <header className="flex items-center gap-3 border-b border-slate-200 px-6 py-3" style={{ backgroundColor: PAGE_BG }}>
          <Link to="/" className={round} aria-label="Home" title="Home"><Home size={18}/></Link>
          <h1 className="min-w-0 flex-1 text-xl font-semibold tracking-tight text-slate-900">Visualiser</h1>
          <button className={round} aria-label="About this tool" aria-expanded={help} onClick={()=>showHelp(!help)}>
            {help ? <X size={18}/> : <Info size={18}/>}
          </button>
        </header>)}
    {help && !fullscreen && <div className={classic ? "max-h-[30vh] overflow-auto bg-slate-800 px-6 py-4 text-sm leading-relaxed" : "max-h-[30vh] overflow-auto border-b border-slate-200 bg-white px-6 py-4 text-sm leading-relaxed text-slate-700"}>
      <div className="mx-auto max-w-3xl space-y-2">
        <p><b className={classic ? "" : "font-semibold text-slate-900"}>Camera</b> remembers your choice on this device. Choose Fit or Fill, or flip the image. Zoom in and drag to move the page.</p>
        <p><b className={classic ? "" : "font-semibold text-slate-900"}>Freeze</b> holds the page. Annotate freezes automatically. Capture before returning to Live to keep your marks.</p>
        <p><b className={classic ? "" : "font-semibold text-slate-900"}>Compare</b> pins your latest capture beside the current view. Open another thumbnail in Captures to compare two stills.</p>
        <p><b className={classic ? "" : "font-semibold text-slate-900"}>Privacy</b> stops the camera and hides both views. Frames stay in this session only. Download individual captures to keep them.</p>
        <div className={classic ? "max-w-[12rem] rounded-xl bg-white p-3" : "max-w-[12rem] pt-2"}><DesignSwitch compact /></div>
      </div>
    </div>}
    <div className="relative min-h-0 flex-1">
      <CameraBoard camera={camera} fullscreen={fullscreen} toggleFullscreen={()=>setFullscreen(!fullscreen)}/>
    </div>
  </main>;
}
