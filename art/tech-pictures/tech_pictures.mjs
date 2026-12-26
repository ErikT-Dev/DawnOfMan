import { chromium } from "@playwright/test";
import { join } from "node:path";

const [folder, only = ""] = process.argv.slice(2);
const W = 600;
const H = 408;
const stroke = (d, width, colour) =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = (d, colour, more = "") => `<path d="${d}" fill="${colour}" ${more}/>`;
let glows = 0;
const glow = (x, y, rx, ry, colour, strength) => {
  glows += 1;
  return `<defs><radialGradient id="g${glows}"><stop offset="0" stop-color="${colour}" stop-opacity="${strength}"/><stop offset=".5" stop-color="${colour}" stop-opacity="${strength * 0.38}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#g${glows})"/>`;
};
const oval = (x, y, rx, ry, colour, more = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${colour}" ${more}/>`;
const chance = (seed) => {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
};

const STAG_BODY =
  "M285 200C296 176 340 170 380 178 420 184 455 170 472 194 482 214 472 240 455 250 420 262 372 256 335 262 303 264 282 240 285 200ZM287 222C282 184 268 156 256 136L282 114C300 140 322 164 350 178ZM262 107C276 102 291 111 287 127 281 139 262 138 248 146 236 153 225 151 225 143 228 133 246 119 262 107ZM283 113C294 101 308 100 314 105 308 116 295 121 285 121ZM470 192C482 190 490 200 488 214 480 212 474 206 470 200Z";
const stagLimbs = (colour) =>
  stroke("M308 240 305 292", 17, colour) +
  stroke("M305 292 309 350", 10, colour) +
  stroke("M330 246 318 290", 16, colour) +
  stroke("M318 290 288 312 292 330", 9, colour) +
  stroke("M446 232C452 262 436 276 440 296", 20, colour) +
  stroke("M440 296 434 350", 10, colour) +
  stroke("M462 222C478 256 464 276 474 298", 18, colour) +
  stroke("M474 298 472 350", 9, colour);
const stagAntlers = (colour, width) =>
  stroke(
    "M270 108C258 88 262 58 236 32M262 84C250 82 240 78 230 66M260 62C268 54 274 44 274 30M250 46C240 46 230 42 222 34M279 107C294 86 296 66 326 46M290 86C302 88 314 84 324 74M299 70C296 58 298 46 304 34M312 56C324 56 336 50 342 40",
    width,
    colour,
  );
const flame = (x, y, s, outer, middle, inner) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${fill("M0 0C-34 0-44-24-34-46-28-60-26-66-28-80-14-72-10-62-9-52-4-70 4-92-4-120 22-102 26-74 24-58 30-64 32-72 31-80 46-58 44-34 36-18 28-4 14 0 0 0Z", outer)}${fill("M1 0C-20 0-27-16-20-32-14-44-10-48-9-60 2-50 5-42 4-34 10-42 12-54 10-66 26-48 28-22 20-10 14-2 8 0 1 0Z", middle)}${fill("M2 0C-9 0-13-10-8-19-4-26-1-30 0-38 10-28 14-14 10-6 8-1 6 0 2 0Z", inner)}</g>`;

const defs = `<defs>






<filter id="powder" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="4" seed="4" result="e"/><feDisplacementMap in="SourceGraphic" in2="e" scale="9" xChannelSelector="R" yChannelSelector="G" result="r"/><feGaussianBlur in="r" stdDeviation=".7" result="paint"/><feGaussianBlur in="r" stdDeviation="3" result="spread"/><feTurbulence type="fractalNoise" baseFrequency=".2 .26" numOctaves="4" seed="19"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="crumbs"/><feTurbulence type="fractalNoise" baseFrequency=".018 .03" numOctaves="3" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="patches"/><feComposite in="spread" in2="crumbs" operator="arithmetic" k2="1.150" k3="1.300" k4="-1.180" result="edge"/><feComposite in="edge" in2="patches" operator="arithmetic" k2="1" k3=".7" k4="-.35" result="rough"/><feComponentTransfer in="rough" result="mask"><feFuncA type="linear" slope="4.200" intercept="-.35"/></feComponentTransfer><feComposite in="paint" in2="mask" operator="in"/></filter>
<filter id="fine" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="4" seed="4" result="e"/><feDisplacementMap in="SourceGraphic" in2="e" scale="5" xChannelSelector="R" yChannelSelector="G" result="r"/><feGaussianBlur in="r" stdDeviation=".35" result="paint"/><feGaussianBlur in="r" stdDeviation=".9" result="spread"/><feTurbulence type="fractalNoise" baseFrequency=".2 .26" numOctaves="4" seed="19"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="crumbs"/><feTurbulence type="fractalNoise" baseFrequency=".018 .03" numOctaves="3" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0" result="patches"/><feComposite in="spread" in2="crumbs" operator="arithmetic" k2="1.150" k3="1.300" k4="-.950" result="edge"/><feComposite in="edge" in2="patches" operator="arithmetic" k2="1" k3=".7" k4="-.35" result="rough"/><feComponentTransfer in="rough" result="mask"><feFuncA type="linear" slope="4.200" intercept="-.35"/></feComponentTransfer><feComposite in="paint" in2="mask" operator="in"/></filter>
<filter id="melt" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="spray" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
<radialGradient id="vignette" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#1a0d06" stop-opacity="0"/><stop offset="1" stop-color="#1a0d06" stop-opacity=".72"/></radialGradient>
</defs>`;

let hands = 0;
const hand = (x, y, s, turn, colour, flip = 1) => {
  hands += 1;
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s * flip} ${s})"><mask id="h${hands}" maskUnits="userSpaceOnUse" x="-60" y="-70" width="120" height="120"><rect x="-60" y="-70" width="120" height="120" fill="#fff"/><ellipse cy="2" rx="13" ry="15"/><path d="M-9-7-15-30M-3-10-5-38M4-10 6-37M10-6 16-28M-10 6-27-7" stroke="#000" stroke-width="7.600" stroke-linecap="round"/></mask><ellipse cx="-3" cy="-12" rx="31" ry="36" fill="${colour}" filter="url(#spray)" mask="url(#h${hands})"/></g>`;
};
const dots = (points, r, colour) =>
  points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join("");
