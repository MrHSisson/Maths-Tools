// A-Level question bank shared by A-Level Vegas and A-Level Bingo: three sets of hand-authored questions (75 each, the first 25 of each being the original set).
// Fix a question here and both games get it.
// Questions use $…$ for maths (rendered by InlineMath); answers are plain KaTeX. g = 9.8 throughout.
// The numeric answers are re-derived independently in src/tests/aLevelVegas.test.ts.

export interface AlevelQuestion {
  id: string;
  set: 1 | 2 | 3;
  /** Short strand label shown to the teacher, e.g. "AS Pure". */
  topic: string;
  /** The question, with $…$ for maths. */
  q: string;
  /** The answer as KaTeX (no units: the unit is in the question). */
  a: string;
}

export const ALEVEL_SETS: { id: 1 | 2 | 3; name: string; blurb: string }[] = [
  { id: 1, name: "Set 1: AS Pure", blurb: "Algebra, coordinates, circles, trigonometry, logs, differentiation, integration, vectors" },
  { id: 2, name: "Set 2: A2 Pure", blurb: "Proof, functions, transformations, series, partial fractions, binomial expansion, radians, calculus of e^x and ln x, product / quotient / chain rule, integration techniques" },
  { id: 3, name: "Set 3: Statistics & Mechanics", blurb: "AS statistics, then projectiles, variable acceleration, moments, friction and forces" },
];

const Q = (set: 1 | 2 | 3, n: number, topic: string, q: string, a: string): AlevelQuestion =>
  ({ id: `s${set}-${String(n).padStart(2, "0")}`, set, topic, q, a });

