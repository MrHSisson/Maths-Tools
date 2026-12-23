import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { withCatalogue } from "./catalogue";
import { isProjectPlan, type ProjectPlan } from "../../api/_projectPlan";
import { mergeEdit } from "./mergePlan";
import { visiblePlan, withArchived } from "./archive";

import { refreshDevMode } from "../devMode";

async function request(init: RequestInit = {}): Promise<ProjectPlan> {
  const response = await fetch("/api/project-plan", { ...init, headers: { "content-type": "application/json" } });
  if (response.status === 401) refreshDevMode();
  const result: unknown = await response.json().catch(() => null);
  if (!response.ok || !isProjectPlan(result)) {
    const error = result as { error?: string } | null;
    throw Object.assign(new Error(error?.error ?? "Could not reach the shared project dashboard."), { status: response.status });
  }
  return withCatalogue(result);
}

export function useProjectPlan(open: boolean) {
  // `full` is everything the server holds; `plan` (returned) leaves out the archived strands, and a save puts them back.
  const [full, setPlan] = useState<ProjectPlan>();
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");
  const writing = useRef(false);
  const current = useRef<ProjectPlan>();
  current.current = full;
  const plan = useMemo(() => full && visiblePlan(full), [full]);

  const refresh = useCallback(async (signal?: AbortSignal) => {
    if (writing.current) return;
    try {
      const next = await request({ signal });
      if (signal?.aborted) return;
      setPlan(current => !current || next.revision > current.revision ? next : current);
      setLoadError("");
    } catch (error) {
      if (signal?.aborted) return;
      setLoadError(error instanceof Error ? error.message : "Could not load the shared project dashboard.");
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const reload = () => void refresh(controller.signal);
    reload();
    const timer = window.setInterval(reload, 15000);
    window.addEventListener("focus", reload);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", reload);
    };
  }, [open, refresh]);

  async function save(edited: ProjectPlan) {
    if (writing.current) return false;
    const next = current.current ? withArchived(edited, current.current) : edited;
    if (!isProjectPlan(next)) {
      setSaveError("Check for a circular dependency or a branch moved inside itself.");
      return false;
    }
    writing.current = true;
    setSaving(true);
    setSaveError("");
    let saved = false;
    try {
      let result: ProjectPlan;
      try {
        result = await request({ method: "POST", body: JSON.stringify(next) });
      } catch (error) {
        // someone else saved first: put this edit on top of their version and try once more
        if ((error as { status?: number }).status !== 409 || !current.current) throw error;
        const latest = await request();
        const merged = mergeEdit(current.current, next, latest);
        if (!isProjectPlan(merged)) throw new Error("Someone else changed the plan at the same moment. Reload and try again.");
        result = await request({ method: "POST", body: JSON.stringify(merged) });
      }
      setPlan(result);
      saved = true;
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Could not save the plan.");
    } finally {
      writing.current = false;
      setSaving(false);
    }
    if (!saved) void refresh();
    return saved;
  }

  return { plan, error: loadError || saveError, saving, loadFailed: !!loadError, save, reload: () => { setSaveError(""); void refresh(); } };
}
