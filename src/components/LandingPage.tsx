import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, ChevronDown, ChevronRight, Columns, Presentation, FlaskConical, Info, Menu, Monitor, Search, Smartphone, Tablet, X } from 'lucide-react';
import { CATEGORIES } from '../registry';
import { useDevMode, lockDevMode, unlockDevMode } from '../devMode';
import { setViewOverride, useViewOverride, setSwapSides, useSwapSides, useLayoutMode, type ViewOverride } from '../shared/layoutMode';
import { resetAboutSeen } from '../shared/about';
import { openProjectPlan } from '../projectPlan/openPlan';

// Top-level tabs, in display order. Categories declare their subject in the
// registry (default "GCSE Maths"); the landing page groups them into bands. Classroom is a tab of its own.
const SUBJECTS = ['GCSE Maths', 'A-Level', 'Classroom'] as const;

// Strand dot colours are derived from theme.border by name, so list them literally for Tailwind to find:
// bg-amber-500 bg-blue-500 bg-cyan-500 bg-emerald-500 bg-lime-500 bg-pink-500 bg-purple-500 bg-rose-500 bg-slate-500 bg-violet-500
// Tool data lives in src/registry.ts — this file only owns presentation.

interface CategoryTheme {
  border: string;
  hoverBorder: string;
  shadow: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
}

const DEFAULT_THEME: { gradient: string; theme: CategoryTheme } = {
  gradient: 'from-slate-500 to-slate-700',
  theme: {
    border: 'border-l-slate-500',
    hoverBorder: 'hover:border-l-slate-400',
    shadow: 'hover:shadow-slate-300/40',
    text: 'group-hover:text-slate-700',
    badgeBg: 'bg-slate-50',
    badgeText: 'text-slate-700',
    badgeBorder: 'border-slate-200/60'
  },
};

