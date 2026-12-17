import { useEffect } from "react";
import { FLOW_SCOPES } from "../Decision/flowScopes";

// The one Studio Network Flows page was split into six (a page for each part of the specification, plus the exam). This keeps an old Studio link working:
// it sends `?tool=<sub-tool>` to the page that now holds that sub-tool, with the same options.
export default function StudioNetworkFlows() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const sub = q.get("tool");
    const scope = FLOW_SCOPES.find((s) => sub && s.subs.includes(sub)) ?? FLOW_SCOPES[0];
    window.location.replace(`${scope.path}${window.location.search}`);
  }, []);
  return null;
}
