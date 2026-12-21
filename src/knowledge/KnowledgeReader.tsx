import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import math from "remark-math";
import katex from "rehype-katex";
import slug from "rehype-slug";
import { unlockDevMode, useDevMode } from "../devMode";
import "katex/dist/katex.min.css";
import "./reader.css";

type Receipt = { by: string; date: string; verdict: string; scope: string; commit: string; report: string };
type Page = {
  id: string; markdown: string; sections: [string, string][]; qualification: string;
  scope: string; sources: string; limits: string[]; reviews: (Receipt | null)[];
};
const address = (id: string) => "/knowledge?section=" + encodeURIComponent(id);

function reference(href: string, page: Page) {
  if (href.startsWith("https://") || href.startsWith("#")) return href;
  const [path, anchor] = href.split("#");
  const id = path.split("/").pop()?.replace(/\.md$/, "");
  if (id && page.sections.some(([key]) => key === id)) return address(id) + (anchor ? "#" + anchor : "");
  if (path === "README.md" || path === "handoff.json") return "#verification";
  const base = "https://github.com/MrHSisson/Maths-Tools/blob/" + (import.meta.env.VITE_VERCEL_GIT_COMMIT_SHA || "main") + "/specs/";
  if (path === "../../../exam/spec/aqa-mechanics.md") return base + "exam/spec/aqa-mechanics.md";
  if (path === "../../mc_inventory.py") return base + "knowledge/mc_inventory.py";
  if (path === "templates/topic/handoff.json") return base + "knowledge/" + path;
}

function SignIn() {
  const [error, setError] = useState("");
  return <form onSubmit={async event => {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    setError(await unlockDevMode(password) ?? "");
  }}>
    <h1>Knowledge Base</h1>
    <label>Developing tools password<input name="password" type="password" autoComplete="current-password" required /></label>
    <button>Open reader</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}

function Article({ page }: { page: Page }) {
  const [, select] = useSearchParams();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const target = document.getElementById(hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView();
  }, [hash]);
  return <div className="kb-layout">
    <nav aria-label="MC sections">
      <strong>MC · Mechanics</strong>
      <select aria-label="Section" value={page.id} onChange={event => select({ section: event.target.value })}>
        {page.sections.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
      </select>
      {page.sections.map(([id, title]) =>
        <Link key={id} to={address(id)} aria-current={page.id === id ? "page" : undefined}>{title}</Link>)}
    </nav>
    <article>
      <small>{page.qualification}</small>
      <h1>Work, Energy and Power</h1>
      <details id="verification">
        <summary>Layer 2 · {page.reviews[1]?.verdict ?? "Pending"} · Review scope and limitations</summary>
        <p>{page.scope}</p>
        {page.reviews.map((r, i) => <p key={i}><b>Layer {i ? "2" : "1b"} · </b>
          {r ? <><Link to={reference(r.report, page) ?? address("review")}>{r.by} · {r.verdict} · {r.date} · {r.commit.slice(0, 8)}</Link> — {r.scope}</> : "Pending"}</p>)}
        <ul>{page.limits.map(limit => <li key={limit}>{limit}</li>)}</ul>
        <a href={page.sources} target="_blank" rel="noreferrer">Private source index</a>
      </details>
      <Markdown remarkPlugins={[gfm, math]} rehypePlugins={[slug, katex]} components={{
        h1: ({children, id}) => <h2 className="kb-title" id={id}>{children}</h2>,
        a: ({href, children}) => {
          const url = reference(href ?? "", page);
          if (!url) return <>{children}</>;
          if (url.startsWith("/knowledge")) return <Link to={url}>{children}</Link>;
          return <a href={url} target={url.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">{children}</a>;
        },
        table: ({children}) => <div className="kb-table" tabIndex={0}><table>{children}</table></div>,
      }}>{page.markdown}</Markdown>
    </article>
  </div>;
}

function RecordPage({ search }: { search: string }) {
  const [page, setPage] = useState<Page>();
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/knowledge" + search, { signal: controller.signal, cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error(String(response.status));
        setPage(await response.json());
      }).catch(reason => {
        if (!controller.signal.aborted) setError(reason.message === "404" ? "Unknown section." : "Could not load the record. Check your session and retry.");
      });
    return () => controller.abort();
  }, [search]);
  if (error) return <p role="alert">{error} <a href="/knowledge">Open mathematics</a></p>;
  return page ? <Article page={page} /> : <p role="status">Loading record…</p>;
}

export default function KnowledgeReader() {
  const active = useDevMode();
  const { search } = useLocation();
  return <main className="kb">
    <header><a href="/">Maths Tools</a> / Knowledge Base <a href="/?plan">Project plan</a></header>
    {active ? <RecordPage key={search} search={search} /> : <SignIn />}
  </main>;
}
