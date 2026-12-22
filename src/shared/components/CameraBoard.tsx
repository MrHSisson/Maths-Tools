import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Camera, CameraOff, Check, Download, MoreHorizontal, Eraser, FlipHorizontal, FlipVertical, Hand, Image as Images, Maximize2, Minimize2, Pause, Pencil, Play, RotateCcw, RotateCw, Scan, SplitSquareHorizontal, Trash2, Undo2, Video, X, ZoomIn, ZoomOut, type LucideIcon } from "lucide-react";
import { eraseNear, PEN_COLORS, strokePath } from "./BoardTools";
import { frameLayout, initialView, type CameraShot, type VisualiserSession } from "../useVisualiser";
import "./cameraBoard.css";

function copy(source: HTMLVideoElement | HTMLCanvasElement, max = 3840) {
  const w = source instanceof HTMLVideoElement ? source.videoWidth : source.width;
  const h = source instanceof HTMLVideoElement ? source.videoHeight : source.height;
  if (!w || !h) return null;
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, max / Math.max(w, h));
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  canvas.getContext("2d")!.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function Thumbnail({ shot }: { shot: CameraShot }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    canvas.width = shot.image.width;
    canvas.height = shot.image.height;
    canvas.getContext("2d")!.drawImage(shot.image, 0, 0);
  }, [shot]);
  return <canvas ref={ref} aria-label={`Capture ${shot.id}`} className="h-full w-full object-contain" />;
}

