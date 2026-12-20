import { useEffect, useState } from "react";
import { Home, Info, X } from "lucide-react";
import { Link } from "react-router-dom";
import { CameraBoard } from "../../shared/components/CameraBoard";
import { useVisualiser } from "../../shared/useVisualiser";

export default function Visualiser() {
  const camera = useVisualiser(true, true);
  const [fullscreen, setFullscreen] = useState(false);
  const [help, showHelp] = useState(false);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setFullscreen(false); showHelp(false); }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  return <main className="flex h-[100dvh] flex-col bg-slate-950 text-white">
    {!fullscreen && <header className="flex items-center justify-between bg-blue-900 px-3 py-1">
      <Link to="/" className="grid h-11 w-11 place-items-center" aria-label="Home"><Home size={20}/></Link>
      <h1 className="font-semibold">Visualiser</h1>
      <button className="grid h-11 w-11 place-items-center" aria-label="About this tool" aria-expanded={help} onClick={()=>showHelp(!help)}>
        {help ? <X size={20}/> : <Info size={20}/>}
      </button>
    </header>}
    {help && !fullscreen && <div className="max-h-[30vh] overflow-auto bg-slate-800 px-6 py-4 text-sm leading-relaxed">
      <div className="mx-auto max-w-3xl space-y-2">
        <p><b>Camera</b> remembers your choice on this device. Choose Fit or Fill, or flip the image. Zoom in and drag to move the page.</p>
        <p><b>Freeze</b> holds the page. Annotate freezes automatically. Capture before returning to Live to keep your marks.</p>
        <p><b>Compare</b> pins your latest capture beside the current view. Open another thumbnail in Captures to compare two stills.</p>
        <p><b>Privacy</b> stops the camera and hides both views. Frames stay in this session only. Download individual captures to keep them.</p>
      </div>
    </div>}
    <div className="relative min-h-0 flex-1">
      <CameraBoard camera={camera} fullscreen={fullscreen} toggleFullscreen={()=>setFullscreen(!fullscreen)}/>
    </div>
  </main>;
}
