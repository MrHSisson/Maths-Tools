import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import NetworksGlance from "../shared/revision/NetworksGlance";

it("distinguishes the tree, closed inspection walk and shortest tour on one road map", () => {
  const page = renderToStaticMarkup(createElement(NetworksGlance));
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

it("links each objective to the matching focusable guide without changing the chapter hash", () => {
  const page = renderToStaticMarkup(createElement(NetworksGlance));
  for (const [i, name] of ["Minimum spanning tree", "Route inspection", "Travelling salesperson"].entries()) {
    expect(page).toContain(`aria-controls="db-method-${i}"`);
    expect(page).toMatch(new RegExp(`<article id="db-method-${i}"[^>]*aria-label="${name}"`));
  }
});
