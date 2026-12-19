import { useEffect, useState } from "react";
import type { Stroke } from "./components/BoardTools";

const preference = "mt-visualiser-camera";
export function chooseCamera(devices: Pick<MediaDeviceInfo, "deviceId" | "label">[], preferred: string) {
  return devices.find(d => d.deviceId === preferred)
    ?? devices.find(d => d.label && !/facetime|built.?in|integrated|internal|front|rear/i.test(d.label));
}

export const initialView = { zoom: 1, x: 0, y: 0, angle: 0, flipX: false, flipY: false, fill: false };
export type CameraView = typeof initialView;

// x and y are offsets as fractions of the displayed frame, independent of screen size.
export function frameLayout(width: number, height: number, sw: number, sh: number, view: CameraView) {
  const rotated = view.angle % 180 !== 0;
  const w = rotated ? sh : sw;
  const h = rotated ? sw : sh;
  const scale = (view.fill ? Math.max : Math.min)(width / w, height / h) * view.zoom;
  const limit = (offset: number, size: number, viewport: number) => {
    const range = Math.max(0, (size - viewport) / 2);
    return Math.min(range, Math.max(-range, offset * size));
  };
  return { scale, w: w * scale, h: h * scale, dx: limit(view.x, w * scale, width), dy: limit(view.y, h * scale, height) };
}

export interface CameraShot { image: HTMLCanvasElement; id: number }
export function useVisualiser(visible: boolean, initial = false) {
  const [presenterMode, setPresenterMode] = useState(initial);
  const [privacy, setPrivacy] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [request, requestCamera] = useState({ id: "" });
  const [error, setError] = useState("");
  const [view, setView] = useState(initialView);
  const [frozen, setFrozen] = useState<HTMLCanvasElement | null>(null);
  const [ink, setInk] = useState<Stroke[]>([]);
  const [shots, setShots] = useState<CameraShot[]>([]);
  const [reference, setReference] = useState<CameraShot | null>(null);
  const active = visible && presenterMode && !privacy;

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    let current: MediaStream | undefined;
    const stop = () => current?.getTracks().forEach(track => track.stop());
    const media = navigator.mediaDevices;
    const cameras = async () => (await media.enumerateDevices()).filter(d => d.kind === "videoinput");
    const refresh = async () => {
      const list = await cameras().catch(() => []);
      if (!cancelled) setDevices(list);
    };
    async function connect() {
      setError("");
      try {
        if (!media?.getUserMedia) throw new Error("Camera access requires a secure connection and a supported browser.");
        let preferred = request.id;
        if (!preferred) {
          try { preferred = localStorage.getItem(preference) ?? ""; } catch { /* private browsing */ }
        }
        const open = (id?: string) => media.getUserMedia({ audio: false, video: {
          ...(id ? { deviceId: { exact: id } } : {}),
          width: { ideal: 3840 }, height: { ideal: 2160 }, frameRate: { ideal: 60 },
        } });
        const available = await cameras().catch(() => []);
        if (cancelled) return;
        const target = chooseCamera(available, preferred);
        current = await open(target?.deviceId);
        if (cancelled) return stop();
        // Labels are often only available once permission has been granted.
        if (!target?.deviceId) {
          const selected = chooseCamera(await cameras().catch(() => []), preferred);
          if (cancelled) return stop();
          if (selected?.deviceId && selected.deviceId !== current.getVideoTracks()[0]?.getSettings().deviceId) {
            stop();
            current = await open(selected.deviceId);
            if (cancelled) return stop();
          }
        }
        const track = current.getVideoTracks()[0];
        track.onended = () => {
          if (!cancelled) { setStream(null); setError("Camera disconnected. Reconnect it or choose another camera."); }
        };
        if (request.id && track.getSettings().deviceId === request.id) {
          try { localStorage.setItem(preference, request.id); } catch { /* optional preference */ }
        }
        setStream(current);
        await refresh();
      } catch (e) {
        stop();
        if (cancelled) return;
        const name = e instanceof Error ? e.name : "";
        setError(name === "NotAllowedError" ? "Allow camera access in your browser, then retry."
          : name === "NotFoundError" ? "Connect a document camera or webcam, then retry."
          : name === "NotReadableError" ? "Close other apps using this camera, then retry."
          : e instanceof Error ? e.message : "Camera unavailable");
        if (media) void refresh();
      }
    }
    void connect();
    media?.addEventListener?.("devicechange", refresh);
    return () => {
      cancelled = true;
      stop();
      setStream(null);
      media?.removeEventListener?.("devicechange", refresh);
    };
  }, [active, request]);

  useEffect(() => {
    if (presenterMode) return;
    setFrozen(null);
    setInk([]);
    setShots([]);
    setReference(null);
    setView(initialView);
    setPrivacy(false);
  }, [presenterMode]);

  return { presenterMode, setPresenterMode, privacy, setPrivacy, stream, devices, requestCamera, error,
    view, setView, frozen, setFrozen, ink, setInk, shots, setShots, reference, setReference };
}
export type VisualiserSession = ReturnType<typeof useVisualiser>;
