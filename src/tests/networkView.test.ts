import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import NetworkView from "../shared/decision/representations/NetworkView";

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
