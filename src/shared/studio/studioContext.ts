import { createContext, useContext } from "react";

/** true inside a Studio page: shared pictures (Critical Path…) then lay themselves out for it (side-by-side strip, edge cues) while the old pages keep their own layout */
export const InStudio = createContext(false);
export const useInStudio = (): boolean => useContext(InStudio);
