// How the rest of the site asks for the project dashboard: a menu item calls openProjectPlan(); ProjectWorkspace (which owns the panel) listens. Only a phone has a floating button (PlanLauncher); there it opens as a pop-up.
const EVENT = "mt-open-project-plan";

export const openProjectPlan = () => window.dispatchEvent(new Event(EVENT));
export const onOpenProjectPlan = (handler: () => void) => {
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
};

/** `?plan` on any address opens the plan (a link to keep on a phone's home screen). */
const PLAN_PARAM = "plan";
export const planRequestedByUrl = (search = window.location.search) => new URLSearchParams(search).has(PLAN_PARAM);
export function clearPlanParam() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(PLAN_PARAM)) return;
  url.searchParams.delete(PLAN_PARAM);
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
}