export const QUESTIONS: AlevelQuestion[] = [
  // ── Set 1: AS Pure ─────────────────────────────────────────────────────────
  Q(1, 1, "Quadratics", "Find the discriminant of $2x^2-3x+5$.", "-31"),
  Q(1, 2, "Quadratics", "Find the positive value of $k$ for which $x^2+kx+9=0$ has equal roots.", "6"),
  Q(1, 3, "Quadratics", "Find the minimum value of $x^2+4x+11$.", "7"),
  Q(1, 4, "Logarithms", "Solve $\\log_3 x=4$.", "81"),
  Q(1, 5, "Logarithms", "Write $\\log_2 40-\\log_2 5$ as a single number.", "3"),
  Q(1, 6, "Exponentials", "Solve $3^{2x-1}=27$.", "2"),
  Q(1, 7, "Binomial expansion", "Find the coefficient of $x^3$ in the expansion of $(1+2x)^5$.", "80"),
  Q(1, 8, "Coordinate geometry", "Find the gradient of the line through $(1,-2)$ and $(3,14)$.", "8"),
  Q(1, 9, "Coordinate geometry", "Find the distance between $(-2,1)$ and $(4,9)$.", "10"),
  Q(1, 10, "Circles", "Find the radius of the circle $x^2+y^2-6x+4y=3$.", "4"),
  Q(1, 11, "Coordinate geometry", "Find the gradient of a line perpendicular to $y=\\frac23x+1$.", "-\\frac32"),
  Q(1, 12, "Differentiation", "Given $y=4x^3-\\frac6x$, find $\\frac{dy}{dx}$ when $x=1$.", "18"),
  Q(1, 13, "Differentiation", "Find the $y$-coordinate of the minimum point on $y=x^3-12x$.", "-16"),
  Q(1, 14, "Integration", "Evaluate $\\int_0^2 (3x^2+2)\\,dx$.", "12"),
  Q(1, 15, "Integration", "Evaluate $\\int_0^3 x^2\\,dx$.", "9"),
  Q(1, 16, "Trigonometry", "Write down the exact value of $\\cos150^\\circ$.", "-\\frac{\\sqrt3}{2}"),
  Q(1, 17, "Trigonometry", "Find the smallest positive solution of $\\sin2\\theta=\\frac12$, in degrees.", "15^\\circ"),
  Q(1, 18, "Trigonometry", "$\\theta$ is acute and $\\sin\\theta=\\frac35$. Find $\\tan\\theta$.", "\\frac34"),
  Q(1, 19, "Trigonometry", "Find the area, in cm$^2$, of a triangle with sides 7 cm and 8 cm and an included angle of $30^\\circ$.", "14"),
  Q(1, 20, "Vectors", "Find the magnitude of $3\\mathbf{i}-4\\mathbf{j}$.", "5"),
  Q(1, 21, "Algebra", "Find the remainder when $2x^3-5x+1$ is divided by $(x-3)$.", "40"),
  Q(1, 22, "Algebra", "$(x-3)$ is a factor of $2x^3+kx^2-7x-6$. Find $k$.", "-3"),
  Q(1, 23, "Transformations", "The point $(3,4)$ lies on $y=f(x)$. Find the image of this point on $y=f(2x)$.", "\\left(\\tfrac32,\\,4\\right)"),
  Q(1, 24, "Differentiation", "Differentiate $5e^{2x}$ with respect to $x$.", "10e^{2x}"),
  Q(1, 25, "Inequalities", "Solve $x^2-x-6<0$.", "-2<x<3"),

  // ── Set 1 extras: more variations on the same skills ───────────────────────
  Q(1, 26, "Quadratics", "Find the discriminant of $3x^2-2x+4$.", "-44"),
  Q(1, 27, "Quadratics", "Find the positive value of $k$ for which $x^2+kx+64=0$ has equal roots.", "16"),
  Q(1, 28, "Quadratics", "Find the maximum value of $15+4x-x^2$.", "19"),
  Q(1, 29, "Logarithms", "Solve $\\log_5 x=3$.", "125"),
  Q(1, 30, "Logarithms", "Write $\\log_7 98-\\log_7 14$ as a single number.", "1"),
  Q(1, 31, "Exponentials", "Solve $2^{x-3}=256$.", "11"),
  Q(1, 32, "Binomial expansion", "Find the coefficient of $x^2$ in the expansion of $(1+3x)^4$.", "54"),
  Q(1, 33, "Binomial expansion", "Find the coefficient of $x^3$ in the expansion of $(1-x)^6$.", "-20"),
  Q(1, 34, "Coordinate geometry", "Find the gradient of the line through $(-2,4)$ and $(2,-6)$.", "-\\frac52"),
  Q(1, 35, "Coordinate geometry", "Find the midpoint of the line joining $(2,-3)$ and $(8,7)$.", "(5,\\,2)"),
  Q(1, 36, "Coordinate geometry", "Find the distance between $(0,1)$ and $(8,16)$.", "17"),
  Q(1, 37, "Circles", "Write down the centre of the circle $x^2+y^2-6x+8y=0$.", "(3,\\,-4)"),
  Q(1, 38, "Coordinate geometry", "Find the gradient of a line perpendicular to $y=4x-3$.", "-\\frac14"),
  Q(1, 39, "Differentiation", "Given $y=2x^3+\\frac8x$, find $\\frac{dy}{dx}$ when $x=2$.", "22"),
  Q(1, 40, "Differentiation", "Find the $y$-coordinate of the minimum point on $y=x^3-27x$.", "-54"),
  Q(1, 41, "Integration", "Evaluate $\\int_0^4 \\sqrt{x}\\,dx$.", "\\frac{16}{3}"),
  Q(1, 42, "Integration", "Evaluate $\\int_0^5 2x\\,dx$.", "25"),
  Q(1, 43, "Trigonometry", "Write down the exact value of $\\sin120^\\circ$.", "\\frac{\\sqrt3}{2}"),
  Q(1, 44, "Trigonometry", "Find the smallest positive solution of $\\sin3\\theta=\\frac{\\sqrt3}{2}$, in degrees.", "20^\\circ"),
  Q(1, 45, "Trigonometry", "$\\theta$ is acute and $\\cos\\theta=\\frac5{13}$. Find $\\tan\\theta$.", "\\frac{12}{5}"),
  Q(1, 46, "Trigonometry", "Find the area, in cm$^2$, of a triangle with sides 9 cm and 10 cm and an included angle of $30^\\circ$.", "22.5"),
  Q(1, 47, "Vectors", "Find the magnitude of $5\\mathbf{i}+12\\mathbf{j}$.", "13"),
  Q(1, 48, "Algebra", "Find the remainder when $x^3+2x^2-5$ is divided by $(x+1)$.", "-4"),
  Q(1, 49, "Algebra", "$(x+2)$ is a factor of $x^3+kx^2-5x+6$. Find $k$.", "-2"),
  Q(1, 50, "Transformations", "The point $(2,5)$ lies on $y=f(x)$. Find the image of this point on $y=3f(x)$.", "(2,\\,15)"),
  Q(1, 51, "Differentiation", "Differentiate $4e^{3x}$ with respect to $x$.", "12e^{3x}"),
  Q(1, 52, "Inequalities", "Solve $x^2-5x+4>0$.", "x<1,\\ x>4"),
  Q(1, 53, "Quadratics", "Find the minimum value of $x^2+2x+30$.", "29"),
  Q(1, 54, "Logarithms", "Solve $\\log_2 x=7$.", "128"),
  Q(1, 55, "Integration", "Evaluate $\\int_1^3 3x^2\\,dx$.", "26"),
  Q(1, 56, "Coordinate geometry", "A line has gradient 3 and passes through $(2,5)$. Find its $y$-intercept.", "-1"),
  Q(1, 57, "Differentiation", "Given $y=x^4-8x$, find $\\frac{dy}{dx}$ when $x=2$.", "24"),
  Q(1, 58, "Trigonometry", "Write down the exact value of $\\tan60^\\circ$.", "\\sqrt3"),
  Q(1, 59, "Vectors", "$\\mathbf{a}=2\\mathbf{i}+3\\mathbf{j}$ and $\\mathbf{b}=4\\mathbf{i}-\\mathbf{j}$. Find $\\mathbf{a}+\\mathbf{b}$.", "6\\mathbf{i}+2\\mathbf{j}"),
  Q(1, 60, "Binomial expansion", "Find the coefficient of $x^3$ in the expansion of $(1+x)^7$.", "35"),
  Q(1, 61, "Quadratics", "Find the discriminant of $2x^2+x+3$.", "-23"),
  Q(1, 62, "Quadratics", "Find the positive value of $k$ for which $x^2+kx+196=0$ has equal roots.", "28"),
  Q(1, 63, "Quadratics", "Solve $x^2-7x+12=0$.", "x=3,\\ 4"),
  Q(1, 64, "Logarithms", "Solve $\\log_4 x=3$.", "64"),
  Q(1, 65, "Logarithms", "Solve $\\log_2(x+1)=5$.", "31"),
  Q(1, 66, "Exponentials", "Solve $2^x=\\frac1{32}$.", "-5"),
  Q(1, 67, "Binomial expansion", "Find the coefficient of $x^2$ in the expansion of $(1+2x)^6$.", "60"),
  Q(1, 68, "Coordinate geometry", "Find the gradient of the line through $(1,2)$ and $(5,4)$.", "\\frac12"),
  Q(1, 69, "Circles", "Write down the centre of the circle $x^2+y^2+4x-10y=1$.", "(-2,\\,5)"),
  Q(1, 70, "Differentiation", "Given $y=3x^4-2x$, find $\\frac{dy}{dx}$ when $x=2$.", "94"),
  Q(1, 71, "Differentiation", "Find the $y$-coordinate of the minimum point on $y=x^3-6x^2$.", "-32"),
  Q(1, 72, "Integration", "Evaluate $\\int_0^3 (4x+1)\\,dx$.", "21"),
  Q(1, 73, "Trigonometry", "Find the smallest positive solution of $\\cos\\theta=-\\frac12$, in degrees.", "120^\\circ"),
  Q(1, 74, "Trigonometry", "Write down the exact value of $\\sin210^\\circ$.", "-\\frac12"),
  Q(1, 75, "Vectors", "Find the magnitude of $9\\mathbf{i}+12\\mathbf{j}$.", "15"),

  // ── Set 2: A2 Pure ─────────────────────────────────────────────────────────
  Q(2, 1, "Partial fractions", "Write $\\frac{5x+1}{(x-1)(x+2)}$ in the form $\\frac{A}{x-1}+\\frac{B}{x+2}$. Find $A$ and $B$.", "A=2,\\ B=3"),
  Q(2, 2, "Differentiation", "Use the product rule to differentiate $x^2e^{3x}$.", "xe^{3x}(3x+2)"),
  Q(2, 3, "Differentiation", "Differentiate $\\ln(5x+2)$ with respect to $x$.", "\\frac{5}{5x+2}"),
  Q(2, 4, "Differentiation", "Use the quotient rule to differentiate $\\frac{x}{x+1}$.", "\\frac{1}{(x+1)^2}"),
  Q(2, 5, "Integration", "Find $\\int\\frac{2x}{x^2+4}\\,dx$.", "\\ln(x^2+4)+c"),
  Q(2, 6, "Integration", "Use integration by parts to find $\\int xe^{x}\\,dx$.", "xe^x-e^x+c"),
  Q(2, 7, "Integration", "Use the substitution $u=x^2+1$ to find $\\int 2x(x^2+1)^3\\,dx$.", "\\frac{(x^2+1)^4}{4}+c"),
  Q(2, 8, "Sequences and series", "A sequence is defined by $u_{n+1}=2u_n-3$ with $u_1=5$. Find $u_4$.", "19"),
  Q(2, 9, "Implicit differentiation", "A curve has equation $x^2+y^2=25$. Find $\\frac{dy}{dx}$ at $(3,4)$.", "-\\frac34"),
  Q(2, 10, "Binomial expansion", "Find the coefficient of $x^2$ in the expansion of $(1+2x)^{-2}$.", "12"),
  Q(2, 11, "Sequences and series", "Find the sum of the first 20 terms of the arithmetic series with first term 3 and common difference 4.", "820"),
  Q(2, 12, "Sequences and series", "Find the sum to infinity of the geometric series with first term 12 and common ratio $\\frac13$.", "18"),
  Q(2, 13, "Sequences and series", "Evaluate $\\sum_{r=1}^{10}(3r-1)$.", "155"),
  Q(2, 14, "Radians", "Find the exact length of an arc of a circle of radius 6 cm that subtends an angle of $\\frac{\\pi}{3}$ at the centre.", "2\\pi"),
  Q(2, 15, "Radians", "Find the area, in cm$^2$, of a sector of radius 6 cm and angle 0.5 radians.", "9"),
  Q(2, 16, "Transformations", "The curve $y=f(x)$ has a maximum point at $(4,7)$. Find the maximum point of $y=2f(x-1)$.", "(5,\\,14)"),
  Q(2, 17, "Functions", "$f(x)=3x-4$. Find $f^{-1}(11)$.", "5"),
  Q(2, 18, "Algebraic division", "Write $\\frac{x^2+1}{x-1}$ in the form $x+a+\\frac{b}{x-1}$. Find $a$ and $b$.", "a=1,\\ b=2"),
  Q(2, 19, "Binomial expansion", "State the values of $x$ for which the expansion of $(1+3x)^{-2}$ is valid.", "|x|<\\frac13"),
  Q(2, 20, "Functions", "$f(x)=x^2+1$ and $g(x)=2x-3$. Find $fg(3)$.", "10"),
  Q(2, 21, "Modulus", "Solve $|2x-3|=7$.", "x=5,\\ -2"),
  Q(2, 22, "Functions", "Find the range of $f(x)=x^2-4x+7$ for $x\\in\\mathbb{R}$.", "f(x)\\geq3"),
  Q(2, 23, "Integration", "Evaluate $\\int_0^1 e^{2x}\\,dx$.", "\\frac{e^2-1}{2}"),
  Q(2, 24, "Exponentials and logs", "Solve $e^{2x}=5$, giving an exact answer.", "\\frac12\\ln5"),
  Q(2, 25, "Proof", "The statement \"$n^2>2n$ for every positive integer $n$\" is false. Find the largest positive integer $n$ that is a counter-example.", "2"),

  // ── Set 2 extras ───────────────────────────────────────────────────────────
  Q(2, 26, "Partial fractions", "Write $\\frac{7x+1}{(x-1)(x+3)}$ in the form $\\frac{A}{x-1}+\\frac{B}{x+3}$. Find $A$ and $B$.", "A=2,\\ B=5"),
  Q(2, 27, "Differentiation", "Use the product rule to differentiate $x^3e^{2x}$.", "x^2e^{2x}(2x+3)"),
  Q(2, 28, "Differentiation", "Differentiate $\\ln(3x-1)$ with respect to $x$.", "\\frac{3}{3x-1}"),
  Q(2, 29, "Differentiation", "Use the quotient rule to differentiate $\\frac{x}{x+3}$.", "\\frac{3}{(x+3)^2}"),
  Q(2, 30, "Integration", "Find $\\int\\frac{3x^2}{x^3+5}\\,dx$.", "\\ln(x^3+5)+c"),
  Q(2, 31, "Integration", "Use integration by parts to find $\\int xe^{-x}\\,dx$.", "-xe^{-x}-e^{-x}+c"),
  Q(2, 32, "Integration", "Use the substitution $u=x^2+3$ to find $\\int 2x(x^2+3)^4\\,dx$.", "\\frac{(x^2+3)^5}{5}+c"),
  Q(2, 33, "Sequences and series", "A sequence is defined by $u_{n+1}=3u_n-2$ with $u_1=2$. Find $u_4$.", "28"),
  Q(2, 34, "Implicit differentiation", "A curve has equation $x^2+y^2=100$. Find $\\frac{dy}{dx}$ at $(8,6)$.", "-\\frac43"),
  Q(2, 35, "Binomial expansion", "Find the coefficient of $x^2$ in the expansion of $(1+3x)^{-2}$.", "27"),
  Q(2, 36, "Sequences and series", "Find the sum of the first 15 terms of the arithmetic series with first term 5 and common difference 3.", "390"),
  Q(2, 37, "Sequences and series", "Find the sum to infinity of the geometric series with first term 20 and common ratio $\\frac15$.", "25"),
  Q(2, 38, "Sequences and series", "Evaluate $\\sum_{r=1}^{8}(2r+3)$.", "96"),
  Q(2, 39, "Radians", "Find the exact length of an arc of a circle of radius 9 cm that subtends an angle of $\\frac{\\pi}{6}$ at the centre.", "\\frac{3\\pi}{2}"),
  Q(2, 40, "Radians", "Find the area, in cm$^2$, of a sector of radius 8 cm and angle 0.75 radians.", "24"),
  Q(2, 41, "Transformations", "The curve $y=f(x)$ has a maximum point at $(3,5)$. Find the maximum point of $y=3f(x+2)$.", "(1,\\,15)"),
  Q(2, 42, "Functions", "$f(x)=2x+5$. Find $f^{-1}(13)$.", "4"),
  Q(2, 43, "Algebraic division", "Write $\\frac{x^2+4}{x-2}$ in the form $x+a+\\frac{b}{x-2}$. Find $a$ and $b$.", "a=2,\\ b=8"),
  Q(2, 44, "Binomial expansion", "State the values of $x$ for which the expansion of $(1-2x)^{-3}$ is valid.", "|x|<\\frac12"),
  Q(2, 45, "Functions", "$f(x)=x^2-1$ and $g(x)=3x+2$. Find $fg(2)$.", "63"),
  Q(2, 46, "Modulus", "Solve $|3x-1|=8$.", "x=3,\\ -\\frac73"),
  Q(2, 47, "Functions", "Find the range of $f(x)=x^2+6x+2$ for $x\\in\\mathbb{R}$.", "f(x)\\geq-7"),
  Q(2, 48, "Integration", "Evaluate $\\int_0^1 e^{3x}\\,dx$.", "\\frac{e^3-1}{3}"),
  Q(2, 49, "Exponentials and logs", "Solve $e^{3x}=7$, giving an exact answer.", "\\frac13\\ln7"),
  Q(2, 50, "Proof", "The statement \"$n^2<3n$ for every positive integer $n$\" is false. Find the smallest positive integer $n$ that is a counter-example.", "3"),
  Q(2, 51, "Differentiation", "Differentiate $e^{x^2}$ with respect to $x$.", "2xe^{x^2}"),
  Q(2, 52, "Sequences and series", "Find the 12th term of the arithmetic sequence $4,\\ 9,\\ 14,\\ \\dots$", "59"),
  Q(2, 53, "Differentiation", "Differentiate $(3x+1)^4$ with respect to $x$.", "12(3x+1)^3"),
  Q(2, 54, "Integration", "Find $\\int e^{4x}\\,dx$.", "\\frac14e^{4x}+c"),
  Q(2, 55, "Sequences and series", "Find the sum of the first 10 terms of the geometric series with first term 3 and common ratio 2.", "3069"),
  Q(2, 56, "Binomial expansion", "Find the coefficient of $x^2$ in the expansion of $(1-4x)^{-1}$.", "16"),
  Q(2, 57, "Radians", "Write $150^\\circ$ in radians, in terms of $\\pi$.", "\\frac{5\\pi}{6}"),
  Q(2, 58, "Functions", "$f(x)=x^2+3$ and $g(x)=2x-1$. Find $gf(1)$.", "7"),
  Q(2, 59, "Modulus", "Solve $|x-4|=3$.", "x=1,\\ 7"),
  Q(2, 60, "Exponentials and logs", "Solve $\\ln x=2$, giving an exact answer.", "e^2"),
  Q(2, 61, "Partial fractions", "Write $\\frac{3x+7}{(x+1)(x+3)}$ in the form $\\frac{A}{x+1}+\\frac{B}{x+3}$. Find $A$ and $B$.", "A=2,\\ B=1"),
  Q(2, 62, "Partial fractions", "Write $\\frac{5x-4}{(x-1)(x-2)}$ in the form $\\frac{A}{x-1}+\\frac{B}{x-2}$. Find $A$ and $B$.", "A=-1,\\ B=6"),
  Q(2, 63, "Algebraic division", "Write $\\frac{x^2+6}{x-3}$ in the form $x+a+\\frac{b}{x-3}$. Find $a$ and $b$.", "a=3,\\ b=15"),
  Q(2, 64, "Differentiation", "Find the gradient of $y=x^2e^x$ at $x=1$.", "3e"),
  Q(2, 65, "Differentiation", "Find the gradient of $y=\\sqrt{2x+1}$ at $x=4$.", "\\frac13"),
  Q(2, 66, "Integration", "Evaluate $\\int_0^{\\ln2}e^{x}\\,dx$.", "1"),
  Q(2, 67, "Integration", "Find $\\int\\frac{1}{2x+1}\\,dx$.", "\\frac12\\ln|2x+1|+c"),
  Q(2, 68, "Sequences and series", "Find the sum of the first 12 terms of the arithmetic series with first term 2 and common difference 3.", "222"),
  Q(2, 69, "Sequences and series", "Find the 8th term of the geometric sequence $3,\\ 6,\\ 12,\\ \\dots$", "384"),
  Q(2, 70, "Sequences and series", "Evaluate $\\sum_{r=1}^{12}(4r-3)$.", "276"),
  Q(2, 71, "Binomial expansion", "Find the coefficient of $x^3$ in the expansion of $(1+x)^{-2}$.", "-4"),
  Q(2, 72, "Radians", "Find the area, in cm$^2$, of a sector of radius 10 cm and angle $\\frac{\\pi}{5}$ radians.", "10\\pi"),
  Q(2, 73, "Transformations", "The curve $y=f(x)$ has a maximum point at $(2,6)$. Find the maximum point of $y=f(2x)$.", "(1,\\,6)"),
  Q(2, 74, "Functions", "$f(x)=2x-7$. Find $f^{-1}(5)$.", "6"),
  Q(2, 75, "Modulus", "Solve $|2x+1|=9$.", "x=4,\\ -5"),

  // ── Set 3: Statistics (AS) and Mechanics (A2) ──────────────────────────────
  Q(3, 1, "Statistics: data", "Find the standard deviation of the data 2, 4, 6, 8, 10 (treat it as the whole population).", "2\\sqrt2"),
  Q(3, 2, "Statistics: data", "A data set has lower quartile 12 and upper quartile 20. Find the upper boundary for outliers, using $Q_3+1.5\\times IQR$.", "32"),
  Q(3, 3, "Statistics: probability", "$A$ and $B$ are independent, $P(A)=0.4$ and $P(B)=0.5$. Find $P(A\\cup B)$.", "0.7"),
  Q(3, 4, "Statistics: probability", "$P(A\\cap B)=0.12$ and $P(B)=0.3$. Find $P(A\\mid B)$.", "0.4"),
  Q(3, 5, "Statistics: binomial", "$X\\sim B(10,0.3)$. Find $P(X=2)$ to 4 decimal places.", "0.2335"),
  Q(3, 6, "Statistics: binomial", "$X\\sim B(40,0.15)$. Find $E(X)$.", "6"),
  Q(3, 7, "Statistics: binomial", "$X\\sim B(40,0.15)$. Find $\\mathrm{Var}(X)$.", "5.1"),
  Q(3, 8, "Statistics: binomial", "A fair coin is tossed 3 times. Find the probability of exactly 2 heads.", "0.375"),
  Q(3, 9, "Statistics: data", "The coded data $y=\\frac{x-20}{5}$ has mean 6. Find the mean of $x$.", "50"),
  Q(3, 10, "Statistics: probability", "The probability of rain is 0.3. If it rains, the bus is late with probability 0.4; if not, with probability 0.1. Find $P(\\text{late})$.", "0.19"),
  Q(3, 11, "Mechanics: kinematics", "A particle has $u=5$ m s$^{-1}$ and $a=2$ m s$^{-2}$. Find the distance travelled, in metres, in 4 seconds.", "36"),
  Q(3, 12, "Mechanics: projectiles", "A ball is thrown vertically upwards at 14.7 m s$^{-1}$. Find the time, in seconds, until it returns to its starting point.", "3"),
  Q(3, 13, "Mechanics: projectiles", "A projectile has an initial vertical speed of 14 m s$^{-1}$. Find the maximum height, in metres, above its starting point.", "10"),
  Q(3, 14, "Mechanics: projectiles", "A ball is projected at 21 m s$^{-1}$ at $45^\\circ$ above the horizontal over level ground. Find its range, in metres.", "45"),
  Q(3, 15, "Mechanics: variable acceleration", "A particle has velocity $v=3t^2-4t$ m s$^{-1}$. Find its acceleration, in m s$^{-2}$, when $t=2$.", "8"),
  Q(3, 16, "Mechanics: variable acceleration", "A particle has displacement $s=t^3-6t^2$ metres. Find the non-zero time, in seconds, at which it is instantaneously at rest.", "4"),
  Q(3, 17, "Mechanics: variable acceleration", "A particle has acceleration $a=6t$ m s$^{-2}$ and $v=2$ m s$^{-1}$ when $t=0$. Find $v$ when $t=2$.", "14"),
  Q(3, 18, "Mechanics: friction", "A 5 kg block on a rough horizontal surface is on the point of sliding when pushed by a horizontal force of 14.7 N. Find the coefficient of friction.", "0.3"),
  Q(3, 19, "Mechanics: forces", "Find the acceleration, in m s$^{-2}$, of a particle sliding down a smooth plane inclined at $30^\\circ$ to the horizontal.", "4.9"),
  Q(3, 20, "Mechanics: moments", "A uniform rod $AB$ of length 4 m and weight 60 N rests on supports at $A$ and $B$. A 40 N weight is placed 1 m from $A$. Find the reaction, in newtons, at $B$.", "40"),
  Q(3, 21, "Mechanics: connected particles", "Particles of mass 3 kg and 5 kg hang on either side of a smooth pulley, joined by a light string. Find the acceleration, in m s$^{-2}$, of the system.", "2.45"),
  Q(3, 22, "Mechanics: forces", "A particle is in equilibrium under forces $(3\\mathbf{i}+2\\mathbf{j})$ N, $(-\\mathbf{i}+5\\mathbf{j})$ N and $\\mathbf{F}$. Find $\\mathbf{F}$.", "-2\\mathbf{i}-7\\mathbf{j}"),
  Q(3, 23, "Mechanics: vectors", "A particle has position $\\mathbf{r}=t^3\\mathbf{i}+2t\\mathbf{j}$ metres. Find its velocity when $t=2$.", "12\\mathbf{i}+2\\mathbf{j}"),
  Q(3, 24, "Mechanics: projectiles", "A ball is projected at 25 m s$^{-1}$ at an angle $\\alpha$ with $\\tan\\alpha=\\frac34$. Find its horizontal speed, in m s$^{-1}$.", "20"),
  Q(3, 25, "Mechanics: friction", "A particle is on the point of slipping down a rough plane inclined at $30^\\circ$ to the horizontal. Find the coefficient of friction.", "\\frac{1}{\\sqrt3}"),

  // ── Set 3 extras ───────────────────────────────────────────────────────────
  Q(3, 26, "Statistics: data", "Find the standard deviation of the data 3, 6, 9, 12, 15 (treat it as the whole population).", "3\\sqrt2"),
  Q(3, 27, "Statistics: data", "A data set has lower quartile 14 and upper quartile 26. Find the lower boundary for outliers, using $Q_1-1.5\\times IQR$.", "-4"),
  Q(3, 28, "Statistics: probability", "$A$ and $B$ are independent, $P(A)=0.3$ and $P(B)=0.6$. Find $P(A\\cup B)$.", "0.72"),
  Q(3, 29, "Statistics: probability", "$P(A\\cap B)=0.21$ and $P(B)=0.6$. Find $P(A\\mid B)$.", "0.35"),
  Q(3, 30, "Statistics: binomial", "$X\\sim B(10,0.2)$. Find $P(X=3)$ to 4 decimal places.", "0.2013"),
  Q(3, 31, "Statistics: binomial", "$X\\sim B(60,0.25)$. Find $E(X)$.", "15"),
  Q(3, 32, "Statistics: binomial", "$X\\sim B(60,0.25)$. Find $\\mathrm{Var}(X)$.", "11.25"),
  Q(3, 33, "Statistics: binomial", "A fair coin is tossed 4 times. Find the probability of exactly 3 heads.", "0.25"),
  Q(3, 34, "Statistics: data", "The coded data $y=\\frac{x-10}{4}$ has mean 5. Find the mean of $x$.", "30"),
  Q(3, 35, "Statistics: probability", "The probability of rain is 0.4. If it rains, the bus is late with probability 0.5; if not, with probability 0.2. Find $P(\\text{late})$.", "0.32"),
  Q(3, 36, "Statistics: binomial", "$X\\sim B(5,0.4)$. Find $P(X\\leq1)$ to 4 decimal places.", "0.3370"),
  Q(3, 37, "Mechanics: kinematics", "A particle has $u=3$ m s$^{-1}$ and $a=4$ m s$^{-2}$. Find the distance travelled, in metres, in 5 seconds.", "65"),
  Q(3, 38, "Mechanics: projectiles", "A ball is thrown vertically upwards at 24.5 m s$^{-1}$. Find the time, in seconds, until it returns to its starting point.", "5"),
  Q(3, 39, "Mechanics: projectiles", "A projectile has an initial vertical speed of 21 m s$^{-1}$. Find the maximum height, in metres, above its starting point.", "22.5"),
  Q(3, 40, "Mechanics: projectiles", "A ball is projected at 28 m s$^{-1}$ at $45^\\circ$ above the horizontal over level ground. Find its range, in metres.", "80"),
  Q(3, 41, "Mechanics: variable acceleration", "A particle has velocity $v=t^3-5t$ m s$^{-1}$. Find its acceleration, in m s$^{-2}$, when $t=2$.", "7"),
  Q(3, 42, "Mechanics: variable acceleration", "A particle has displacement $s=t^3-3t^2$ metres. Find the non-zero time, in seconds, at which it is instantaneously at rest.", "2"),
  Q(3, 43, "Mechanics: variable acceleration", "A particle has acceleration $a=4t$ m s$^{-2}$ and $v=3$ m s$^{-1}$ when $t=0$. Find $v$ when $t=3$.", "21"),
  Q(3, 44, "Mechanics: friction", "A 10 kg block on a rough horizontal surface is on the point of sliding when pushed by a horizontal force of 49 N. Find the coefficient of friction.", "0.5"),
  Q(3, 45, "Mechanics: forces", "Find the acceleration, in m s$^{-2}$, of a particle sliding down a smooth plane inclined at an angle $\\theta$ to the horizontal, where $\\sin\\theta=\\frac35$.", "5.88"),
  Q(3, 46, "Mechanics: moments", "A uniform rod $AB$ of length 5 m and weight 50 N rests on supports at $A$ and $B$. A 30 N weight is placed 1 m from $A$. Find the reaction, in newtons, at $B$.", "31"),
  Q(3, 47, "Mechanics: connected particles", "Particles of mass 4 kg and 6 kg hang on either side of a smooth pulley, joined by a light string. Find the acceleration, in m s$^{-2}$, of the system.", "1.96"),
  Q(3, 48, "Mechanics: forces", "A particle is in equilibrium under forces $(4\\mathbf{i}-3\\mathbf{j})$ N, $(2\\mathbf{i}+7\\mathbf{j})$ N and $\\mathbf{F}$. Find $\\mathbf{F}$.", "-6\\mathbf{i}-4\\mathbf{j}"),
  Q(3, 49, "Mechanics: vectors", "A particle has position $\\mathbf{r}=t^2\\mathbf{i}+4t^3\\mathbf{j}$ metres. Find its velocity when $t=1$.", "2\\mathbf{i}+12\\mathbf{j}"),
  Q(3, 50, "Mechanics: projectiles", "A ball is projected at 26 m s$^{-1}$ at an angle $\\alpha$ with $\\tan\\alpha=\\frac5{12}$. Find its horizontal speed, in m s$^{-1}$.", "24"),
  Q(3, 51, "Mechanics: friction", "A particle is on the point of slipping down a rough plane inclined at $60^\\circ$ to the horizontal. Find the coefficient of friction.", "\\sqrt3"),
  Q(3, 52, "Mechanics: kinematics", "A particle's speed changes uniformly from 20 m s$^{-1}$ to 8 m s$^{-1}$ in 4 seconds. Find its acceleration, in m s$^{-2}$.", "-3"),
  Q(3, 53, "Statistics: probability", "$A$ and $B$ are independent, $P(A)=0.7$ and $P(B)=0.2$. Find $P(A\\cap B)$.", "0.14"),
  Q(3, 54, "Statistics: binomial", "$X\\sim B(45,0.2)$. Find $E(X)$.", "9"),
  Q(3, 55, "Statistics: binomial", "$X\\sim B(45,0.2)$. Find $\\mathrm{Var}(X)$.", "7.2"),
  Q(3, 56, "Statistics: data", "The coded data $y=\\frac{x-5}{2}$ has mean 4. Find the mean of $x$.", "13"),
  Q(3, 57, "Mechanics: kinematics", "A particle has $u=4$ m s$^{-1}$ and $a=2.5$ m s$^{-2}$. Find its speed, in m s$^{-1}$, after 6 seconds.", "19"),
  Q(3, 58, "Mechanics: projectiles", "A ball is thrown vertically upwards at 53.9 m s$^{-1}$. Find the time, in seconds, until it returns to its starting point.", "11"),
  Q(3, 59, "Mechanics: forces", "A resultant force of 10 N acts on a particle of mass 4 kg. Find its acceleration, in m s$^{-2}$.", "2.5"),
  Q(3, 60, "Mechanics: forces", "Find the normal reaction, in newtons, on a 5 kg block at rest on a smooth horizontal surface.", "49"),
  Q(3, 61, "Statistics: data", "A data set has lower quartile 8 and upper quartile 20. Find the upper boundary for outliers, using $Q_3+1.5\\times IQR$.", "38"),
  Q(3, 62, "Statistics: probability", "$A$ and $B$ are independent, $P(A)=0.5$ and $P(B)=0.8$. Find $P(A\\cup B)$.", "0.9"),
  Q(3, 63, "Statistics: probability", "$P(A\\cap B)=0.45$ and $P(B)=0.75$. Find $P(A\\mid B)$.", "0.6"),
  Q(3, 64, "Statistics: binomial", "$X\\sim B(5,0.2)$. Find $P(X=2)$ to 4 decimal places.", "0.2048"),
  Q(3, 65, "Statistics: binomial", "$X\\sim B(12,0.1)$. Find $P(X=0)$ to 4 decimal places.", "0.2824"),
  Q(3, 66, "Statistics: binomial", "$X\\sim B(72,0.25)$. Find $E(X)$.", "18"),
  Q(3, 67, "Statistics: binomial", "$X\\sim B(72,0.25)$. Find $\\mathrm{Var}(X)$.", "13.5"),
  Q(3, 68, "Statistics: data", "The coded data $y=\\frac{x-6}{3}$ has mean 7. Find the mean of $x$.", "27"),
  Q(3, 69, "Mechanics: kinematics", "A particle has $u=6$ m s$^{-1}$ and $a=2$ m s$^{-2}$. Find the distance travelled, in metres, in 5 seconds.", "55"),
  Q(3, 70, "Mechanics: projectiles", "A projectile has an initial vertical speed of 35 m s$^{-1}$. Find the maximum height, in metres, above its starting point.", "62.5"),
  Q(3, 71, "Mechanics: projectiles", "A ball is projected at 35 m s$^{-1}$ at $45^\\circ$ above the horizontal over level ground. Find its range, in metres.", "125"),
  Q(3, 72, "Mechanics: variable acceleration", "A particle has velocity $v=4t^2-t$ m s$^{-1}$. Find its acceleration, in m s$^{-2}$, when $t=3$.", "23"),
  Q(3, 73, "Mechanics: variable acceleration", "A particle has displacement $s=t^3+t^2$ metres. Find its velocity, in m s$^{-1}$, when $t=2$.", "16"),
  Q(3, 74, "Mechanics: friction", "A 5 kg block on a rough horizontal surface is on the point of sliding when pushed by a horizontal force of 36.75 N. Find the coefficient of friction.", "0.75"),
  Q(3, 75, "Mechanics: moments", "A uniform rod $AB$ of length 8 m and weight 100 N rests on supports at $A$ and $B$. A 40 N weight is placed 2 m from $A$. Find the reaction, in newtons, at $B$.", "60"),
];

export const questionsInSet = (set: 1 | 2 | 3): AlevelQuestion[] => QUESTIONS.filter(q => q.set === set);

export type Rng = () => number;
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: readonly T[], rng: Rng): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** AS or A2: Set 1 is AS, Set 2 is A2; in Set 3 the statistics is AS and the mechanics is A2. */
export type Level = "AS" | "A2";
export const levelOf = (q: AlevelQuestion): Level =>
  q.set === 1 ? "AS" : q.set === 2 ? "A2" : q.topic.startsWith("Statistics") ? "AS" : "A2";

export type VegasQuestion = AlevelQuestion;
export type BingoQuestion = AlevelQuestion;
