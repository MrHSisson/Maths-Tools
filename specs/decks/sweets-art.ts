// Pictures for the Expanding single brackets lesson (plan: specs/decks/expanding-single-brackets.md): a paper bag of sweets with a "?" on it
// (the same unknown number in every bag) and a single wrapped sweet. Flat colours, a dark outline, the same style as the blue pieces of the
// Like Terms Bridge deck. Each is a data URI for an image element.
const uri = (svg: string) => "data:image/svg+xml," + encodeURIComponent(svg);
const OUT = "#7f1d1d";

/** A striped paper bag with a crimped top and a round label ("?" for an unknown number of sweets, or a number once the bag is opened), 100 × 120. */
export const bagSvg = (label: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120">
<defs><clipPath id="b"><path d="M14 30 L86 30 L92 112 Q92 116 88 116 L12 116 Q8 116 8 112 Z"/></clipPath></defs>
<g clip-path="url(#b)"><rect x="0" y="20" width="100" height="100" fill="#ffffff"/>
${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 20 - 2}" y="20" width="10" height="100" fill="#f87171"/>`).join("")}</g>
<path d="M14 30 L86 30 L92 112 Q92 116 88 116 L12 116 Q8 116 8 112 Z" fill="none" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
<path d="M12 12 L16 4 L24 12 L32 4 L40 12 L48 4 L56 12 L64 4 L72 12 L80 4 L84 12 L86 30 L14 30 Z" fill="#fecaca" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="50" cy="76" r="22" fill="#ffffff" stroke="${OUT}" stroke-width="3"/>
<text x="50" y="88" font-family="Segoe UI,Arial,sans-serif" font-size="${label.length > 1 ? 26 : 34}" font-weight="700" fill="#1e293b" text-anchor="middle">${label}</text>
</svg>`;
export const bagWith = (label: string) => uri(bagSvg(label));
export const bagImage = bagWith("?");

/** One wrapped sweet, 90 × 56: a round orange sweet with twisted wrapper ends. */
export const sweetSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 56">
<path d="M22 28 L4 14 L8 28 L4 42 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M68 28 L86 14 L82 28 L86 42 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>
<ellipse cx="45" cy="28" rx="26" ry="23" fill="#fb923c" stroke="#b45309" stroke-width="3"/>
<path d="M30 18 Q37 10 48 11" fill="none" stroke="#fed7aa" stroke-width="4" stroke-linecap="round"/>
</svg>`;
export const sweetImage = uri(sweetSvg);
