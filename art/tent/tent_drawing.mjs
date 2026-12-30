import { createRandom } from "../map/paint/random.mjs";

const WIDTH = 300;
const HEIGHT = 280;
const WHOLE_FRAME = `0 0 ${WIDTH} ${HEIGHT}`;
export const SQUARE_FRAME = "16 0 268 268";
const SEED = 5;
const STRANDS_PER_TONE = 52;

const POLE = "#b98650";
const HIDE = "#c98a3c";
const HIDE_IN_SHADE = "#94592a";
const BAND = "#7c2f1c";
const STITCH = "#f0dcb0";
const DOORWAY = "#1a0f08";

const POLES = ["M120 12 170 80", "M152 6 148 80", "M186 14 128 80"];
const OUTLINE = "M24 252 70 170 136 58 162 58 226 168 276 250 214 262 150 266 84 264Z";
const SHADED_SIDE = "M162 58 226 168 276 250 214 262 172 265 150 58Z";

const LIT_TONES = ["#b8762e", "#d4923e", "#eaa84c", "#f6b860"];
const SHADED_TONES = ["#6a3c1a", "#7c4820", "#a0622e", "#b07038"];
const LIT_SIDE = { from: 20, to: 165 };
const DARK_SIDE = { from: 165, to: 280 };

const strandsOf = (random, { from, to }) =>
  Array.from({ length: STRANDS_PER_TONE }, () => {
    const x = random.between(from, to);
    const y = random.between(50, 266);
    const aside = (x - WIDTH / 2) * 0.1;
    return `M${Math.round(x)} ${Math.round(y)}l${Math.round(aside)} ${Math.round(random.between(8, 22))}`;
  }).join("");

const stroked = (path, colour, width, more = "") =>
  `<path d="${path}" stroke="${colour}" stroke-width="${width}"${more}/>`;

const filled = (path, colour) => `<path d="${path}" fill="${colour}"/>`;

const strands = (random, tones, side) =>
  tones.map((tone, index) =>
    stroked(strandsOf(random, side), tone, 2.5 + index, ' stroke-opacity=".55"'),
  );

export const drawTent = (frame = WHOLE_FRAME) => {
  const random = createRandom(SEED);
  const parts = [
    ...POLES.map((pole) => stroked(pole, POLE, 9)),
    filled(OUTLINE, HIDE),
    filled(SHADED_SIDE, HIDE_IN_SHADE),
    '<g clip-path="url(#hides)">',
    ...strands(random, LIT_TONES, LIT_SIDE),
    ...strands(random, SHADED_TONES, DARK_SIDE),
    stroked("M62 184 150 200 236 184", BAND, 22),
    stroked("M70 165 150 180 226 165M54 204 150 221 248 204", STITCH, 5),
    "</g>",
    filled("M112 268 146 150 186 268Z", DOORWAY),
    stroked("M112 266 146 150", STITCH, 6),
  ];
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${frame}" fill="none" stroke-linecap="round" stroke-linejoin="round">`,
    `<clipPath id="hides"><path d="${OUTLINE}"/></clipPath>`,
    ...parts,
    "</svg>",
    "",
  ].join("\n");
};