const CATEGORY_THEMES: Record<string, { gradient: string; theme: CategoryTheme }> = {
  'Generators': {
    gradient: 'from-blue-500 to-indigo-600',
    theme: {
      border: 'border-l-blue-500',
      hoverBorder: 'hover:border-l-blue-400',
      shadow: 'hover:shadow-blue-300/40',
      text: 'group-hover:text-blue-700',
      badgeBg: 'bg-blue-50',
      badgeText: 'text-blue-700',
      badgeBorder: 'border-blue-200/60'
    },
  },
  'Number': {
    gradient: 'from-cyan-500 to-sky-600',
    theme: {
      border: 'border-l-cyan-500',
      hoverBorder: 'hover:border-l-cyan-400',
      shadow: 'hover:shadow-cyan-300/40',
      text: 'group-hover:text-cyan-700',
      badgeBg: 'bg-cyan-50',
      badgeText: 'text-cyan-700',
      badgeBorder: 'border-cyan-200/60'
    },
  },
  'Algebra': {
    gradient: 'from-purple-500 to-fuchsia-600',
    theme: {
      border: 'border-l-purple-500',
      hoverBorder: 'hover:border-l-purple-400',
      shadow: 'hover:shadow-purple-300/40',
      text: 'group-hover:text-purple-700',
      badgeBg: 'bg-purple-50',
      badgeText: 'text-purple-700',
      badgeBorder: 'border-purple-200/60'
    },
  },
  'Ratio & Proportion': {
    gradient: 'from-emerald-500 to-teal-600',
    theme: {
      border: 'border-l-emerald-500',
      hoverBorder: 'hover:border-l-emerald-400',
      shadow: 'hover:shadow-emerald-300/40',
      text: 'group-hover:text-emerald-700',
      badgeBg: 'bg-emerald-50',
      badgeText: 'text-emerald-700',
      badgeBorder: 'border-emerald-200/60'
    },
  },
  'Geometry': {
    gradient: 'from-amber-500 to-orange-600',
    theme: {
      border: 'border-l-amber-500',
      hoverBorder: 'hover:border-l-amber-400',
      shadow: 'hover:shadow-amber-300/40',
      text: 'group-hover:text-amber-700',
      badgeBg: 'bg-amber-50',
      badgeText: 'text-amber-700',
      badgeBorder: 'border-amber-200/60'
    },
  },
  'Probability & Statistics': {
    gradient: 'from-pink-500 to-rose-600',
    theme: {
      border: 'border-l-pink-500',
      hoverBorder: 'hover:border-l-pink-400',
      shadow: 'hover:shadow-pink-300/40',
      text: 'group-hover:text-pink-700',
      badgeBg: 'bg-pink-50',
      badgeText: 'text-pink-700',
      badgeBorder: 'border-pink-200/60'
    },
  },
  Classroom: {
    gradient: 'from-violet-500 to-purple-600',
    theme: {
      border: 'border-l-violet-500',
      hoverBorder: 'hover:border-l-violet-400',
      shadow: 'hover:shadow-violet-300/40',
      text: 'group-hover:text-violet-700',
      badgeBg: 'bg-violet-50',
      badgeText: 'text-violet-700',
      badgeBorder: 'border-violet-200/60'
    },
  },
  'Interactive Tools': {
    gradient: 'from-lime-500 to-green-600',
    theme: {
      border: 'border-l-lime-500',
      hoverBorder: 'hover:border-l-lime-400',
      shadow: 'hover:shadow-lime-300/40',
      text: 'group-hover:text-lime-700',
      badgeBg: 'bg-lime-50',
      badgeText: 'text-lime-700',
      badgeBorder: 'border-lime-200/60'
    },
  },
  'Pure Mathematics': {
    gradient: 'from-indigo-500 to-blue-600',
    theme: {
      border: 'border-l-indigo-500',
      hoverBorder: 'hover:border-l-indigo-400',
      shadow: 'hover:shadow-indigo-300/40',
      text: 'group-hover:text-indigo-700',
      badgeBg: 'bg-indigo-50',
      badgeText: 'text-indigo-700',
      badgeBorder: 'border-indigo-200/60'
    },
  },
  'Decision Mathematics': {
    gradient: 'from-rose-500 to-red-600',
    theme: {
      border: 'border-l-rose-500',
      hoverBorder: 'hover:border-l-rose-400',
      shadow: 'hover:shadow-rose-300/40',
      text: 'group-hover:text-rose-700',
      badgeBg: 'bg-rose-50',
      badgeText: 'text-rose-700',
      badgeBorder: 'border-rose-200/60'
    },
  },
  'Computer Science': {
    gradient: 'from-slate-600 to-slate-800',
    theme: {
      border: 'border-l-slate-600',
      hoverBorder: 'hover:border-l-slate-500',
      shadow: 'hover:shadow-slate-400/40',
      text: 'group-hover:text-slate-800',
      badgeBg: 'bg-slate-100',
      badgeText: 'text-slate-700',
      badgeBorder: 'border-slate-300/60'
    },
  },
};
// The Workshop strand (internal pages, shown only in Developing-tools mode) wears the Classroom colours.
CATEGORY_THEMES.Workshop = CATEGORY_THEMES.Classroom;
// Further Mechanics (A-Level, Developing-tools mode) wears the Pure Mathematics colours.
CATEGORY_THEMES['Further Mechanics'] = CATEGORY_THEMES['Pure Mathematics'];

// A tab shows the strands whose subject is that tab. Classroom (the Visualiser, the classroom sandboxes) and Workshop (internal pages) are their own tab.
const inBand = (c: { subject: string }, band: string) => c.subject === band;

const categories = CATEGORIES.map((category) => ({
  name: category.name,
  subject: category.subject ?? 'GCSE Maths',
  tools: category.tools,
  ...(CATEGORY_THEMES[category.name] ?? DEFAULT_THEME),
}));

// A hub (Decision Maths, Further Mechanics) is a tool that other tools name as their `hub`. Its card is double width (half of the four columns on a wide screen) and coloured.
const HUB_IDS = new Set(CATEGORIES.flatMap(c => c.tools).flatMap(t => (t.hub ? [t.hub] : [])));
const HUB_COLOURS: Record<string, string> = {
  'decision-overview': 'from-emerald-700 to-teal-600',
  'further-mechanics': 'from-indigo-800 to-blue-700',
};

// The A-Level tab shows Decision Maths and Further Mechanics (each is one hub card) side by side under one "Further Maths" heading.
const FURTHER_MATHS = ['Decision Mathematics', 'Further Mechanics'];
{
  const parts = categories.filter(c => FURTHER_MATHS.includes(c.name));
  if (parts.length > 0) {
    const first = categories.indexOf(parts[0]);
    const merged = { ...parts[0], name: 'Further Maths', tools: FURTHER_MATHS.flatMap(n => categories.find(c => c.name === n)?.tools ?? []) };
    categories.splice(first, 1, merged);
    for (const c of parts.slice(1)) categories.splice(categories.indexOf(c), 1);
  }
}

