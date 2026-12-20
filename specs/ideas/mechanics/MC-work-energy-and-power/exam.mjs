// Layer 3 · exploratory prototype. Marking rules are author proposals.
// Local authoring trial. Run with node exam.mjs 0, or use --check for all variants.
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";

function graph(i) {
  const m = 2 + i % 4, a = 2 + Math.floor(i / 4) % 4, u = 1 + Math.floor(i / 16) % 4;
  const r = m, b = 2*a, h = 2*m, work = 3*m*a, v = Math.sqrt(u*u + 4*a);
  const drive = x => h*x/a;
  assert(drive(a) > r);
  assert.equal((drive(a)+drive(b))*(b-a)/2, work);
  assert(Math.abs(0.5*m*(v*v-u*u) - (work-r*a)) < 1e-9);
  return [
    "MC1, MC3, MC5 · AS · S64 and MC-Q1",
    `A trolley of mass ${m} kg moves along a horizontal track. The drive switches on at the stated entry position. Its force for the remaining interval is read from a calibration graph with a straight line from (0 m, 0 N) to (${b} m, ${2*h} N). A constant resistance of ${r} N opposes motion. At ${a} m it enters this interval in the positive direction at ${u} m/s.`,
    ["Calculate the work done by the drive over the remaining interval.", 2, `M1 trapezium or integral over the stated interval. A1 ${work} J.`],
    [`Determine the speed at ${b} m to 3 significant figures.`, 3, `M1 subtract ${r*a} J from the drive work. M1 add net work to initial kinetic energy and invert. A1 ${v.toPrecision(3)} m/s. Allow a consistent positive energy from (a).`],
    ["Explain why the trolley speeds up throughout this interval.", 1, `E1 minimum drive ${h} N exceeds resistance throughout.`]
  ];
}

function elastic(i) {
  const l = 1 + i%4, x = (1+Math.floor(i/4)%4)/4, m = 1+Math.floor(i/16)%4;
  const k = 16*m, modulus = k*l, v = 4*x, energy = m*v*v/2, friction = energy/(l+x);
  assert.equal(modulus*x*x/(2*l),energy);
  assert(k*x > friction && energy > friction*x);
  assert(Math.abs(energy-friction*x-friction*l)<1e-9);
  return [
    "MC1, MC3, MC4, MC6 · AS · MC-A3",
    `A ${m} kg slider lies on a horizontal rail. A light elastic string connects it to a stop. Natural length is ${l} m, modulus ${modulus} N. The slider is released from rest ${l+x} m from the stop. Ignore air resistance. Treat the slider as a particle.`,
    ["Find the initial tension and stored energy.", 3, `B1 extension ${x} m. M1 apply the linear law and triangle area. A1 ${k*x} N and ${energy} J.`],
    ["On a smooth rail, find the speed at the stop.", 2, `M1 convert all stored energy to KE. A1 ${v} m/s. Follow through a positive store.`],
    ["Repeat the release on a different rail. Find the constant opposing force that brings the slider to rest exactly at the stop. Give 3 significant figures.", 2, `M1 divide initial store by full distance. A1 ${friction.toPrecision(3)} N. Follow through (a) independently of (b).`],
    ["Explain why the slider still moves after the string first becomes slack on the second rail.", 1, "E1 some kinetic energy remains because resistance has acted over only the extension at that point."]
  ];
}

function drive(i) {
  const m = 800+100*(i%4), k = 20+5*(Math.floor(i/4)%4), V = 24+4*(Math.floor(i/16)%4);
  const v = V/2, power = k*V*V, a = 3*k*v/m;
  assert.equal(power/V, k*V);
  assert(Math.abs((m*a+k*v)*v-power)<1e-8);
  return [
    "MC7 · AS · MC-A7",
    `A vehicle of mass ${m} kg travels on a straight level road. Resistance at speed v m/s is kv N. Its greatest steady speed is ${V} m/s at a power of ${power/1000} kW.`,
    ["Determine k, explaining your use of steady motion.", 3, `B1 convert to watts. M1 balance drive with resistance at steady speed. A1 k = ${k} in SI units.`],
    [`At the same power find the acceleration at ${v} m/s to 3 significant figures.`, 3, `M1 divide power by the new speed. M1 subtract the new resistance and divide by mass. A1 ${a.toPrecision(3)} m/s². Follow through k.`],
    ["Explain why this power model cannot apply from rest.", 1, "E1 a fixed positive power would require unbounded driving force as speed approaches zero."]
  ];
}

function slope(i) {
  const m = 10*(1+i%4), u = 6+2*(Math.floor(i/4)%4), mu = (1+Math.floor(i/16)%4)/8;
  const d = u*u/(2*(6+8*mu)), h = 0.6*d;
  assert(Math.abs(m*u*u/2 - m*10*h - mu*m*8*d)<1e-8);
  assert(mu*8 < 6);
  return [
    "MC1, MC2, MC3 · A-level · S100 and MC-A8",
    `A ${m} kg box is projected at ${u} m/s up a long straight incline with sin α = 0.6. The coefficient of friction is ${mu}. Use g = 10 m/s². Neglect air resistance.`,
    ["Determine the friction while the box is moving uphill.", 2, `M1 normal reaction ${8*m} N. A1 ${8*m*mu} N down the plane.`],
    ["Use work and energy to calculate the stopping distance to 3 significant figures.", 3, `M1 include gain in gravitational energy. M1 include friction over slope distance. A1 ${d.toPrecision(3)} m. Allow a consistent friction value.`],
    ["Will the box remain at rest? Justify your answer.", 2, `M1 compare limiting friction with ${6*m} N downslope. R1 gravity exceeds the limit, so it slides back.`]
  ];
}

const builders = [graph, elastic, drive, slope];
export function trial(input = 0) {
  const output = [];
  const check = input === "--check";
  const seed = Number(input);
  if (!check) assert(Number.isInteger(seed) && seed >= 0 && seed < 64, "Use an integer 0–63.");
  for (const build of builders) {
    const seen = new Set();
    for (const n of check ? Array.from({length:64}, (_,i)=>i) : [seed]) {
      const [title, stem, ...parts] = build(n);
      const marks = parts.reduce((sum, [,m]) => sum+m,0);
      for (const [,m,key] of parts) assert.equal(key.match(/\b[MABER]1\b/g)?.length,m);
      const paper = parts.map(([q,m],i)=>`(${"abcd"[i]}) ${q} [${m}]`).join("\n");
      const scheme = parts.map(([, ,key],i)=>`(${"abcd"[i]}) ${key}`).join("\n");
      assert(!/NaN|undefined|Infinity/.test(stem+paper+scheme));
      assert(!seen.has(stem+paper));
      seen.add(stem+paper);
      if (!check) output.push(title+" "+marks+" "+ "marks\n"+stem+"\n"+paper+"\n\nSuggested marking\n"+scheme+"\n");
    }
  }
  if (check) return ("Four question families × 64 variants passed numerical, uniqueness and mark-count checks.");
  return output.join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(trial(process.argv[2]));
