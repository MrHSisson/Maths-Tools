/** Tools whose every sub-tool has passed its audit: they open in the Studio design for everyone, with no way back to Classic, and carry a
 *  "Studio" tag on the hub pages and the landing search. Passing the next tool means adding its id here (docs/playbooks/auditing.md). */
export const STUDIO_ONLY = ["network-fundamentals", "minimum-spanning-tree"];

const PATHS = new Set(STUDIO_ONLY.flatMap((id) => [`/${id}`, `/studio-${id}`]));
/** true for the tool's own address or its Studio page's, with or without a query */
export const isStudioOnly = (path: string): boolean => PATHS.has(path.split("?")[0].replace(/\/$/, ""));
