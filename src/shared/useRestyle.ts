import { useDesign } from "./designMode";

/** The ToolShell restyle (a quieter, more focused look, and its own phone layout) is on while the device's Design setting is New (`designMode.ts`). */
export const useRestyle = (): boolean => useDesign() === "new";
