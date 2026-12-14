import { createContext, useContext } from "react";

/** Switches every ToolShell inside it to the Studio look, so any ToolShell tool can be previewed without touching it:
 *  <StudioLook><TheTool /></StudioLook>. Live routes never use it. */
const Ctx = createContext(false);
export const StudioLook = Ctx.Provider;
export const useStudioLook = (): boolean => useContext(Ctx);
