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
