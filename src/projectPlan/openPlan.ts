// How the project dashboard is asked for without a menu item: the keyboard (Ctrl+I, Alt+P), the phone's floating button (PlanLauncher, where it opens as a
// pop-up) or a `?plan` link. There is no burger-menu entry.

/** `?plan` on any address opens the plan (a link to keep on a phone's home screen). */
const PLAN_PARAM = "plan";
export const planRequestedByUrl = (search = window.location.search) => new URLSearchParams(search).has(PLAN_PARAM);
export function clearPlanParam() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(PLAN_PARAM)) return;
  url.searchParams.delete(PLAN_PARAM);
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
}
