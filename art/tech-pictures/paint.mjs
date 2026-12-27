export const W = 600;
export const H = 408;
export const stroke = (d, width, colour) =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const fill = (d, colour, more = "") => `<path d="${d}" fill="${colour}" ${more}/>`;
let glows = 0;
export const spray = (x, y, rx, ry, colour, strength) => {
  glows += 1;
  return `<defs><radialGradient id="g${glows}"><stop offset="0" stop-color="${colour}" stop-opacity="${strength}"/><stop offset=".5" stop-color="${colour}" stop-opacity="${strength * 0.38}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#g${glows})"/>`;
};
export const oval = (x, y, rx, ry, colour, more = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${colour}" ${more}/>`;
export const chance = (seed) => {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
};
export const DEFS = `<defs>
<filter id="powder" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="4" seed="4" result="e"/><feDisplacementMap in="SourceGraphic" in2="e" scale="9" xChannelSelector="R" yChannelSelector="G" result="r"/><feGaussianBlur in="r" stdDeviation=".7" result="paint"/><feGaussianBlur in="r" stdDeviation="3" result="spread"/><feTurbulence type="fractalNoise" baseFrequency=".2 .26" numOctaves="4" seed="19"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="crumbs"/><feTurbulence type="fractalNoise" baseFrequency=".018 .03" numOctaves="3" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="patches"/><feComposite in="spread" in2="crumbs" operator="arithmetic" k2="1.150" k3="1.300" k4="-1.180" result="edge"/><feComposite in="edge" in2="patches" operator="arithmetic" k2="1" k3=".7" k4="-.35" result="rough"/><feComponentTransfer in="rough" result="mask"><feFuncA type="linear" slope="4.200" intercept="-.35"/></feComponentTransfer><feComposite in="paint" in2="mask" operator="in"/></filter>
<filter id="fine" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="4" seed="4" result="e"/><feDisplacementMap in="SourceGraphic" in2="e" scale="5" xChannelSelector="R" yChannelSelector="G" result="r"/><feGaussianBlur in="r" stdDeviation=".35" result="paint"/><feGaussianBlur in="r" stdDeviation=".9" result="spread"/><feTurbulence type="fractalNoise" baseFrequency=".2 .26" numOctaves="4" seed="19"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="crumbs"/><feTurbulence type="fractalNoise" baseFrequency=".018 .03" numOctaves="3" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="patches"/><feComposite in="spread" in2="crumbs" operator="arithmetic" k2="1.150" k3="1.300" k4="-.950" result="edge"/><feComposite in="edge" in2="patches" operator="arithmetic" k2="1" k3=".7" k4="-.35" result="rough"/><feComponentTransfer in="rough" result="mask"><feFuncA type="linear" slope="4.200" intercept="-.35"/></feComponentTransfer><feComposite in="paint" in2="mask" operator="in"/></filter>
<filter id="melt" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="spray" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
<radialGradient id="vignette" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#1a0d06" stop-opacity="0"/><stop offset="1" stop-color="#1a0d06" stop-opacity=".72"/></radialGradient>
</defs>`;

let hands = 0;
export const hand = (x, y, s, turn, colour, flip = 1) => {
  hands += 1;
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s * flip} ${s})"><mask id="h${hands}" maskUnits="userSpaceOnUse" x="-60" y="-70" width="120" height="120"><rect x="-60" y="-70" width="120" height="120" fill="#fff"/><ellipse cy="2" rx="13" ry="15"/><path d="M-9-7-15-30M-3-10-5-38M4-10 6-37M10-6 16-28M-10 6-27-7" stroke="#000" stroke-width="7.600" stroke-linecap="round"/></mask><ellipse cx="-3" cy="-12" rx="31" ry="36" fill="${colour}" filter="url(#spray)" mask="url(#h${hands})"/></g>`;
};
export const dots = (points, r, colour) =>
  points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join("");
export const pigment = (art) => `<g filter="url(#powder)">${art}</g>`;
export const BRIGHT = "#c98a2e";
let shades = 0;
export const shaded = (art, paint) => {
  shades += 1;
  return `${art}<defs><mask id="sh${shades}" style="mask-type:alpha">${art}</mask></defs><g mask="url(#sh${shades})">${paint}</g>`;
};
export const COAL = "#17100c";
export const CREAM = "#efe3c8";
export const BLOOD = "#8c2a17";
export const strokes = (list, width, colour) =>
  stroke(list.map(([x, y, dx, dy]) => `M${x} ${y}l${dx} ${dy}`).join(""), width, colour);
export const faded = (art, opacity) => `<g opacity="${opacity}">${pigment(art)}</g>`;
export const fineLines = (art) => `<g filter="url(#fine)">${art}</g>`;
