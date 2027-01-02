// Momentum and collisions (Further Mechanics MB). Sources: specs/knowledge/reruns/MB. Draft: not yet audited.
import type { Topic } from "./types";

const topic: Topic = {
  title: "Momentum",
  more: "and collisions",
  areas: [
    {
      id: "words", title: "The words", subtitle: "Momentum, impulse, restitution",
      points: ["Momentum = mass × velocity", "Impulse: change in momentum", "e runs from 0 to 1"],
      cols: [
`. Momentum $=mv$. It has a direction. Units N s or kg m s⁻¹
. Impulse – the change in momentum
. $e$ – coefficient of restitution, $0\\le e\\le 1$
. Perfectly elastic: $e=1$
. Perfectly inelastic: $e=0$, they move together
. Coalesce – stick and move as one body
. Direct impact – moving along the same line
. Smooth – no friction
! Using speeds as if they were velocities`,
      ],
    },
    {
      id: "which-method", title: "Which method?", subtitle: "Read what you are given",
      points: ["Force and time: impulse", "Bodies meet: momentum", "e involved: add restitution"],
      cols: [],
      table: [
        [`You have`, `Use`],
        [`a constant force and a time`, `$I=Ft=mv-mu$`],
        [`a force that changes with time`, `$I=\\int F\\,\\mathrm{d}t$`],
        [`bodies that meet, join or split`, `conservation of momentum`],
        [`$e$ given or wanted, direct impact`, `momentum and restitution`],
        [`a head-on hit on a fixed wall`, `$\\text{speed after}=e\\times\\text{speed before}$`],
        [`an angled hit on a wall (A level)`, `components along and into the wall`],
      ],
      ask: "is there a force and a time, or do two things meet?",
    },
    {
      id: "impulse", title: "Momentum and impulse", subtitle: "One body, two bodies, vectors",
      points: ["I = mv − mu", "Total momentum is kept", "Works in vectors too"],
      cols: [
`# Impulse
. $I=mv-mu$
. Constant force: $I=Ft$
# Conservation (no outside force)
. $m_1u_1+m_2u_2=m_1v_1+m_2v_2$
. Joined: $m_1u_1+m_2u_2=(m_1+m_2)v$
. Splitting apart: same equation
. The two bodies get equal and opposite impulses`,
`# Vectors
. Use $\\mathbf{i}$ and $\\mathbf{j}$ in the same equations
. Speed is the magnitude: find it last
. Angled paths (A level): resolve, then conserve each direction
# Example
. 3 kg at 4 m s⁻¹ meets 2 kg at 1 m s⁻¹ head on and they coalesce
. $3(4)+2(-1)=5v$
. $v=2$ m s⁻¹, the way the 3 kg was going`,
      ],
    },
    {
      id: "changing-force", title: "A changing force", subtitle: "Integrate, or take the area",
      points: ["I = ∫F dt", "Area under the graph", "Average force = I ÷ t"],
      cols: [
`. $I=\\displaystyle\\int_{t_1}^{t_2}F\\,\\mathrm{d}t=mv-mu$
. Force–time graph: impulse = area (negative below the axis)
. Unknown constant in $F$: find it from $mv-mu$
. Average force = impulse ÷ time
+ Write the limits and $\\mathrm{d}t$
! Using $I=Ft$`,
`# Example
. $F=6t^2$ N for $0\\le t\\le 2$ on 2 kg moving at 1 m s⁻¹
. $I=\\int_0^2 6t^2\\,\\mathrm{d}t=16$ N s
. $16=2(v-1)$
. $v=9$ m s⁻¹`,
      ],
    },
    {
      id: "direct", title: "Direct collisions", subtitle: "Two equations, two speeds",
      points: ["Draw before and after", "Conserve momentum", "Use restitution"],
      cols: [
`= 1. Draw before and after, with arrows
= 2. $m_1u_1+m_2u_2=m_1v_1+m_2v_2$
= 3. $v_2-v_1=e(u_1-u_2)$
= 4. Solve together
. Speed of separation $=e\\,\\times$ speed of approach
+ Keep the signs in every velocity`,
`# Example
. 2 kg at 5 m s⁻¹ hits 3 kg at rest, $e=0.5$
. $10=2v_1+3v_2$
. $v_2-v_1=2.5$
. $v_1=0.5$ and $v_2=3$ m s⁻¹`,
      ],
    },
    {
      id: "conditions", title: "Conditions on e", subtitle: "Reversing, catching up, limits",
      points: ["A reverses: velocity < 0", "Write it in terms of e", "Keep 0 ≤ e ≤ 1"],
      cols: [
`. A reverses: its new velocity $\\lt 0$
. Same direction as before: its new velocity $>0$
. Write it in terms of $e$, solve, then keep $0\\le e\\le 1$
. “Rebounds” means $e\\ne 0$
# Another collision
. Only if they are then approaching, or the one behind is faster
# Limits on a speed or impulse
. Use the ends of the allowed range of $e$
+ Keep a strict limit strict`,
      ],
    },
    {
      id: "walls", title: "Walls and bouncing", subtitle: "One moving body",
      points: ["Speed after = eu", "Impulse = mu(1 + e)", "Heights: h, e²h, …"],
      cols: [
`. Speed after $=eu$, back the other way
. Impulse $=mu(1+e)$, away from the wall
! Conserving momentum for a ball hitting a wall
# Dropped from height $h$
. First rebound height $=e^2h$
. Heights form a geometric series
. Total distance $=\\dfrac{h(1+e^2)}{1-e^2}$`,
      ],
    },
    {
      id: "angled", title: "Angled walls", subtitle: "A level",
      points: ["Along the wall: unchanged", "Into the wall: × e", "tan β = e tan α"],
      cols: [
`. Smooth wall: along it, unchanged
. Into it: reversed and multiplied by $e$
# Angles to the wall
. $v\\cos\\beta=u\\cos\\alpha$
. $v\\sin\\beta=eu\\sin\\alpha$
. $\\tan\\beta=e\\tan\\alpha$
. Impulse $=(1+e)mu\\sin\\alpha$, at right angles to the wall
# Wall along i
. $a\\mathbf{i}+b\\mathbf{j}\\;\\to\\;a\\mathbf{i}-eb\\mathbf{j}$
. Rough wall: the along part changes too`,
      ],
    },
    {
      id: "energy", title: "Energy and checks", subtitle: "What is lost, what can go wrong",
      points: ["KE = ½mv²", "Lost unless e = 1", "Never gains energy"],
      cols: [
`. Kinetic energy $=\\tfrac12mv^2$
. Loss = total before − total after
. Direct impact: none lost only if $e=1$
. Angled impact: also needs smooth surfaces
! Conserving energy when $e\\lt 1$
! Leaving mass in grams
! Forgetting the combined mass
! Giving a negative speed`,
      ],
    },
  ],
};

export default topic;
