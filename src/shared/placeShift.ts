// Signed power denotes the movement of the digits. Keep input as text so
// authored zeros survive and the answer never contains floating-point noise.
export type PlaceShift = {value:string;power:number};
export function validShift({value,power}:PlaceShift):boolean {
  return typeof value==="string" && /^(0|[1-9]\d{0,3})(\.\d{1,3})?$/.test(value)
    && Number.isInteger(power) && power!==0 && Math.abs(power)<=3;
}

export function shiftResult(model:PlaceShift) {
  if(!validShift(model)) throw Error("Use up to four whole and three decimal digits, and a power of ±1, ±2 or ±3.");
  const {value,power}=model;
  const [whole,fraction=""]=value.split(".");
  const digits="000"+whole+fraction+"000";
  const point=3+whole.length+power;
  const integer=digits.slice(0,point).replace(/^0+(?=\d)/,"");
  const decimal=digits.slice(point).replace(/0+$/,"");
  const answer=integer+(decimal?"."+decimal:"");
  const expression=value+(power>0?" × ":" ÷ ")+10**Math.abs(power);
  return {answer,expression};
}