export function CameraBoard({ camera: c, fullscreen, toggleFullscreen }: {
  camera: VisualiserSession; fullscreen?: boolean; toggleFullscreen?: () => void;
}) {
  const { view, setView, frozen, ink, stream, privacy, reference, shots } = c;
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [tool, setTool] = useState<"pan" | "pen" | "erase">("pan");
  const [colour, setColour] = useState(PEN_COLORS[1]);
  const [panel, setPanel] = useState<"camera" | "shots" | "more" | null>(null);
  const [message, notify] = useState("");
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const layout = useRef<ReturnType<typeof frameLayout>>();
  const matrix = useRef(new DOMMatrix());
  const patch = (update: Partial<typeof view>) => setView(v => ({ ...v, ...update }));
  const available = !!frozen || (ready && !!stream);

  useEffect(() => {
    const el = video.current!;
    setReady(false);
    el.srcObject = stream;
    if (stream) void el.play().catch(() => { if (el.srcObject === stream) setReady(false); });
    return () => { el.srcObject = null; };
  }, [stream]);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => notify(""), 2200);
    return () => clearTimeout(timer);
  }, [message]);

  // Render the photograph and its ink in one coordinate system. Only live video needs a frame loop.
  useEffect(() => {
    const surface = canvas.current!;
    const source = frozen ?? video.current!;
    const ctx = surface.getContext("2d")!;
    if (privacy || !available) {
      ctx.clearRect(0, 0, surface.width, surface.height);
      return;
    }
    let frame = 0;
    const paint = () => {
      const sw = frozen ? frozen.width : video.current?.videoWidth;
      const sh = frozen ? frozen.height : video.current?.videoHeight;
      if (!sw || !sh || !surface.clientWidth || !surface.clientHeight) return;
      const ratio = Math.min(2, Math.max(1, window.devicePixelRatio));
      const w = Math.round(surface.clientWidth * ratio), h = Math.round(surface.clientHeight * ratio);
      if (surface.width !== w) surface.width = w;
      if (surface.height !== h) surface.height = h;
      const box = frameLayout(w, h, sw, sh, view);
      layout.current = box;
      ctx.resetTransform();
      ctx.fillStyle = "#090f1c";
      ctx.fillRect(0, 0, w, h);
      ctx.translate(w/2 + box.dx, h/2 + box.dy);
      ctx.scale(view.flipX ? -1 : 1, view.flipY ? -1 : 1);
      ctx.rotate(view.angle * Math.PI / 180);
      ctx.scale(box.scale, box.scale);
      ctx.translate(-sw/2, -sh/2);
      matrix.current = ctx.getTransform();
      ctx.drawImage(source, 0, 0, sw, sh);
      ctx.lineCap = ctx.lineJoin = "round";
      for (const stroke of ink) {
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.width ?? 4;
        ctx.stroke(new Path2D(strokePath(stroke.points)));
      }
    };
    const loop = () => { paint(); frame = requestAnimationFrame(loop); };
    if (frozen) paint(); else loop();
    const observer = new ResizeObserver(paint);
    observer.observe(surface);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [available, frozen, ink, privacy, view, stream]);

  function pointer(e: PointerEvent<HTMLCanvasElement>, start: boolean) {
    const surface = e.currentTarget, box = layout.current;
    if (!available || !box || !e.isPrimary) return;
    const rect = surface.getBoundingClientRect();
    const x = (e.clientX - rect.left) * surface.width / rect.width;
    const y = (e.clientY - rect.top) * surface.height / rect.height;
    if (start) {
      surface.setPointerCapture(e.pointerId);
      drag.current = { id: e.pointerId, x, y };
    }
    const prev = drag.current;
    if (prev?.id !== e.pointerId) return;
    if (tool === "pan") {
      if (!start) patch({ x: (box.dx + x - prev.x) / box.w, y: (box.dy + y - prev.y) / box.h });
    } else if (frozen) {
      const point = matrix.current.inverse().transformPoint({ x, y });
      const unit = surface.width / rect.width / box.scale;
      if (tool === "erase") c.setInk(old => eraseNear(old, point.x, point.y, 14 * unit));
      else if (start) c.setInk(old => [...old, { color: colour, width: 3 * unit, points: [point, point] }]);
      else c.setInk(old => old.map((s,i) => i === old.length-1 ? { ...s, points: [...s.points, point] } : s));
    }
    drag.current = { id: e.pointerId, x, y };
  }

  function freeze() {
    if (frozen) return true;
    const image = copy(video.current!);
    if (image) c.setFrozen(image);
    return !!image;
  }
  function resume() {
    c.setFrozen(null);
    c.setInk([]);
    setTool("pan");
    setPanel(null);
  }
  function capture() {
    const image = copy(canvas.current!, 1920);
    if (!image) return;
    const id = (shots[0]?.id ?? 0) + 1;
    c.setShots([{ id, image }, ...shots]);
    notify(`Captured · ${id}`);
  }
  function compare() {
    if (reference) { c.setReference(null); return; }
    if (shots.length) c.setReference(shots[0]);
    else {
      const image = copy(canvas.current!, 1920);
      if (!image) return;
      const shot = { image, id: 1 };
      c.setShots([shot]);
      c.setReference(shot);
    }
    setPanel(null);
  }
  function load(shot: CameraShot) {
    c.setFrozen(shot.image);
    c.setInk([]);
    setView(initialView);
    setTool("pan");
    setPanel(null);
  }
  const control = (Icon: LucideIcon, name: string, action: () => void, selected = false, disabled = false) =>
    <button type="button" className="camera-control" title={name} aria-label={name} aria-pressed={selected} disabled={disabled}
      onClick={action}><Icon size={18}/><span>{name}</span></button>;

  return <div className="camera-board">
    <video style={{position:"absolute", width:1, height:1, opacity:0, pointerEvents:"none"}} ref={video} autoPlay muted playsInline onPlaying={() => setReady(true)} />
    <div className="camera-stage" style={{ visibility: privacy ? "hidden" : "visible" }}>
      {reference && <div className="camera-pane"><Thumbnail shot={reference}/><span className="camera-tag">Capture {reference.id}</span></div>}
      <div className="camera-pane">
        <canvas ref={canvas} className="h-full w-full touch-none" aria-label={frozen ? "Frozen document" : "Live document camera"}
          style={{ cursor: tool === "pan" ? "grab" : "crosshair" }}
          onPointerDown={e=>pointer(e,true)} onPointerMove={e=>pointer(e,false)}
          onLostPointerCapture={()=>{drag.current=null;}} />
        {available && <span className="camera-tag">{frozen ? "Frozen" : "Live"}{view.zoom !== 1 && ` · ${view.zoom}×`}</span>}
        {!available && <div className="camera-message" role="status">
          {c.error || "Connecting camera…"}
          {c.error && <button onClick={()=>c.requestCamera({id:""})}>Retry camera</button>}
        </div>}
      </div>
      {message && <div role="status" className="absolute bottom-3 left-3 rounded-lg bg-teal-800 px-3 py-2 text-sm">{message}</div>}
    </div>
    {privacy && <div className="camera-message"><CameraOff size={32}/>Privacy screen · camera off
      <button onClick={()=>c.setPrivacy(false)}>Resume visualiser</button>
    </div>}
    {!privacy && <>
      {panel === "camera" && <div className="camera-panel">
        <label>Camera <select className="max-w-full rounded-lg bg-slate-700 p-2" value={stream?.getVideoTracks()[0]?.getSettings().deviceId ?? ""}
          onChange={e=>{resume();setView(initialView);c.requestCamera({id:e.target.value});}}>
          {!stream && <option value="">Select camera</option>}
          {c.devices.map((d,i)=><option key={d.deviceId || i} value={d.deviceId}>{d.label || `Camera ${i+1}`}</option>)}
        </select></label>
        {control(Scan,view.fill?"Fit":"Fill",()=>patch({fill:!view.fill,x:0,y:0}))}
        {control(FlipHorizontal,"Flip horizontally",()=>patch({flipX:!view.flipX}),view.flipX)}
        {control(FlipVertical,"Flip vertically",()=>patch({flipY:!view.flipY}),view.flipY)}
        <button className="camera-control" onClick={()=>setView(initialView)}>Reset view</button>
        {control(X,"Close settings",()=>setPanel(null))}
      </div>}
      {panel === "shots" && <div className="camera-panel">
        <div className="flex w-full items-center justify-between gap-2"><span>Session only · {shots.length}/6 · {shots.length===6 ? "Delete a capture to make room" : "Download to keep a copy"}</span>{control(X,"Close captures",()=>setPanel(null))}</div>
        {shots.map(shot=><div key={shot.id} className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-800 p-2">
          <button className="h-14 w-20" title={`Open capture ${shot.id}`} onClick={()=>load(shot)}><Thumbnail shot={shot}/></button>
          {control(SplitSquareHorizontal,`Compare ${shot.id}`,()=>{c.setReference(shot);setPanel(null);},reference===shot)}
          {control(Download,`Download ${shot.id}`,()=>{
            const a=document.createElement("a");a.download=`visualiser-${shot.id}.png`;a.href=shot.image.toDataURL();a.click();
          })}
          {control(Trash2,`Delete ${shot.id}`,()=>{if(reference===shot)c.setReference(null);c.setShots(shots.filter(s=>s!==shot));})}
        </div>)}
      </div>}
      {tool !== "pan" && <div className="camera-tools">
        {PEN_COLORS.map((value,i)=><button className="camera-control" key={value} title={["Navy","Red","Green","Purple","Orange"][i]} onClick={()=>{setColour(value);setTool("pen");}}>
          <span className="grid h-6 w-6 place-items-center rounded-full border border-white" style={{background:value}}>{colour===value && tool==="pen" && <Check size={15}/>}</span>
        </button>)}
        {control(Eraser,"Erase",()=>setTool("erase"),tool==="erase")}
        {control(Undo2,"Undo stroke",()=>c.setInk(ink.slice(0,-1)),false,!ink.length)}
        {control(Trash2,"Clear ink",()=>c.setInk([]),false,!ink.length)}
        {control(Hand,"Pan",()=>setTool("pan"))}
      </div>}
      {panel === "more" && <div className="camera-panel camera-more" aria-label="More visualiser controls">
        {control(RotateCw,"Rotate",()=>patch({angle:(view.angle+90)%360,x:0,y:0}))}
        {control(Scan,view.fill?"Fit":"Fill",()=>patch({fill:!view.fill,x:0,y:0}))}
        {control(FlipHorizontal,"Flip horizontally",()=>patch({flipX:!view.flipX}),view.flipX)}
        {control(FlipVertical,"Flip vertically",()=>patch({flipY:!view.flipY}),view.flipY)}
        {control(RotateCcw,"Reset view",()=>setView(initialView))}
        {control(Images,`Captures (${shots.length})`,()=>setPanel("shots"))}
        {control(SplitSquareHorizontal,reference?"End split":"Compare",()=>{setPanel(null);compare();},!!reference,!available&&!reference&&!shots.length)}
        {control(CameraOff,"Privacy",()=>{setPanel(null);c.setPrivacy(true);})}
      </div>}
      <div className="camera-tools camera-bar" aria-label="Visualiser controls">
        {control(Video,"Camera",()=>setPanel(panel==="camera"?null:"camera"),panel==="camera")}
        {frozen ? control(Play,"Live",resume,true) : control(Pause,"Freeze",freeze,false,!available)}
        {control(ZoomOut,"Zoom out",()=>patch({zoom:view.zoom-0.5,x:view.zoom===1.5?0:view.x,y:view.zoom===1.5?0:view.y}),false,view.zoom<=1)}
        <span className="camera-zoom" aria-live="polite">{view.zoom}×</span>
        {control(ZoomIn,"Zoom in",()=>patch({zoom:view.zoom+0.5}),false,view.zoom>=5)}
        {control(Pencil,"Annotate",()=>{if(freeze()){setPanel(null);setTool(tool==="pan"?"pen":"pan");}},tool!=="pan",!available)}
        {control(Camera,"Capture",()=>shots.length>=6 ? setPanel("shots") : capture(),false,!available)}
        {toggleFullscreen && control(fullscreen?Minimize2:Maximize2,fullscreen?"Exit fullscreen":"Fullscreen",toggleFullscreen)}
        {control(MoreHorizontal,"More",()=>setPanel(panel==="more"?null:"more"),panel==="more")}
      </div>
    </>}
  </div>;
}
