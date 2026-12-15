// One directed jump. Bounds keep all integer labels legible at classroom and A4 sizes.
export function validIntegerJump(start:number,change:number) {
  return Number.isInteger(start) && Math.abs(start)<=20 && Number.isInteger(change) && Math.abs(change)<=12;
}
export function integerJump(start:number,change:number) {
  if (!validIntegerJump(start,change)) throw new Error("Use an integer start from −20 to 20 and a change from −12 to 12.");
  return {from:start,to:start+change};
}
