// Independent reference for the Game Theory tools (specs/game-theory.md §3.1): checks every cell of a pay-off matrix by brute
// force for being the least in its row and the greatest in its column. It shares no code with `analysePure` in game.ts, so CI can
// compare the two (the analogue of `referenceCpa` for Critical Path).

export interface GameReference { saddleCells: [number, number][]; stable: boolean; value?: number; }

export function referenceGame(M: number[][]): GameReference {
  const saddleCells: [number, number][] = [];
  for (let i = 0; i < M.length; i++) {
    for (let j = 0; j < M[i].length; j++) {
      const v = M[i][j];
      let leastInRow = true, greatestInCol = true;
      for (let k = 0; k < M[i].length; k++) if (M[i][k] < v) leastInRow = false;
      for (let k = 0; k < M.length; k++) if (M[k][j] > v) greatestInCol = false;
      if (leastInRow && greatestInCol) saddleCells.push([i, j]);
    }
  }
  // All saddle cells of a matrix hold the same number, so the first is the value.
  return saddleCells.length ? { saddleCells, stable: true, value: M[saddleCells[0][0]][saddleCells[0][1]] } : { saddleCells, stable: false };
}
