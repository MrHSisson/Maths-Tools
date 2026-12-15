// The controller chooses the reveal step. A profile only sets presentation defaults.
export const profiles = {
  tool: { barSize: 28, tableScale: 1.1 },
  deck: { barSize: 30, tableScale: 1.5 },
  worksheet: { barSize: 16, tableScale: 0.7 },
} as const;
export type Profile = keyof typeof profiles;
export type FillMode = "filled" | "structure" | "blank";