const wall = (id, light, seed, art) =>
  `<defs><filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".010 .015" numOctaves="6" seed="${seed}" result="n"/><feDiffuseLighting in="n" surfaceScale="12" diffuseConstant="1.120" lighting-color="${light}"><feDistantLight azimuth="235" elevation="54"/></feDiffuseLighting></filter></defs><rect width="${W}" height="${H}" filter="url(#${id})"/>${art}<defs><filter id="${id}relief" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".010 .015" numOctaves="6" seed="${seed}" result="n"/><feDiffuseLighting in="n" surfaceScale="15" diffuseConstant="1.220" lighting-color="#fff"><feDistantLight azimuth="235" elevation="54"/></feDiffuseLighting></filter></defs><rect width="${W}" height="${H}" filter="url(#${id}relief)" opacity=".75" style="mix-blend-mode:multiply"/><rect width="${W}" height="${H}" fill="url(#vignette)" opacity=".75"/>`;
const pigment = (art) => `<g filter="url(#powder)">${art}</g>`;
const stone = (x, y, rx, ry, dark, light) =>
  shaded(oval(x, y, rx, ry, dark), spray(x - rx * 0.3, y - ry * 0.5, rx, ry, light, 0.9));
const blaze = (x, y, size) =>
  shaded(
    flame(x, y, size, BLOOD, BLOOD, BLOOD),
    `<g filter="url(#melt)">${flame(x, y, size, BLOOD, BRIGHT, "#f0e0bd")}</g>`,
  );
const spray = (x, y, rx, ry, colour, strength) => glow(x, y, rx, ry, colour, strength);
const BRIGHT = "#c98a2e";
let shades = 0;
const shaded = (art, paint) => {
  shades += 1;
  return `${art}<defs><mask id="sh${shades}" style="mask-type:alpha">${art}</mask></defs><g mask="url(#sh${shades})">${paint}</g>`;
};
const COAL = "#17100c";
const CREAM = "#efe3c8";
const BLOOD = "#8c2a17";
const strokes = (list, width, colour) =>
  stroke(list.map(([x, y, dx, dy]) => `M${x} ${y}l${dx} ${dy}`).join(""), width, colour);
const tufts = (seed, count, x, y, w, h, dx, dy) => {
  const next = chance(seed);
  return Array.from({ length: count }, () => [
    x + next() * w,
    y + next() * h,
    dx * (0.6 + next() * 0.8),
    dy * (0.6 + next() * 0.8),
  ]);
};
const AUROCHS =
  "M-33-3C-22-11-6-14 13-12 20-11 25-13 29-17L35-14 38-6 32 0C29 6 25 11 18 14 3 18-14 18-28 15-34 12-38 4-33-3Z";
const aurochs = (x, y, size, colour) =>
  `<g transform="translate(${x} ${y}) scale(${size} ${Math.abs(size)})">${stroke("M-22 9-26 29M-11 12-10 30M9 12 7 30M20 8 25 27M-35-2C-39 1-41 6-40 11M30-16C31-22 35-27 40-28M35-13C38-17 42-18 46-16", 5, colour)}${fill(AUROCHS, colour)}</g>`;
const faded = (art, opacity) => `<g opacity="${opacity}">${pigment(art)}</g>`;
const smallPerson = (x, y, size, colour, bend = 0) =>
  `<g transform="translate(${x} ${y}) scale(${size})"><circle cx="${bend * 9}" cy="${-42 + Math.abs(bend) * 5}" r="7.500" fill="${colour}"/>${fill("M-7-32C-2-37 7-36 9-31L10 2-10 2Z", colour)}${stroke("M-6 0-8 22M6 0 8 22M-6-28-12-10M8-28 13-10", 5, colour)}</g>`;
const ground = (y, colour) =>
  stroke(`M12 ${y}C120 ${y - 7} 210 ${y + 7} 320 ${y}S510 ${y - 6} 590 ${y + 2}`, 6, colour);
const handPrint = (x, y, s, turn, colour) => hand(x, y, s, turn, colour);

