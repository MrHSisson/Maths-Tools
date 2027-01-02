// Template: collisions along a line. One row for each moment (before, after…): spheres on a level line, each with its
// velocity arrow above, and optionally a fixed wall at the right-hand end. Labels only, never numbers: the caller formats them.
import { SPHERE_R } from "../bodies";
import type { Scene, SceneElement } from "../scene";

export interface CollisionBall {
  /** Written inside the sphere: its mass. */
  mass: string;
  /** Written below the sphere: its name. */
  name?: string;
  /** Which way it is moving: 1 right, -1 left, 0 at rest. */
  way: 1 | -1 | 0;
  /** The velocity as written over the arrow (or "at rest"). */
  speed: string;
}

export interface CollisionRow { title?: string; balls: CollisionBall[] }

export interface CollisionParams {
  rows: CollisionRow[];
  /** A fixed smooth wall at the right-hand end of every row. */
  wall?: boolean;
  alt?: string;
}

const W = 520, ROW = 172, ARROW = 84;

export function buildCollision(p: CollisionParams): Scene {
  const els: SceneElement[] = [];
  p.rows.forEach((row, r) => {
    const ground = r * ROW + 132;
    const right = p.wall ? W - 60 : W - 20;
    els.push({ type: "line", id: `track-${r}`, a: { x: 20, y: ground }, b: { x: right, y: ground }, style: "thin" });
    if (p.wall) els.push({ type: "surface", id: `wall-${r}`, kind: "wall", a: { x: right, y: ground - 100 }, b: { x: right, y: ground }, hatch: true, hatchSide: 1 });
    if (row.title) els.push({ type: "marker", id: `title-${r}`, at: { x: Math.max(58, 16 + row.title.length * 7), y: r * ROW + 22 }, name: row.title, hideDot: true, dist: 0 });
    const places = row.balls.length === 1 ? [p.wall ? right - 130 : W / 2] : p.wall ? [210, 350] : [150, 370];
    row.balls.forEach((ball, i) => {
      const x = places[i], y = ground - SPHERE_R * 2 - 24;
      els.push({ type: "body", id: `ball-${r}-${i}`, kind: "sphere", at: { x, y: ground }, label: { text: ball.mass } });
      if (ball.name) els.push({ type: "marker", id: `name-${r}-${i}`, at: { x, y: ground + 20 }, name: ball.name, hideDot: true, dist: 0 });
      if (ball.way) els.push({ type: "force", id: `v-${r}-${i}`, kind: "velocity", from: { x: x - ball.way * (ARROW / 2), y }, to: { x: x + ball.way * (ARROW / 2), y }, label: { text: ball.speed } });
      else els.push({ type: "marker", id: `rest-${r}-${i}`, at: { x, y: y - 6 }, name: ball.speed, hideDot: true, dist: 0 });
    });
  });
  return { w: W, h: p.rows.length * ROW, elements: els, alt: p.alt ?? "Spheres moving along a line, before and after." };
}
