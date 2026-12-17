import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import NetworksGlance from "../shared/revision/NetworksGlance";
import NetworkView from "../shared/decision/representations/NetworkView";

it("distinguishes the tree, closed inspection walk and shortest tour on one road map", () => {
  const page = renderToStaticMarkup(createElement(NetworksGlance));
  expect(page).toContain("data-junction=");
  const articles = page.split("<article").slice(1);
  expect(articles).toHaveLength(3);
  articles.forEach((article, i) => {
    expect(article).toContain("AB 2 km, BC 3 km, CD 4 km, AD 6 km, AC 7 km");
    expect(article).toContain("<strong>" + [9, 27, 15][i] + " km</strong>");
  });
});

it("leads with reusable methods and covers modelling before relying on examples", () => {
  const page = renderToStaticMarkup(createElement(NetworksGlance));
  for (const section of ["DB1 ·", "DB2 ·", "DB3 ·", "DB4 ·", "DB5 ·"]) expect(page.replace(/<[^>]+>/g, "")).toContain(section);
  for (const article of page.split("<article").slice(1)) {
    const [guide, worked] = article.split("<figure>");
    expect(guide).toContain("<h4>");
    expect(guide).not.toContain(" km");
    expect(worked).toContain("Worked example");
  }
});

it("keeps the three summaries and their expandable guides together without jump links", () => {
  const page = renderToStaticMarkup(createElement(NetworksGlance));
  expect(page).not.toContain("<nav");
  const articles = page.split("<article").slice(1);
  articles.forEach((article, i) => {
    expect(article).toContain(`aria-controls="db-details-${i}"`);
    expect(article).toContain(`id="db-details-${i}"`);
    expect(article).toContain('aria-expanded="false"');
    expect(article.indexOf("db-result")).toBeLessThan(article.indexOf("</button>"));
  });
});

it("defines the vocabulary and distinguishes a direct arc from a shortest journey", () => {
  const page = renderToStaticMarkup(createElement(NetworksGlance));
  expect(page.match(/<dt>/g)?.length).toBeGreaterThanOrEqual(20);
  for (const term of ["Trail", "Walk", "Hamiltonian cycle", "Tour", "Weight matrix"]) expect(page).toContain(`<dt>${term}</dt>`);
  expect(page).toContain("The direct arc still weighs 7 km");
  expect(page).toContain("this attempt gives no bound");
});


it("draws curved roads and separate letters by default while retaining directed arrows", () => {
  const network = {
    nodes: [{id:"A",x:0,y:0},{id:"B",x:400,y:0},{id:"C",x:200,y:180}],
    edges: [{id:"AB",from:"A",to:"B",weight:9},{id:"BC",from:"B",to:"C",weight:3}],
  };
  const graph = renderToStaticMarkup(createElement(NetworkView, { network }));
  expect(graph).toContain('data-junction="A"');
  expect(graph).toContain('font-style="italic"');
  expect(graph).toMatch(/<path d="M[^"]+ Q/);
  const directed = renderToStaticMarkup(createElement(NetworkView, { network, directed:true }));
  expect(directed).toContain("marker-end");
});