const fineLines = (art) => `<g filter="url(#fine)">${art}</g>`;
const fur = (seed, count, x, y, w, h, dx, dy, width, colours) =>
  colours
    .map((colour, k) => strokes(tufts(seed + k * 17, count, x, y, w, h, dx, dy), width, colour))
    .join("");
const stagAt = (x, y, size, colour, flip = 1) =>
  `<g transform="translate(${x} ${y}) scale(${size * flip} ${size})"><g transform="translate(-370 -190)">${fill(STAG_BODY, colour)}${stagLimbs(colour)}${stagAntlers(colour, 10)}</g></g>`;
const BISON =
  "M-60 4C-58-14-44-22-30-24-18-46 10-48 24-30 38-26 50-18 56-6 60 6 52 18 42 18 38 26 30 26 28 16 10 22-22 22-40 18-54 18-60 14-60 4Z";
const bison = (x, y, size, colour, dark, flip = 1) =>
  `<g transform="translate(${x} ${y}) scale(${size * flip} ${size})">${stroke("M-46 14-50 34-48 46M-32 16-30 34-33 46M14 14 12 34 9 46M26 16 28 32 26 45", 8, colour)}${stroke("M-58 2C-68 8-66 20-70 26", 4, colour)}${shaded(fill(BISON, colour), spray(20, 8, 46, 34, dark, 0.95) + spray(-10, -40, 60, 18, dark, 0.8) + spray(-50, 16, 30, 16, dark, 0.7))}${stroke("M42-14C44-26 54-28 56-36M50-10C56-18 64-18 66-26", 4.5, dark)}${strokes(tufts(4, 16, 0, 12, 40, 8, -2, 9), 2.6, dark)}${strokes(tufts(8, 14, -16, -42, 38, 10, 5, -8), 2.6, dark)}<circle cx="45" cy="-2" r="2.400" fill="#efe3c8"/></g>`;
const villager = (x, y, size, skin, pelt, look = 1, arms = "") =>
  `<g transform="translate(${x} ${y}) scale(${size * look} ${size})">${stroke("M-5 0-7 24-3 26M6 0 8 24 13 26", 6, skin)}${fill("M-8-34C-3-39 7-38 10-33L10 0-9 0Z", skin)}${arms || stroke("M-7-30-13-16-9-4M9-30 15-18 12-6", 5, skin)}<circle cx="3" cy="-46" r="8" fill="${skin}"/>${fill("M9-52C4-60-8-57-8-46-10-38-10-32-13-28-6-28-4-34-4-42-1-48 4-48 9-52Z", COAL)}${fill("M-9-22 11-22 14 6 9 2 5 8 0 2-5 8-8 2-13 5Z", pelt)}${strokes(tufts(3, 9, -8, -18, 16, 14, 0, 6), 1.8, COAL)}</g>`;
