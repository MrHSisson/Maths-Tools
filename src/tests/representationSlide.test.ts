import {representationItem} from "../representations/presets";
import {it,expect} from "vitest";
import {S} from "../decks/builder";
import {slideSteps} from "../decks/SlideCanvas";
import {diagramDefaults} from "../worksheets/model";

it("creates native independent slides for all worksheet diagrams",()=>{
  for(const d of Object.values(diagramDefaults)){
    const slide=S.representation("example",d);
    const part=representationItem(d);
    expect(part.diagram).toEqual(d);
    expect(part.diagram).not.toBe(d);
    expect(part.answer.trim().length,d.kind).toBeGreaterThan(0);
    expect(slide.id).toBe("example");
    expect(slide.els.length,d.kind).toBeGreaterThan(1);
    expect(JSON.parse(JSON.stringify(slide))).toMatchObject({id:"example"});
  }
});
it("keeps line edits local and reveals the answer once",()=>{
  const line={slope:2,intercept:-1};
  const slide=S.representation("line",{kind:"axes",line});
  expect(slideSteps(slide)).toBe(1);
  const axes=slide.els.find(el=>el.kind==="axes");
  expect(axes?.line).toEqual(line);
  expect(axes?.line).not.toBe(line);
});
it("skips the two prefilled common factors for 12 and 20",()=>{
  const d={kind:"primeVenn",a:12,b:20} as const;
  expect(slideSteps(S.representation("partial",{...d,sharedGiven:true}))).toBe(slideSteps(S.representation("full",d))-2);
});
