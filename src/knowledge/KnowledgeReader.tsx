import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import math from "remark-math";
import katex from "rehype-katex";
import slug from "rehype-slug";
import { citations } from "./citations";
import { readerTopics } from "../../api/_knowledgeTopics";
import { unlockDevMode, useDevMode } from "../devMode";
import "katex/dist/katex.min.css";
import "./reader.css";

type Page = {
  topic: string; title: string; id: string; markdown: string; sections: [string, string][];
  qualification: string; status: string; sources?: string;
};
const address = (page: Page, section: string) => "/knowledge?" + new URLSearchParams({ topic: page.topic, section });

function reference(href: string, page: Page) {
  if (href.startsWith("https://") || href.startsWith("#")) return href;
  const [path, anchor] = href.split("#");
  const id = path.split("/").pop()?.replace(/\.md$/, "");
  if (!id) return;
  // "../<folder>/x.md" is another topic's record: open it there, never the same-named section of this one
  const [up, folder] = path.split("/");
  const topic = up === ".."
    ? [...readerTopics].find(([key, entry]) => (entry.folder?.split("/").pop() ?? key) === folder)?.[0]
    : page.topic;
  const sections = up === ".." ? readerTopics.get(topic ?? "")?.sections : page.sections;
  if (topic && sections?.some(([key]) => key === id)) return address({ ...page, topic }, id) + (anchor ? "#" + anchor : "");
}

function SignIn() {
  const [error, setError] = useState("");
  return <form onSubmit={async event => {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    setError(await unlockDevMode(password) ?? "");
  }}>
    <h1>Knowledge Base</h1>
    <label>Admin password<input name="password" type="password" autoComplete="current-password" required /></label>
    <button>Open reader</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}

type Navigation = { hash: string; openSection?: (url: string) => void };

function Article({ page, hash, openSection }: { page: Page } & Navigation) {
  const [, select] = useSearchParams();
  const root = useRef<HTMLDivElement>(null);
  const [showSources, setShowSources] = useState(false);
  const [contents, setContents] = useState<{ id: string; text: string }[]>([]);
  useEffect(() => {
    const headings = root.current?.querySelectorAll<HTMLHeadingElement>("article h2[id]:not(.kb-title)") ?? [];
    setContents([...headings].map(h => ({ id: h.id, text: h.textContent ?? "" })));
  }, [page]);
  useEffect(() => {
    if (!hash) {
      if (openSection) root.current?.parentElement?.scrollTo(0, 0);
      else window.scrollTo(0, 0);
      return;
    }
    const target = root.current?.querySelector("#" + CSS.escape(hash.slice(1)));
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView();
  }, [hash, openSection]);
  function recordLink(url: string, children: React.ReactNode, current?: boolean) {
    return <Link key={url} to={url} aria-current={current ? "page" : undefined} onClick={event => {
      if (!openSection || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openSection(url);
    }}>{children}</Link>;
  }
  return <div ref={root} className="kb-layout">
    <nav aria-label={page.topic + " sections"}>
      <strong><BookOpen size={16} /> Knowledge Base</strong>
      <select aria-label="Section" value={page.id} onChange={event => openSection ? openSection(address(page, event.target.value)) : select({ topic: page.topic, section: event.target.value })}>
        {page.sections.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
      </select>
      {page.sections.map(([id, title]) =>
        recordLink(address(page, id), title, page.id === id))}
    </nav>
    <article data-section={page.id} className={showSources ? undefined : "kb-hide-sources"}>
      <small><span>{page.topic.split("-")[0]}</span> {page.qualification}</small>
      <h1>{page.title}</h1>
      <p className="kb-status">{page.status} {page.sources && <a href={page.sources} target="_blank" rel="noreferrer">Private source index</a>}</p>
      <label className="kb-sources">
        <input type="checkbox" checked={showSources} onChange={event => setShowSources(event.target.checked)} />
        Show source references
      </label>
      {contents.length > 1 && <details className="kb-contents">
        <summary>On this page<ChevronRight size={16} /></summary>
        <ul>{contents.map(heading => <li key={heading.id}>{recordLink(address(page, page.id) + "#" + heading.id, heading.text)}</li>)}</ul>
      </details>}
      <Markdown remarkPlugins={[gfm, math]} rehypePlugins={[slug, katex, citations]} components={{
        h1: ({node, children, id}) => <h2 className="kb-title" id={id} data-front={node?.properties.dataFront ? true : undefined}>{children}</h2>,
        a: ({href, children}) => {
          const url = reference(href ?? "", page);
          if (!url) return <>{children}</>;
          if (url.startsWith("#")) return recordLink(address(page, page.id) + url, children);
          if (url.startsWith("/knowledge")) return recordLink(url, children);
          return <a href={url} target={url.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">{children}</a>;
        },
        table: ({children}) => <div className="kb-table" tabIndex={0}><table>{children}</table></div>,
      }}>{page.markdown}</Markdown>
    </article>
  </div>;
}

function RecordPage({ search, ...navigation }: { search: string } & Navigation) {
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
  if (error) return <p role="alert">{error} <a href="/knowledge">Open the first record</a></p>;
  return page ? <Article page={page} {...navigation} /> : <p role="status">Loading record…</p>;
}

export default function KnowledgeReader({ topic }: { topic?: string }) {
  const active = useDevMode();
  const location = useLocation();
  const embedded = !!topic;
  const [record, setRecord] = useState("/knowledge?topic=" + encodeURIComponent(topic ?? "MC"));
  const { search, hash } = embedded ? new URL(record, window.location.origin) : location;
  const content = active ? <RecordPage key={search} search={search} hash={hash} openSection={embedded ? setRecord : undefined} /> : <SignIn />;
  if (embedded) return <section aria-label="Knowledge Base" className="kb kb-panel">{content}</section>;
  return <main className="kb">
    <header><a href="/">Maths Tools</a><ChevronRight size={14} />Knowledge Base <a href="/?plan">Project dashboard</a></header>
    {content}
  </main>;
}
