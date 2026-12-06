// Flavour-coloured light along the bottom of the screen, shared by the carousel and the cup builder.
// Instead of one flat oval it layers several tones of the flavour: a bright line right at the bottom,
// the main colour above it, then a deep shade that melts into black, with a darker wash rising from
// one corner and a lighter one from the other, so the colour shifts across the width as well as upwards.

type RGB = [number, number, number];

const parse = (tint: string) => tint.split(",").map(Number) as RGB;
const mixWhite = ([r, g, b]: RGB, t: number): RGB => [r + (255 - r) * t, g + (255 - g) * t, b + (255 - b) * t];
const darken = ([r, g, b]: RGB, t: number): RGB => [r * t, g * t, b * t];
const rgba = ([r, g, b]: RGB, a: number) => `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a})`;

/** The five colour stops for one flavour, from its "r,g,b" tint */
export function glowTones(tint: string) {
  const base = parse(tint);
  const light = mixWhite(base, 0.35);
  const deep = darken(base, 0.45);
  return [
    rgba(light, 0.45), // bright line at the very bottom
    rgba(base, 0.32),  // main colour
    rgba(deep, 0.22),  // deep shade fading into black
    rgba(deep, 0.4),   // darker wash from the bottom-left corner
    rgba(base, 0.18),  // lighter wash from the bottom-right corner
  ];
}

/** Builds the CSS background from the five stops returned by glowTones */
export function glowBackground([light, base, deep, cornerDeep, cornerBase]: string[]) {
  return [
    `linear-gradient(to top, ${light} 0%, ${base} 7%, ${deep} 19%, transparent 36%)`,
    `radial-gradient(70% 45% at 0% 100%, ${cornerDeep}, transparent 70%)`,
    `radial-gradient(60% 38% at 100% 100%, ${cornerBase}, transparent 70%)`,
  ].join(", ");
}
