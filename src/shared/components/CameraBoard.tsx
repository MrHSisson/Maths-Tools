import { useEffect, useRef, useState, type PointerEvent } from "react";
import { CameraOff, MoreHorizontal, FlipHorizontal, FlipVertical, Maximize2, Minimize2, Pause, Play, RotateCcw, RotateCw, Scan, SplitSquareHorizontal, Video, X, ZoomIn, ZoomOut, type LucideIcon } from "lucide-react";
import { frameLayout, initialView, type VisualiserSession } from "../useVisualiser";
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

/** The picture kept on the left while comparing. */
function Still({ image }: { image: HTMLCanvasElement }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext("2d")!.drawImage(image, 0, 0);
  }, [image]);
  return <canvas ref={ref} aria-label="Picture being compared" className="h-full w-full object-contain" />;
}

export function CameraBoard({ camera: c, fullscreen, toggleFullscreen }: {
  camera: VisualiserSession;
  /** pass both when the page around the camera has its own full screen; otherwise the camera fills the screen itself */
  fullscreen?: boolean; toggleFullscreen?: () => void;
}) {
  const { view, setView, frozen, stream, privacy, reference } = c;
  const [own, setOwn] = useState(false);
  const full = toggleFullscreen ? !!fullscreen : own;
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<"camera" | "more" | null>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const layout = useRef<ReturnType<typeof frameLayout>>();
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
    if (!own) return;
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); setOwn(false); } };
    window.addEventListener("keydown", escape, true);
    return () => window.removeEventListener("keydown", escape, true);
  }, [own]);

  // Only live video needs a frame loop.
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
      ctx.drawImage(source, 0, 0, sw, sh);
    };
    const loop = () => { paint(); frame = requestAnimationFrame(loop); };
    if (frozen) paint(); else loop();
    const observer = new ResizeObserver(paint);
    observer.observe(surface);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [available, frozen, privacy, view, stream]);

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
    if (!start) patch({ x: (box.dx + x - prev.x) / box.w, y: (box.dy + y - prev.y) / box.h });
    drag.current = { id: e.pointerId, x, y };
  }

  function freeze() {
    const image = copy(video.current!);
    if (image) c.setFrozen(image);
  }
  const resume = () => c.setFrozen(null);
  /** The picture on screen moves to the left, and the camera goes live beside it for the next piece of work. */
  function compare() {
    if (reference) { c.setReference(null); return; }
    const surface = canvas.current!, box = layout.current;
    if (!box) return;
    // just the picture, without the dark borders, so it fills its half
    const w = Math.round(Math.min(box.w, surface.width)), h = Math.round(Math.min(box.h, surface.height));
    const image = document.createElement("canvas");
    image.width = w;
    image.height = h;
    image.getContext("2d")!.drawImage(surface, (surface.width - w) / 2, (surface.height - h) / 2, w, h, 0, 0, w, h);
    c.setReference(image);
    resume();
  }
  const control = (Icon: LucideIcon, name: string, action: () => void, selected = false, disabled = false) =>
    <button type="button" className="camera-control" title={name} aria-label={name} aria-pressed={selected} disabled={disabled}
      onClick={action}><Icon size={18}/><span>{name}</span></button>;

  return <div className={`camera-board${own ? " camera-full" : ""}`}>
    <video style={{position:"absolute", width:1, height:1, opacity:0, pointerEvents:"none"}} ref={video} autoPlay muted playsInline onPlaying={() => setReady(true)} />
    <div className="camera-stage" style={{ visibility: privacy ? "hidden" : "visible" }}>
      {reference && <div className="camera-pane"><Still image={reference}/></div>}
      <div className="camera-pane">
        <canvas ref={canvas} className="h-full w-full touch-none" aria-label={frozen ? "Frozen document" : "Live document camera"}
          style={{ cursor: "grab" }}
          onPointerDown={e=>pointer(e,true)} onPointerMove={e=>pointer(e,false)}
          onLostPointerCapture={()=>{drag.current=null;}} />
        {available && <span className="camera-tag">{frozen ? "Frozen" : "Live"}{view.zoom !== 1 && ` · ${view.zoom}×`}</span>}
        {!available && <div className="camera-message" role="status">
          {c.error || "Connecting camera…"}
          {c.error && <button onClick={()=>c.requestCamera({id:""})}>Retry camera</button>}
        </div>}
      </div>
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
      {panel === "more" && <div className="camera-panel camera-more" aria-label="More visualiser controls">
        {control(RotateCw,"Rotate",()=>patch({angle:(view.angle+90)%360,x:0,y:0}))}
        {control(FlipHorizontal,"Flip horizontally",()=>patch({flipX:!view.flipX}),view.flipX)}
        {control(FlipVertical,"Flip vertically",()=>patch({flipY:!view.flipY}),view.flipY)}
        {control(RotateCcw,"Reset view",()=>setView(initialView))}
        {control(CameraOff,"Privacy",()=>{setPanel(null);c.setPrivacy(true);})}
      </div>}
      <div className="camera-tools camera-bar" aria-label="Visualiser controls">
        {control(Video,"Camera",()=>setPanel(panel==="camera"?null:"camera"),panel==="camera")}
        {frozen ? control(Play,"Live",resume,true) : control(Pause,"Freeze",freeze,false,!available)}
        {control(ZoomOut,"Zoom out",()=>patch({zoom:view.zoom-0.5,x:view.zoom===1.5?0:view.x,y:view.zoom===1.5?0:view.y}),false,view.zoom<=1)}
        <span className="camera-zoom" aria-live="polite">{view.zoom}×</span>
        {control(ZoomIn,"Zoom in",()=>patch({zoom:view.zoom+0.5}),false,view.zoom>=5)}
        {control(Scan,view.fill?"Fit":"Fill",()=>patch({fill:!view.fill,x:0,y:0}),view.fill)}
        {control(SplitSquareHorizontal,reference?"End compare":"Compare",compare,!!reference,!available&&!reference)}
        {control(full?Minimize2:Maximize2,full?"Exit fullscreen":"Fullscreen",toggleFullscreen??(()=>setOwn(!own)))}
        {control(MoreHorizontal,"More",()=>setPanel(panel==="more"?null:"more"),panel==="more")}
      </div>
    </>}
  </div>;
}
