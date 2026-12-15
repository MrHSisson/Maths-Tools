import { useDevMode } from "../devMode";

/** The ToolShell restyle (a quieter, more focused look, and its own phone layout) is on while Developing-tools mode is on. */
export const useRestyle = (): boolean => useDevMode();
