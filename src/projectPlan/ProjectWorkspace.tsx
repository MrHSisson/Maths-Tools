import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { PAGE_BG } from "../shared/colors";
import { clearPlanParam, onOpenProjectPlan, planRequestedByUrl } from "./openPlan";
import PlanLogin from "./PlanLogin";
import PlanLauncher from "./PlanLauncher";
import { useLayoutMode } from "../shared/layoutMode";

const ProjectPlanPanel = lazy(() => import("./ProjectPlanPanel"));
const OPEN_KEY = "mt-project-plan-open";
const DOCK_MIN_WIDTH = 860;

function subscribeToResize(notify: () => void) {
  window.addEventListener("resize", notify);
  return () => window.removeEventListener("resize", notify);
}

const ignoreResize = () => () => {};
const viewportWidth = () => window.innerWidth;

export default function ProjectWorkspace({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(() => {
    try { return sessionStorage.getItem(OPEN_KEY) === "1"; } catch { return false; }
  });
  const [preferredWidth, setPreferredWidth] = useState<number>();
  const [fullscreen, setFullscreen] = useState(false);
  const visible = enabled && open;
  const width = useSyncExternalStore(visible ? subscribeToResize : ignoreResize, viewportWidth);
  const canDock = width >= DOCK_MIN_WIDTH;
  const { phone } = useLayoutMode();
  const expanded = visible && canDock && fullscreen;
  const docked = visible && canDock && !expanded;
  const defaultWidth = Math.min(384, Math.round(width * 0.27));
  const minWidth = Math.min(280, defaultWidth);
  const maxWidth = Math.floor(width / 2);
  const panelWidth = docked ? Math.max(minWidth, Math.min(preferredWidth ?? defaultWidth, maxWidth)) : 0;
  const scale = docked ? (width - panelWidth) / width : 1;
  const site = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const wasDocked = useRef(false);

  useLayoutEffect(() => {
    const frame = site.current;
    if (docked) {
      if (frame) frame.scrollTop = scroll.current;
    } else if (wasDocked.current) {
      window.scrollTo(0, scroll.current);
    }
    wasDocked.current = docked;

    const rememberWindowScroll = () => { scroll.current = window.scrollY; };
    if (!docked) {
      rememberWindowScroll();
      window.addEventListener("scroll", rememberWindowScroll, { passive: true });
      return () => window.removeEventListener("scroll", rememberWindowScroll);
    }
  }, [docked]);

  const changeOpen = useCallback((next: boolean) => {
    if (docked && site.current) scroll.current = site.current.scrollTop;
    else scroll.current = window.scrollY;
    try { sessionStorage.setItem(OPEN_KEY, next ? "1" : "0"); } catch { /* Storage is unavailable. */ }
    if (!next) setFullscreen(false);
    setOpen(next);
  }, [docked]);

  // opened from a menu item, a `?plan` link (kept until Developing tools is unlocked, so the link also works from a locked device), or Alt+P
  const wantsPlan = useRef(planRequestedByUrl());
  const openRef = useRef(open);
  openRef.current = open;
  // Ctrl+I: the plan (when logged in) or a log-in panel (when not)
  const [login, setLogin] = useState(false);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  useEffect(() => {
    const ctrlI = (event: KeyboardEvent) => {
      if (!event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.code !== "KeyI") return;
      event.preventDefault();
      if (enabledRef.current) changeOpen(!openRef.current); else setLogin((v) => !v);
    };
    document.addEventListener("keydown", ctrlI);
    return () => document.removeEventListener("keydown", ctrlI);
  }, [changeOpen]);
  useEffect(() => {
    if (!enabled) return;
    if (wantsPlan.current) { wantsPlan.current = false; clearPlanParam(); changeOpen(true); }
    const stopListening = onOpenProjectPlan(() => changeOpen(true));
    const shortcut = (event: KeyboardEvent) => {
      if (event.altKey && !event.ctrlKey && !event.metaKey && event.code === "KeyP") { event.preventDefault(); changeOpen(!openRef.current); }
    };
    document.addEventListener("keydown", shortcut);
    return () => { stopListening(); document.removeEventListener("keydown", shortcut); };
  }, [enabled, changeOpen]);

  return <>
    {login && !enabled && <PlanLogin onClose={() => setLogin(false)} onUnlocked={() => { setLogin(false); changeOpen(true); }} />}
    {enabled && phone && !open && <PlanLauncher onOpen={() => changeOpen(true)} />}
    {enabled && <Suspense fallback={null}>
      <ProjectPlanPanel open={open} setOpen={changeOpen} panelWidth={panelWidth} fullscreen={expanded} canDock={canDock} popup={phone && !canDock}
        minWidth={minWidth} maxWidth={maxWidth}
        onResize={next => setPreferredWidth(Math.max(minWidth, Math.min(Math.round(next), maxWidth)))}
        setFullscreen={setFullscreen} />
    </Suspense>}
    <div
      className={docked ? "fixed inset-y-0 right-0 overflow-hidden print:!static print:!overflow-visible" : expanded ? "invisible print:visible" : undefined}
      style={docked ? { left: panelWidth, backgroundColor: PAGE_BG } : undefined}
    >
      <div
        ref={site}
        data-project-workspace={docked ? "docked" : "full"}
        onScroll={docked ? event => { scroll.current = event.currentTarget.scrollTop; } : undefined}
        className={docked ? "absolute left-0 top-0 origin-top-left overflow-x-hidden overflow-y-auto print:!static print:!h-auto print:!w-auto print:!transform-none print:!overflow-visible" : undefined}
        style={docked ? { width, height: `calc(100dvh * ${1 / scale})`, transform: `scale(${scale})` } : undefined}
      >
        {children}
      </div>
    </div>
  </>;
}