const barbed = (x, y, turn, colour) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${stroke("M0 0V-26M0-20-6-27M0-20 6-27M0-12-6-19M0-12 6-19", 3.2, colour)}</g>`;

const caveFire = () => {
  const stones = Array.from({ length: 9 }, (unused, k) => {
    const a = Math.PI * (-0.04 + (1.08 * k) / 8);
    const x = 404 + 122 * Math.cos(a);
    const y = 340 + 30 * Math.sin(a);
    return stone(x, y, 18, 13, "#33201a", "#9a6a4a");
  }).join("");
  const rays = Array.from({ length: 9 }, (unused, k) => {
    const a = Math.PI * (1.08 + (0.84 * k) / 8);
    return stroke(
      `M${404 + 190 * Math.cos(a)} ${262 + 205 * Math.sin(a)}L${404 + 222 * Math.cos(a)} ${262 + 240 * Math.sin(a)}`,
      8,
      "#d9a548",
    );
  }).join("");
  const sparks = dots(
    [
      [330, 150],
      [352, 108],
      [462, 128],
      [476, 176],
      [338, 196],
      [440, 92],
      [500, 214],
    ],
    4.2,
    "#f0e0bd",
  );
  const skin =
    `<circle cx="140" cy="90" r="29" fill="${COAL}"/>` +
    fill("M106 128C138 112 178 118 186 142L172 262 100 268C88 212 84 156 106 128Z", COAL) +
    stroke("M118 258 78 316 66 380M158 256 194 312 186 380", 27, COAL) +
    stroke("M66 382 48 386M186 382 206 386", 15, COAL) +
    stroke("M172 146 226 186 268 156", 20, COAL) +
    stroke("M108 142 60 190 84 236", 20, COAL) +
    strokes(
      [
        [84, 236, 14, 10],
        [82, 240, 8, 16],
        [78, 240, -1, 17],
        [262, 150, 14, -14],
        [266, 156, 16, -8],
      ],
      6,
      COAL,
    );
  const man = shaded(
    skin,
    spray(204, 190, 100, 200, "#a4522c", 0.9) +
      spray(212, 340, 60, 90, "#a4522c", 0.7) +
      spray(172, 92, 32, 44, "#b8683c", 0.9),
  );
  const hair =
    fill(
      "M168 74C156 50 122 48 108 70 98 88 104 104 94 128 104 132 114 126 122 130 128 116 126 100 138 86 148 78 158 80 168 74Z",
      COAL,
    ) +
    stroke("M106 76C100 96 98 110 88 124M116 74C108 98 112 112 104 130", 5, "#4a2414") +
    fill("M122 100C136 108 156 108 169 97 176 114 166 134 148 131 132 128 122 116 122 100Z", COAL);
  const face = oval(156, 88, 4, 3.5, COAL);
  const pelt =
    fill(
      "M94 214C122 226 152 224 178 212L198 288 182 278 172 300 156 282 142 304 128 284 110 304 100 282 78 290Z",
      "#b87a34",
    ) +
    strokes(tufts(5, 26, 96, 230, 78, 40, -3, 13), 3, "#5a2f1a") +
    "";
  const beads = dots(
    [
      [112, 134],
      [122, 144],
      [134, 150],
      [147, 152],
      [160, 148],
      [171, 140],
    ],
    4.4,
    "#f0e0bd",
  );
  const bodyPaint =
    stroke("M102 176 166 170M102 192 166 186", 5, "#d8b07a") +
    stroke("M212 168 204 182M70 172 82 186", 5, "#d8b07a");
  const logs = stroke("M332 346 440 300M474 346 372 298", 18, COAL) + "";
  const licks = stroke(
    "M392 306C368 262 392 226 396 190M432 304C452 268 438 236 446 214M356 300C346 280 348 262 354 248",
    5,
    "#e0b35a",
  );
  return wall(
    "wf",
    "#a8694a",
    14,
    spray(404, 236, 330, 300, "#d08a3c", 0.95) +
      spray(150, 220, 210, 260, "#c99250", 0.8) +
      `<g opacity=".72">${fineLines(
        bison(246, 48, 0.72, "#8a4526", "#3a1c12") +
          bison(478, 44, 0.62, "#8a4526", "#3a1c12", -1) +
          bison(560, 74, 0.5, "#8a4526", "#3a1c12", -1) +
          stagAt(40, 62, 0.17, "#6a3018", -1) +
          dots(
            [
              [20, 130],
              [20, 146],
              [20, 162],
              [20, 178],
              [20, 194],
              [34, 138],
              [34, 154],
              [34, 170],
              [34, 186],
            ],
            3.6,
            BLOOD,
          ),
      )}</g>` +
      handPrint(44, 300, 0.5, -10, "#7a2a16") +
      pigment(
        ground(392, "#5a2f1a") +
          rays +
          blaze(404, 344, 2.35) +
          licks +
          logs +
          stones +
          sparks +
          man +
          hair +
          face +
          pelt +
          beads +
          bodyPaint +
          stroke("M250 174 322 84", 11, "#3a2114") +
          stroke("M306 104 326 92M302 110 322 100", 5, "#d8b07a") +
          blaze(328, 86, 0.72),
      ) +
      fineLines(
        fur(21, 34, 86, 226, 96, 62, -2, 11, 2.2, ["#5a2f1a", "#e0b468", "#3a1c12"]) +
          strokes(tufts(31, 22, 98, 74, 20, 48, -5, 13), 2, "#7a4a30") +
          stroke(
            "M118 206C126 212 134 212 140 206M144 206C152 212 160 210 166 204",
            2.4,
            "#a4623a",
          ) +
          stroke("M70 330 88 338M68 340 86 348M180 334 198 330M180 344 197 340", 3.6, "#d8b07a") +
          stroke("M98 76 74 62M100 84 76 78", 3.4, "#efe3c8") +
          dots(
            [
              [116, 160],
              [126, 164],
              [136, 166],
              [146, 166],
              [156, 164],
            ],
            2.6,
            BLOOD,
          ) +
          stroke("M112 134C120 170 160 176 172 140", 2.6, "#5a2f1a") +
          fill("M138 158 146 158 142 172Z", "#efe3c8") +
          stroke("M150 380 166 384M50 378 60 380", 2.4, "#a4623a") +
          stroke(
            "M372 250C360 226 372 204 366 180M420 240C432 214 420 196 428 168M398 210C390 186 402 168 398 140M448 286C462 268 458 252 464 236M346 288C338 274 342 262 338 250",
            3,
            "#e6bd62",
          ) +
          stroke("M388 300C380 280 392 266 390 250M414 296C422 280 414 268 420 254", 3, "#fbf0d2") +
          stroke("M396 62C384 46 404 34 394 18M424 70C440 52 420 40 434 22", 3.4, "#6a4a38") +
          dots(
            [
              [368, 74],
              [386, 98],
              [424, 104],
              [446, 60],
              [470, 142],
              [340, 170],
              [344, 222],
              [486, 196],
              [412, 38],
              [356, 134],
              [498, 160],
            ],
            2.8,
            "#fbf0d2",
          ) +
          villager(
            560,
            352,
            1.02,
            "#33201a",
            "#a4683a",
            -1,
            stroke("M-7-30-13-16-9-4M9-30 22-24 34-28", 5, "#33201a"),
          ) +
          villager(588, 362, 0.66, "#33201a", "#8a5a34", -1) +
          stroke("M524 324 498 306", 3, COAL) +
          oval(498, 305, 8, 5.5, "#7a2a16") +
          stroke("M220 384 268 376M224 392 274 388M230 378 262 368", 6, "#4a2a18") +
          stroke("M222 384 264 377M228 391 270 388", 1.8, "#c08a50") +
          fill("M286 392 294 378 302 392Z", "#5a5048") +
          fill("M26 384 34 374 44 384Z", "#5a5048") +
          barbed(300, 356, 14, "#5a2f1a"),
      ),
  );
};
const caveSpirit = () => {
  const next = chance(41);
  const stars = Array.from({ length: 46 }, () => [next() * 600, next() * 200]).filter(
    ([x, y]) => x < 215 || y < 20 || x > 540,
  );
  const curl = (x, y, size, colour, width) =>
    stroke(
      Array.from({ length: 40 }, (unused, k) => {
        const a = k * 0.36;
        return `${k === 0 ? "M" : "L"}${(x + a * size * Math.cos(a)).toFixed(1)} ${(y + a * size * Math.sin(a)).toFixed(1)}`;
      }).join(""),
      width,
      colour,
    );
  const RUST = "#c2562f";
  const shamanBody =
    fill("M104 280C120 268 146 268 160 280L176 352 90 352Z", RUST) +
    `<circle cx="132" cy="244" r="25" fill="${RUST}"/>` +
    stroke("M108 288 66 246 56 196M156 288 200 246 212 196", 15, RUST) +
    stroke("M112 356 108 390M152 356 158 390", 15, RUST) +
    strokes(
      [
        [54, 194, -9, -13],
        [56, 192, -1, -17],
        [58, 194, 8, -14],
        [210, 194, -8, -13],
        [212, 192, 1, -17],
        [214, 194, 9, -13],
      ],
      5.5,
      RUST,
    );
  const shaman =
    shaded(
      shamanBody,
      spray(104, 330, 60, 90, "#4a1a10", 0.85) + spray(150, 236, 40, 40, "#e8a060", 0.6),
    ) +
    stroke(
      "M118 224C104 206 108 192 92 178M112 206 92 206M146 224C160 206 156 192 172 178M152 206 172 206",
      7,
      CREAM,
    ) +
    oval(123, 242, 3.5, 4.5, COAL) +
    oval(142, 242, 3.5, 4.5, COAL) +
    stroke("M110 251 120 253M145 253 155 251M132 224 132 234", 4, CREAM) +
    fill(
      "M98 300C120 310 146 310 168 300L184 362 172 354 164 370 152 354 142 372 132 356 120 372 110 354 98 368 94 354 80 360Z",
      "#8a5a34",
    ) +
    strokes(tufts(8, 24, 100, 314, 66, 34, 0, 11), 3, "#3a1f12") +
    dots(
      [
        [108, 283],
        [117, 291],
        [128, 295],
        [140, 295],
        [150, 291],
        [158, 283],
      ],
      4.2,
      CREAM,
    );
  const staff =
    stroke("M226 392 210 176", 7, "#a87a4a") +
    strokes(
      [
        [211, 184, 20, 20],
        [213, 194, 20, 22],
        [210, 184, -16, 20],
      ],
      5,
      CREAM,
    );
  const limbs = stagLimbs(CREAM);
  const coat =
    spray(380, 262, 130, 34, "#6a4a30", 0.95) +
    spray(470, 206, 34, 50, "#8a6240", 0.6) +
    spray(296, 232, 30, 46, "#8a6240", 0.7) +
    spray(238, 142, 22, 16, "#6a4a30", 0.8);
  const stag =
    limbs +
    strokes(
      [
        [309, 344, 0, 6],
        [292, 326, 0, 5],
        [434, 344, 0, 6],
        [472, 344, 0, 6],
      ],
      13,
      COAL,
    ) +
    shaded(fill(STAG_BODY, CREAM), coat) +
    stagAntlers(CREAM, 9) +
    oval(262, 122, 5.5, 4.5, COAL) +
    oval(232, 142, 3.5, 3, COAL) +
    strokes(tufts(3, 20, 276, 160, 22, 58, -5, 12), 3, "#7a5638") +
    strokes(tufts(13, 24, 330, 180, 120, 6, 9, -3), 2.6, "#7a5638") +
    curl(336, 216, 2.1, BLOOD, 6) +
    curl(432, 210, 1.9, BLOOD, 6) +
    stroke("M284 158 306 146M290 178 318 162", 6, BLOOD) +
    dots(
      [
        [372, 198],
        [384, 204],
        [396, 206],
        [374, 226],
        [386, 232],
        [398, 230],
      ],
      3.4,
      BLOOD,
    );
  const moon = `<path d="M36 54A30 30 0 1 0 74 98 34 34 0 0 1 36 54Z" fill="${CREAM}"/>`;
  const path = dots(
    [
      [236, 262],
      [250, 252],
      [262, 262],
      [274, 252],
    ],
    4.5,
    "#d9a548",
  );
  const grassy = strokes(
    [
      [250, 392, -5, -15],
      [258, 392, 2, -18],
      [266, 392, 7, -13],
      [392, 392, -5, -14],
      [400, 392, 2, -17],
      [408, 392, 6, -12],
      [556, 392, -5, -15],
      [564, 392, 2, -19],
      [572, 392, 7, -13],
    ],
    4,
    "#a87a4a",
  );
  return wall(
    "ws",
    "#5e4c40",
    23,
    spray(400, 200, 320, 280, "#b08a62", 0.75) +
      spray(132, 300, 170, 170, "#a4502c", 0.55) +
      `<g opacity=".6">${fineLines(stagAt(548, 92, 0.24, "#c9a67a") + stagAt(478, 62, 0.19, "#c9a67a") + stagAt(572, 178, 0.2, "#b08a5e") + bison(258, 356, 0.42, "#a4683a", "#2a1710") + bison(424, 342, 0.6, "#a4683a", "#2a1710"))}</g>` +
      handPrint(566, 250, 0.52, 12, "#a4482a") +
      handPrint(30, 320, 0.45, -12, "#a4482a") +
      handPrint(576, 306, 0.42, -6, "#c9a67a") +
      pigment(
        ground(394, "#a87a4a") +
          dots(
            stars.filter(([x, y]) => x > 100 || y > 120),
            3.6,
            "#e6d8ba",
          ) +
          moon +
          `<g transform="translate(-34 -14) scale(1.150)">${stag}</g>` +
          staff +
          shaman +
          path +
          grassy,
      ) +
      fineLines(
        `<g transform="translate(-34 -14) scale(1.150)"><g mask="url(#stagfur)">${fur(51, 120, 286, 178, 190, 78, 9, 3, 1.7, ["#8a6240", "#c4a67c", "#5a3a26"])}${fur(71, 40, 262, 122, 60, 90, 3, 9, 1.7, ["#8a6240", "#c4a67c"])}</g>${stroke("M372 238C380 246 386 248 396 248M360 236C368 246 372 250 380 252M396 236C404 244 410 246 420 246", 2.4, "#6a4a30")}${curl(336, 216, 2.1, BLOOD, 5)}${curl(432, 210, 1.9, BLOOD, 5)}${dots(
          Array.from({ length: 13 }, (unused, k) => [
            336 + 36 * Math.cos(k * 0.483),
            216 + 36 * Math.sin(k * 0.483),
          ]),
          2,
          BLOOD,
        )}${dots(
          Array.from({ length: 12 }, (unused, k) => [
            432 + 32 * Math.cos(k * 0.524),
            210 + 32 * Math.sin(k * 0.524),
          ]),
          2,
          BLOOD,
        )}${stroke("M300 262 304 284M312 262 314 282M444 250 446 276M464 246 468 274", 2.4, "#8a6240")}${stroke("M302 296 312 296M303 304 312 304M432 300 442 300M432 308 441 308M468 300 478 300M468 308 478 308", 2.6, BLOOD)}${stroke("M268 98 264 90M282 96 288 88M246 50 252 58M318 52 312 60", 2.4, "#a8875c")}${stroke("M244 118 254 128M240 126 248 134", 2.2, BLOOD)}<path d="M257 118C261 113 268 114 270 119" fill="none" stroke="#5a3a26" stroke-width="2.200"/></g><defs><mask id="stagfur" style="mask-type:alpha">${fill(STAG_BODY, "#fff")}</mask></defs>` +
          fur(91, 22, 92, 312, 80, 44, 0, 10, 2, ["#3a1f12", "#c98a4a"]) +
          stroke("M96 304C118 314 148 314 170 304", 3.4, "#e0b468") +
          strokes(
            [
              [100, 308, -2, 12],
              [112, 312, 0, 12],
              [124, 314, 0, 12],
              [136, 314, 0, 12],
              [148, 312, 0, 12],
              [160, 308, 2, 12],
            ],
            2,
            "#e0b468",
          ) +
          stroke(
            "M70 236 84 226M64 224 78 216M194 236 180 226M200 224 186 216M108 366 116 366M150 366 158 366",
            3,
            CREAM,
          ) +
          dots(
            [
              [118, 224],
              [125, 220],
              [132, 219],
              [139, 220],
              [146, 224],
            ],
            2.2,
            COAL,
          ) +
          stroke("M120 262C128 267 136 267 144 262", 2.4, COAL) +
          stroke("M110 300C120 308 144 308 154 300", 2, BLOOD) +
          fill("M202 172C204 160 216 156 224 164L236 166 224 172 218 180 206 180Z", "#c08a50") +
          oval(217, 166, 1.8, 1.8, COAL) +
          strokes(
            [
              [208, 186, 16, 18],
              [208, 196, 14, 18],
              [212, 206, -12, 16],
            ],
            2.4,
            CREAM,
          ) +
          stroke("M216 250 226 248M218 270 228 268M220 290 230 288", 3, BLOOD) +
          villager(
            350,
            384,
            0.42,
            "#c2562f",
            "#8a5a34",
            1,
            stroke("M-7-30-18-44M9-30 20-44", 5, "#c2562f"),
          ) +
          villager(
            376,
            386,
            0.38,
            "#c2562f",
            "#8a5a34",
            -1,
            stroke("M-7-30-18-44M9-30 20-44", 5, "#c2562f"),
          ) +
          villager(
            536,
            384,
            0.42,
            "#c2562f",
            "#8a5a34",
            -1,
            stroke("M-7-30-18-44M9-30 20-44", 5, "#c2562f"),
          ) +
          dots(
            [
              [24, 140],
              [24, 154],
              [24, 168],
              [24, 182],
              [24, 196],
              [38, 147],
              [38, 161],
              [38, 175],
              [38, 189],
            ],
            3.2,
            "#c2562f",
          ) +
          dots(
            stars.map(([x, y]) => [x + 3, y + 4]),
            2,
            "#e6d8ba",
          ) +
          stroke(
            "M182 34 188 46M188 34 182 46M178 40H192M388 52 394 64M394 52 388 64M384 58H398",
            2,
            "#e6d8ba",
          ),
      ),
  );
};
const caveGrief = () => {
  const petals = [
    [70, 322],
    [118, 352],
    [182, 366],
    [248, 362],
    [306, 340],
    [52, 280],
    [90, 240],
  ]
    .map(
      ([x, y], k) =>
        dots(
          [0, 1, 2, 3, 4].map((p) => [x + 10 * Math.cos(p * 1.257), y + 10 * Math.sin(p * 1.257)]),
          6.5,
          k % 2 === 0 ? "#f1e6cd" : "#c98a2e",
        ) + oval(x, y, 5, 5, "#4a1a10"),
    )
    .join("");
  const ring = Array.from({ length: 22 }, (unused, k) => {
    const a = (2 * Math.PI * k) / 22;
    const x = 182 + 164 * Math.cos(a);
    const y = 300 + 88 * Math.sin(a);
    return stone(x, y, 13, 9, "#54412f", "#8d7a66");
  }).join("");
  const bones =
    `<circle cx="112" cy="276" r="24" fill="#f1e6cd"/>` +
    stroke("M140 268C176 240 232 246 252 282", 38, "#f1e6cd") +
    stroke("M250 286 178 312 236 330", 21, "#f1e6cd") +
    stroke("M156 280 136 312 116 308", 14, "#f1e6cd");
  const body =
    shaded(
      bones,
      spray(200, 300, 110, 34, "#a4603c", 0.8) + spray(96, 292, 26, 22, "#a4603c", 0.6),
    ) +
    fill("M88 272C86 246 118 240 134 256 124 262 116 260 106 266 98 272 96 284 90 288Z", COAL) +
    stroke("M108 282 118 283", 3.5, COAL) +
    dots(
      [
        [136, 254],
        [140, 264],
        [142, 275],
        [140, 286],
      ],
      4,
      BLOOD,
    ) +
    strokes(tufts(6, 16, 176, 250, 60, 24, 9, 5), 3, "#a4603c");
  const gifts =
    stroke("M206 214 306 262", 6, "#4a3322") +
    fill("M192 206 212 206 208 222Z", COAL) +
    fill(
      "M262 300C254 326 292 332 296 308 298 298 288 294 290 288L268 288C270 294 264 294 262 300Z",
      "#7a4226",
    ) +
    "";
  const figureArt =
    `<circle cx="398" cy="134" r="35" fill="${COAL}"/>` +
    fill("M420 146C482 142 548 214 552 336L462 356C452 284 432 226 396 196Z", COAL) +
    stroke("M530 340 392 360 548 374", 30, COAL) +
    stroke("M444 188 398 262 374 184", 20, COAL) +
    strokes(
      [
        [374, 184, -6, -20],
        [370, 188, -12, -16],
        [380, 182, 0, -20],
      ],
      6.5,
      COAL,
    );
  const cloak = fill(
    "M418 150C482 140 552 214 560 330L540 318 530 340 516 322 502 344 490 324 474 344C466 280 444 226 414 200 402 178 404 160 418 150Z",
    "#6a4630",
  );
  const mourner =
    shaded(
      figureArt,
      spray(384, 300, 60, 100, "#8a4a30", 0.8) + spray(374, 140, 26, 34, "#9a5a3a", 0.9),
    ) +
    shaded(cloak, spray(552, 300, 80, 170, COAL, 0.9) + spray(450, 190, 70, 60, "#a87a50", 0.8)) +
    strokes(
      tufts(9, 46, 436, 176, 86, 132, 4, 15).filter(([x, y]) => y > 178 + (x - 430) * 1.15),
      3.4,
      "#2a1a12",
    ) +
    fill(
      "M372 112C382 88 424 88 438 114 448 136 446 160 456 186 440 190 428 182 416 186 408 168 410 146 398 130 388 122 378 124 372 112Z",
      COAL,
    ) +
    stroke("M402 104C424 118 426 150 436 178M418 104C438 122 436 150 446 174", 4, "#5a4234") +
    stroke("M366 138 377 141", 4, COAL) +
    dots(
      [
        [422, 192],
        [430, 204],
        [436, 217],
      ],
      4.6,
      "#f1e6cd",
    );
  return wall(
    "wg",
    "#cbbfae",
    31,
    spray(182, 292, 250, 170, "#93301b", 1) +
      spray(182, 292, 200, 130, "#93301b", 0.9) +
      hand(552, 84, 0.9, 10, "#93301b") +
      `<g opacity=".82">${fineLines(
        [
          [62, 140, 1.36, "#54382a", "#a4683a"],
          [112, 144, 0.92, "#6a4632", "#7a4226"],
          [160, 140, 1.44, "#4a3024", "#8a6a48"],
          [214, 144, 1.18, "#5e3e2e", "#a4683a"],
          [262, 146, 0.84, "#6a4632", "#8a5a34"],
          [306, 140, 1.38, "#4a3024", "#7a4226"],
        ]
          .map(([x, y, size, skin, pelt], k) =>
            villager(
              x,
              y,
              size,
              skin,
              pelt,
              1,
              k % 2 === 0 ? stroke("M-7-30-4-18 8-30M9-30 14-20 10-32", 5, skin) : "",
            ),
          )
          .join("") +
          stroke("M38 176 34 62M332 176 336 58", 4, "#4a3322") +
          fill("M29 64 34 44 39 64Z", COAL) +
          fill("M331 60 336 40 341 60Z", COAL) +
          strokes(
            [
              [34, 74, 8, 16],
              [336, 70, 8, 16],
            ],
            3,
            BLOOD,
          ),
      )}</g>` +
      `<g opacity=".7">${fineLines(
        bison(470, 62, 0.62, "#9a5a3a", "#2a1a12") +
          dots(
            [
              [504, 128],
              [518, 128],
              [532, 128],
              [546, 128],
              [560, 128],
              [511, 140],
              [525, 140],
              [539, 140],
              [553, 140],
            ],
            3.4,
            "#93301b",
          ),
      )}</g>` +
      pigment(
        ground(392, "#6a4a34") +
          ring +
          body +
          gifts +
          petals +
          mourner +
          dots(
            [
              [356, 192],
              [350, 216],
              [344, 242],
            ],
            6.5,
            "#f6eedb",
          ),
      ) +
      fineLines(
        `<defs><mask id="cloakfur" style="mask-type:alpha">${cloak}</mask></defs><g mask="url(#cloakfur)">${fur(61, 130, 412, 156, 146, 176, 4, 13, 2, ["#2a1a12", "#a87a50", "#4a2e1e"])}</g>` +
          strokes(tufts(66, 22, 392, 100, 34, 70, 4, 14), 1.9, "#6a5040") +
          stroke("M424 190C432 204 438 216 442 232", 2.4, "#f1e6cd") +
          dots(
            [
              [424, 188],
              [429, 198],
              [434, 208],
              [438, 219],
              [441, 230],
            ],
            3.4,
            "#f1e6cd",
          ) +
          stroke("M384 262 396 270M386 250 400 258M400 372 412 376M430 374 440 377", 3, "#a5785a") +
          stroke("M364 128 372 127M362 150 368 152", 2.4, "#c08a64") +
          stroke("M424 178 446 170M428 186 452 178", 2.6, "#c98a2e") +
          dots(
            Array.from({ length: 15 }, (unused, k) => [
              150 + k * 6.6,
              262 - 12 * Math.sin((k * Math.PI) / 14),
            ]),
            2.4,
            BLOOD,
          ) +
          dots(
            Array.from({ length: 13 }, (unused, k) => [
              156 + k * 6.6,
              272 - 11 * Math.sin((k * Math.PI) / 12),
            ]),
            2.2,
            "#c98a2e",
          ) +
          stroke("M184 318 192 312M196 322 204 316M208 326 216 320", 2.4, BLOOD) +
          stroke("M124 306 120 312M130 308 127 315", 2.2, "#8a5a40") +
          strokes(tufts(77, 20, 90, 252, 26, 26, -5, 8), 1.8, "#5a4234") +
          stroke(
            "M156 340C146 332 142 322 146 314M150 328 138 324M160 344C172 340 178 334 178 326M172 338 184 340",
            4,
            "#e6d8ba",
          ) +
          stroke(
            "M268 298 292 298M266 312 294 312M270 304 275 308 280 304 285 308 290 304",
            2.2,
            "#f1e6cd",
          ) +
          fill("M232 344 240 330 248 344 240 350Z", "#5a5048") +
          fill("M96 324 102 314 110 324 103 330Z", "#5a5048") +
          strokes(
            [
              [210, 220, 10, 14],
              [218, 224, 10, 14],
            ],
            2.4,
            "#f1e6cd",
          ) +
          strokes(
            [
              [350, 392, -4, -13],
              [356, 392, 2, -16],
              [362, 392, 6, -11],
              [572, 392, -4, -14],
              [578, 392, 2, -18],
              [584, 392, 6, -12],
              [20, 392, -4, -13],
              [27, 392, 3, -15],
            ],
            2.8,
            "#6a4a34",
          ),
      ),
  );
};

const PICTURES = { "fire-control": caveFire, "spirit-world": caveSpirit, grief: caveGrief };
const browser = await chromium.launch();
const window = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
for (const [name, draw] of Object.entries(PICTURES).filter(([picture]) =>
  picture.startsWith(only),
)) {
  await window.setContent(
    `<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${draw()}</svg></body>`,
  );
  await window.screenshot({ path: join(folder, `${name}.png`) });
}
await browser.close();
