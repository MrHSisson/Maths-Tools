import { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import { ToolErrorBoundary } from './components/ToolErrorBoundary';
import { useDevMode } from './devMode';
import ProjectWorkspace from './projectPlan/ProjectWorkspace';
import { ALL_TOOLS, CLASSIC_ROUTE, PAGES } from './registry';
import { InkOverlay } from './shared/components/InkOverlay';
import { usePhoneDevice, useLayoutMode, useTabletViewport } from './shared/layoutMode';
import { cpaRedirect } from './shared/decision/cpaHomes';
import { PAGE_BG } from './shared/colors';
import { inAuditFrame, useDesign } from './shared/designMode';

// Routes are generated from the registry. Each tool is lazy-loaded so it
// builds as its own chunk — the landing page stays small and a tool's code
// only downloads when it is opened.
const KnowledgeReader = lazy(() => import("./knowledge/KnowledgeReader"));
// A tool with a second page (`newLoad` / `classicLoad`, see the registry) opens whichever the device's Design setting picks.
function designed(tool: (typeof ALL_TOOLS)[number]) {
  const Main = lazy(tool.load);
  if (!tool.newLoad && !tool.classicLoad) return Main;
  const New = tool.newLoad ? lazy(tool.newLoad) : Main, Classic = tool.classicLoad ? lazy(tool.classicLoad) : Main;
  return function Designed() { return useDesign() === 'new' ? <New /> : <Classic />; };
}
const TOOL_ROUTES = [...ALL_TOOLS, ...PAGES].map((tool) => ({
  path: tool.path,
  Component: designed(tool),
}));

const Representations = lazy(() => import("./representations/Gallery"));
const WorksheetStudio = lazy(() => import("./worksheets/Studio"));
const DeckPage = lazy(() => import('./decks/DeckPage'));
const DecksPage = lazy(() => import('./components/DecksPage'));
const PreviewPage = lazy(() => import('./preview/PreviewPage'));
const AuditPage = lazy(() => import('./audit/AuditPage'));
const AuditLogin = lazy(() => import('./audit/AuditPage').then((m) => ({ default: m.AuditLogin })));

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <p className="text-slate-500 font-medium">Loading…</p>
    </div>
  );
}

function NotFound() {
  const classic = useDesign() === 'classic';
  return (
    <div className={`min-h-screen flex items-center justify-center px-6 ${classic ? 'bg-slate-50' : ''}`} style={classic ? undefined : { backgroundColor: PAGE_BG }}>
      <div className={classic ? 'bg-white rounded-xl border border-slate-200 shadow-md p-8 max-w-lg text-center' : 'bg-white rounded-2xl border border-slate-300 shadow-card p-8 max-w-lg text-center'}>
        <h1 className={classic ? 'text-xl font-bold text-slate-800 mb-2' : 'text-xl font-semibold text-slate-900 mb-2'}>Page not found</h1>
        <p className={classic ? 'text-slate-500 text-sm mb-6' : 'text-slate-600 text-sm mb-6'}>There's no tool at this address.</p>
        <button
          onClick={() => { window.location.href = '/'; }}
          className={classic ? 'px-5 py-2.5 rounded-lg bg-blue-900 text-white font-semibold text-sm hover:bg-blue-800 transition-colors' : 'inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors'}
        >
          Back to home
        </button>
      </div>
    </div>
  );
}

// The ink overlay (write anywhere on a tool page) is live on every tool page — not the landing page, and not the two
// sandboxes (they have their own board and hotbar). It is keyed by route so ink never carries from one tool to another.
const NO_INK = new Set(['/', '/algebra-tiles', '/negative-counters', '/admin', '/printables']);
const TOOL_PATHS = new Set([...ALL_TOOLS, ...PAGES].map((t) => t.path));
function InkLayer() {
  const { pathname, search } = useLocation();
  const phone = usePhoneDevice();
  const layout = useLayoutMode();   // ink is for a board or a tablet and up: on a phone (the real device, or View as: Mobile) there is none
  // a deck is a board: ink is on while it is presented (the deck clears it on a slide change), not in its editor or the slide library
  const onDeck = !phone && pathname.startsWith('/decks/') && pathname !== '/decks/library' && !new URLSearchParams(search).has('edit');   // a phone only previews a deck: no ink
  const [narrow, setNarrow] = useState(() => window.innerWidth <= 640);   // a window that narrow is a phone whatever "View as" says
  useEffect(() => { const on = () => setNarrow(window.innerWidth <= 640); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on); }, []);
  if (phone || layout.phone || narrow) return null;
  return (TOOL_PATHS.has(pathname) || onDeck) && !NO_INK.has(pathname) ? <InkOverlay key={pathname} /> : null;   // not on the 404 page either
}

// An old address that still works: sends the visitor, query string and all, to the tool's current route.
const ALIASES = [...ALL_TOOLS, ...PAGES].flatMap((t) => (t.aliases ?? []).map((from) => ({ from, to: t.path })));
function AliasRedirect({ to }: { to: string }) {
  const { search } = useLocation();
  return <Navigate to={{ pathname: to, search }} replace />;
}

// The old Critical Path address: its tabs now live in five tools, so a link (saved list, printed sheet, lesson deck) goes to the one that has the tab it names.
function CriticalPathRedirect() {
  const { search } = useLocation();
  return <Navigate to={cpaRedirect(search)} replace />;
}

// A Studio page's own address opens the Classic page of its tool unless the design in force is New (which only Developing-tools mode can choose).
function StudioRoute({ to, children }: { to: string; children: JSX.Element }) {
  const { search } = useLocation();
  return useDesign() === 'new' ? children : <Navigate to={{ pathname: to, search }} replace />;
}

function App() {
  const devMode = useDevMode();
  useTabletViewport();   // a touch tablet is laid out as the mobile view (upright) or the desktop view (sideways), scaled to the screen
  // the phone preview is only a frame round the site: no dashboard or ink of its own (the framed page has them)
  const { pathname } = useLocation();
  if (pathname === '/preview') return <ToolErrorBoundary><Suspense fallback={<LoadingFallback />}><PreviewPage /></Suspense></ToolErrorBoundary>;
  if (pathname === '/audit') return <ToolErrorBoundary><Suspense fallback={<LoadingFallback />}>{devMode ? <AuditPage /> : <AuditLogin />}</Suspense></ToolErrorBoundary>;
  return (
    <ToolErrorBoundary>
      <ProjectWorkspace enabled={devMode && !inAuditFrame()}>
        <InkLayer />
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            {TOOL_ROUTES.map(({ path, Component }) => (
              <Route key={path} path={path} element={CLASSIC_ROUTE[path] ? <StudioRoute to={CLASSIC_ROUTE[path]}><Component /></StudioRoute> : <Component />} />
            ))}
            <Route path="/knowledge" element={<KnowledgeReader />} />
            <Route path="/representations" element={<Representations />} />
            <Route path="/worksheets" element={<WorksheetStudio />} />
            <Route path="/deck-gallery" element={<DecksPage />} />
            <Route path="/decks" element={<DeckPage />} />
            <Route path="/decks/:id" element={<DeckPage />} />
            {ALIASES.map(({ from, to }) => (
              <Route key={from} path={from} element={<AliasRedirect to={to} />} />
            ))}
            <Route path="/critical-path" element={<CriticalPathRedirect />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ProjectWorkspace>
    </ToolErrorBoundary>
  );
}

export default App;