export default function LandingPage(): JSX.Element {
  // The (i) on a card opens its description; one at a time, closed by tapping anywhere else.
  const [infoId, setInfoId] = useState<string | null>(null);
  useEffect(() => {
    if (!infoId) return;
    const close = (e: Event) => { if (!(e.target as HTMLElement).closest('[data-card-info]')) setInfoId(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setInfoId(null); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [infoId]);

  // Tint the phone's status bar to match the navy header so they read as one bar
  // (the rest of the site keeps the light page colour from index.html).
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const prev = meta.getAttribute('content');
    meta.setAttribute('content', '#1e3a8a');
    return () => { if (prev) meta.setAttribute('content', prev); };
  }, []);
  const navigate = useNavigate();
  const devMode = useDevMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tipsReset, setTipsReset] = useState(false);
  const [layoutOpen, setLayoutOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const viewOverride = useViewOverride();
  const swapSides = useSwapSides();
  const { phone } = useLayoutMode();
  const [subjectMenuOpen, setSubjectMenuOpen] = useState(false);
  const subjectMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!subjectMenuOpen) return;
    const close = (e: Event) => { if (subjectMenuRef.current && !subjectMenuRef.current.contains(e.target as Node)) setSubjectMenuOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setSubjectMenuOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [subjectMenuOpen]);
  useEffect(() => {
    if (!menuOpen) return;
    const h = (e: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(e.target as Node)) { setMenuOpen(false); setUnlockOpen(false); } };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [menuOpen]);
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState("");
  // the tab you were on is still the tab when you come back from a tool (Home or the browser's Back)
  const [subjectFilter, setSubjectFilterState] = useState<string>(() => { try { const t = sessionStorage.getItem('mt-landing-tab'); return t && (SUBJECTS as readonly string[]).includes(t) ? t : 'GCSE Maths'; } catch { return 'GCSE Maths'; } });
  const setSubjectFilter = (tab: string) => { setSubjectFilterState(tab); try { sessionStorage.setItem('mt-landing-tab', tab); } catch { /* storage unavailable */ } };
  // the old /?tab=decks address now lands on the Decks page
  useEffect(() => { if (new URLSearchParams(window.location.search).get('tab') === 'decks') navigate('/deck-gallery', { replace: true }); }, [navigate]);
  const [query, setQuery] = useState('');
  const openTool = (_id: string, path: string) => navigate(path);
  const q = query.trim().toLowerCase();
  // Match at the start of a word, so "round" finds Rounding but not "around a point".
  const qRe = q ? new RegExp(`(^|[^a-z0-9])${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`) : null;

  // A tool is live, or it is not: live tools are listed for everyone, and tools that are not live (enabled: false)
  // are listed only in Developing-tools mode, after the live ones in their section (the sort is stable, so the
  // order within each group holds). Pages that are not tools live in PAGES and are never listed here.
  const visibleIn = (tools: typeof categories[number]['tools']) => {
    const shown = tools
      .filter(t => t.enabled !== false || devMode)
      // a tool opened from a hub page (Decision Maths) shows as the hub's card; the search box still finds it
      .filter(t => !t.hub || !!qRe)
      .filter(t => !qRe || qRe.test(`${t.name} ${t.description} ${t.group ?? ''}`.toLowerCase()));
    return [...shown].sort(
      (a, b) => (a.enabled === false ? 1 : 0) - (b.enabled === false ? 1 : 0),
    );
  };

  // Split a category's tools into its named groups, in order of first appearance (tools with no
  // `group` form one unnamed section, so ungrouped categories render exactly as before).
  const groupTools = (tools: typeof categories[number]['tools']) => {
    const sections: { name: string; tools: typeof tools }[] = [];
    for (const t of tools) {
      const name = t.group ?? '';
      const sec = sections.find((x) => x.name === name);
      if (sec) sec.tools.push(t); else sections.push({ name, tools: [t] });
    }
    return sections;
  };

  const totalShown = categories
    .filter((c) => inBand(c, subjectFilter))
    .reduce((acc, c) => acc + visibleIn(c.tools).length, 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Header Bar */}
      <header className="sticky top-0 z-50 bg-blue-900 shadow-xl shadow-blue-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-md">
                <Calculator className="text-blue-900" size={20} />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg sm:text-xl tracking-tight">Maths Tools</h1>
                <p className="text-blue-200 text-xs hidden sm:block">Interactive Learning</p>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
            <a href="/deck-gallery" onClick={(e) => { e.preventDefault(); navigate('/deck-gallery'); }} className="flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-white hover:bg-blue-800">
              <Presentation size={20} /><span>Decks</span>
            </a>
            {/* Menu — developing tools (needs a server session) and "view as" (phone / tablet / laptop); room for more settings later */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Menu" aria-expanded={menuOpen}
                className={`relative w-11 h-11 rounded-xl flex items-center justify-center text-white transition-colors ${menuOpen ? 'bg-blue-800' : 'hover:bg-blue-800'}`}
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
                {(devMode || viewOverride) && <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-amber-400 border border-blue-900" />}
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 z-50 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-slate-300 shadow-lift p-4 flex flex-col gap-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">View as</div>
                    <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1">
                      {([[null, 'Auto', null], ['phone', 'Mobile', Smartphone], ['tablet', 'Tablet', Tablet], ['laptop', 'Desktop', Monitor]] as Array<[ViewOverride, string, typeof Monitor | null]>).map(([v, label, Icon]) => (
                        <button key={label} onClick={() => setViewOverride(v)}
                          className={`flex flex-col items-center gap-0.5 rounded-lg px-1 py-2 text-xs font-semibold transition-colors ${viewOverride === v ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                          {Icon ? <Icon size={18} /> : <span className="h-[18px] text-[13px] leading-[18px]">A</span>}
                          {label}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 mt-2 leading-snug">Treat this device as a phone, a tablet or a desktop in every tool. Auto picks from the screen size.</p>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <button onClick={() => setLayoutOpen((o) => !o)} aria-expanded={layoutOpen} className="w-full flex items-center justify-between gap-3 text-left">
                      <span className="flex items-center gap-2 font-semibold text-slate-800 text-sm"><Columns size={16} className="text-slate-500" /> Two-sided layouts</span>
                      {layoutOpen ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
                    </button>
                    {layoutOpen && (
                      <div className="mt-3">
                        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                          {([[false, 'Question left'], [true, 'Question right']] as Array<[boolean, string]>).map(([v, label]) => (
                            <button key={label} onClick={() => setSwapSides(v)}
                              className={`rounded-lg px-1 py-2 text-xs font-semibold transition-colors ${swapSides === v ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                              {label}
                            </button>
                          ))}
                        </div>
                        <p className="text-xs text-slate-500 mt-2 leading-snug">Which side the question sits on in the Whiteboard and the Worked Example. Each tool's menu also has Swap Sides.</p>
                      </div>
                    )}
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <button onClick={() => { resetAboutSeen(); setTipsReset(true); }} title="Bring back each tool's About this tool panel" className="w-full flex items-center justify-between gap-3 text-left">
                      <span className="flex items-center gap-2 font-semibold text-slate-800 text-sm"><Info size={16} className="text-slate-500" /> Show tool tips again</span>
                      {tipsReset && <span className="text-xs font-semibold text-emerald-700">Will show again</span>}
                    </button>
                    <p className="text-xs text-slate-500 mt-2 leading-snug">Each tool opens its "About this tool" panel the first time you use it on this device. This brings that back.</p>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <button
                      onClick={() => {
                        if (devMode) { void lockDevMode(); return; }
                        setUnlockOpen((o) => !o); setPassword(''); setPasswordError("");
                      }}
                      title="Reveal in-progress tools and the step-by-step Worked Example mode"
                      className="w-full flex items-center justify-between gap-3 text-left"
                    >
                      <span className="flex items-center gap-2 font-semibold text-slate-800 text-sm"><FlaskConical size={16} className="text-slate-500" /> Developing tools</span>
                      <span className={`relative inline-block w-9 h-5 rounded-full transition-colors ${devMode ? 'bg-amber-400' : 'bg-slate-300'}`}>
                        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${devMode ? 'translate-x-4' : ''}`} />
                      </span>
                    </button>
                    {devMode && (<>
                      <button type="button" onClick={() => { setMenuOpen(false); openProjectPlan(); }} className="mt-2 block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-sky-800 hover:bg-sky-50">Project plan</button>
                    </>)}
                    {unlockOpen && !devMode && (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          const error = await unlockDevMode(password);
                          if (error) setPasswordError(error);
                          else { setUnlockOpen(false); setPassword(''); }
                        }}
                        className="mt-3 flex flex-col gap-2"
                      >
                        <label htmlFor="dev-password" className="text-sm font-semibold text-slate-800">Developing tools password</label>
                        <input
                          id="dev-password"
                          type="password"
                          autoFocus
                          autoComplete="off"
                          value={password}
                          onChange={(e) => { setPassword(e.target.value); setPasswordError(""); }}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                        />
                        {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => setUnlockOpen(false)} className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
                          <button type="submit" className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-blue-900 text-white hover:bg-blue-800">Unlock</button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="px-4 pt-8 pb-2 sm:pt-14 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Maths Tools</h2>
          <p className="hidden sm:block mt-3 text-slate-500 text-lg">Interactive tools for teaching and practice.</p>

          {/* Search — filters the tool cards below by name, description or group */}
          <div className={`flex justify-center mt-6 sm:mt-8 `}>
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools…"
                aria-label="Search tools"
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white border border-slate-200 shadow-card text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/30"
              />
              {query && (
                <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Subject — a drop-down on a phone, quiet tabs elsewhere */}
          {phone ? (
            <div ref={subjectMenuRef} className="relative mt-6">
              <button onClick={() => setSubjectMenuOpen(o => !o)} aria-haspopup="listbox" aria-expanded={subjectMenuOpen}
                className="flex h-12 w-full items-center justify-between rounded-2xl border border-slate-300 bg-white px-4 text-base font-semibold text-blue-900 shadow-card">
                <span>{subjectFilter}</span>
                <ChevronDown size={20} className={`text-slate-400 transition-transform ${subjectMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {subjectMenuOpen && (
                <ul role="listbox" aria-label="Subject" className="absolute left-0 right-0 top-full z-40 mt-1.5 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-lift">
                  {SUBJECTS.map((k) => (
                    <li key={k} role="option" aria-selected={subjectFilter === k}>
                      <button onClick={() => { setSubjectFilter(k); setSubjectMenuOpen(false); }}
                        className={`flex h-12 w-full items-center justify-between px-4 text-left text-base font-semibold ${subjectFilter === k ? 'bg-slate-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'}`}>
                        {k}
                        {subjectFilter === k && <span className="h-2 w-2 rounded-full bg-blue-900" aria-hidden="true" />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="flex justify-center gap-8 mt-8 border-b border-slate-200">
              {SUBJECTS.map((k) => (
                <button key={k} onClick={() => setSubjectFilter(k)}
                  className={`pb-3 -mb-px text-base font-semibold border-b-2 transition-colors ${subjectFilter === k ? 'border-blue-900 text-blue-900' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
                  {k}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content — grouped into subject bands (GCSE Maths / A-Level / Classroom; Computer Science is archived — src/archive/) */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">

        {q && totalShown === 0 && (
          <p className="text-center text-slate-500 py-12">No tools match “{query.trim()}”.</p>
        )}
        {SUBJECTS.filter((s) => subjectFilter === s).map((s) => {
          const subjectCats = categories.filter((c) => inBand(c, s));
          if (!subjectCats.length) return null;
          const subjectCount = subjectCats.reduce((acc, c) => acc + visibleIn(c.tools).length, 0);
          if (q && subjectCount === 0) return null;

          return (
            <div key={s} className="mt-8 mb-8">
              {subjectCats.map((category) => {
          const visibleTools = visibleIn(category.tools);
          if (q && visibleTools.length === 0) return null;
          // Within the Classroom tab, a strand with nothing to show (Workshop outside Developing-tools mode) is left out rather than saying "Coming soon".
          if (category.subject === 'Classroom' && visibleTools.length === 0) return null;

          return (
            <section key={category.name} className="mb-10 sm:mb-12">
              {/* Category header — a quiet heading with the strand's colour as a dot */}
              {category.name !== s && (
                <h2 className="flex items-center gap-2.5 mb-4 text-lg sm:text-xl font-bold text-slate-900">
                  <span className={`w-2.5 h-2.5 rounded-full ${category.theme.border.replace('border-l-', 'bg-')}`} />
                  {category.name}
                </h2>
              )}

              {visibleTools.length > 0 ? (
                <div className="space-y-6 sm:space-y-10">
                  {groupTools(visibleTools).map((sec) => (
                  <div key={sec.name || 'ungrouped'}>
                  {sec.name && (
                    <div className="flex items-center gap-3 mb-3 sm:mb-4">
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">{sec.name}</h3>
                    </div>
                  )}
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
                  {sec.tools.map((tool, ti) => {
                    // enabled:false tools only appear in developing mode, where
                    // they're clickable for testing and flagged with a DEV badge.
                    const isDevTool = tool.enabled === false;
                    const open = infoId === tool.id;
                    if (HUB_IDS.has(tool.id)) {
                      return (
                        <button key={tool.id} onClick={() => openTool(tool.id, tool.path)}
                          className={`group col-span-2 flex min-h-[96px] items-center justify-between gap-4 rounded-2xl bg-gradient-to-br ${HUB_COLOURS[tool.id] ?? 'from-blue-900 to-blue-700'} px-5 py-4 text-left text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift sm:min-h-[112px] sm:px-6 md:col-span-3 xl:col-span-2`}>
                          <span className="min-w-0">
                            <span className="flex items-center gap-2">
                              <span className="text-xl font-semibold leading-tight sm:text-2xl">{tool.name}</span>
                              {isDevTool && <span className="shrink-0 rounded border border-white/40 bg-white/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">Dev</span>}
                            </span>
                            <span className="mt-1 line-clamp-2 block text-sm leading-snug text-white/80">{tool.description}</span>
                          </span>
                          <ChevronRight size={26} className="shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                        </button>
                      );
                    }
                    return (
                    <div
                      key={tool.id}
                      data-card-info
                      className={`group relative bg-white rounded-2xl border shadow-card transition-all duration-200 hover:shadow-lift hover:-translate-y-0.5 ${open ? 'z-30 border-slate-300' : isDevTool ? 'border-amber-300' : 'border-slate-200'}`}
                    >
                      <button onClick={() => openTool(tool.id, tool.path)} className="w-full min-h-[64px] sm:min-h-[64px] flex items-center justify-center gap-2 text-center pl-3 pr-10 sm:pl-4 sm:pr-12 py-3 cursor-pointer rounded-xl">
                        <span className="font-semibold text-[14px] sm:text-[15px] leading-tight text-slate-800">{tool.name}</span>
                        {isDevTool && (
                          <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded border tracking-wider uppercase bg-amber-50 text-amber-700 border-amber-200">Dev</span>
                        )}
                      </button>
                      <button
                        onClick={() => setInfoId(open ? null : tool.id)}
                        aria-label={`About ${tool.name}`}
                        aria-expanded={open}
                        className={`absolute top-1/2 -translate-y-1/2 right-0.5 sm:right-1.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors ${open ? 'bg-blue-900 text-white' : 'text-slate-400 hover:text-blue-900 hover:bg-slate-100'}`}
                      >
                        <Info size={18} />
                      </button>
                      {open && (
                        <div role="note" className={`absolute top-full mt-1 z-40 w-[calc(200%+0.625rem)] sm:w-full ${ti % 2 === 0 ? "left-0" : "right-0"} sm:left-0 sm:right-0 rounded-xl bg-slate-900 text-white text-sm leading-snug p-3 shadow-xl`}>
                          {tool.description}
                        </div>
                      )}
                    </div>
                    );
                  })}
                </div>
                  </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 sm:p-8 text-left border border-dashed border-slate-300 shadow-sm transition-all hover:bg-white/60">
                  <p className="text-slate-700 font-bold text-base sm:text-lg mb-1">Coming soon</p>
                  <p className="text-slate-500 text-sm">We're actively developing new resources for the {category.name} library.</p>
                </div>
              )}
            </section>
          );
              })}
            </div>
          );
        })}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-900 rounded-xl flex items-center justify-center shadow-md">
                <Calculator className="text-white" size={20} />
              </div>
              <span className="font-bold text-slate-800 text-lg">Maths Tools</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">
              Built for teachers. Designed for students.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
