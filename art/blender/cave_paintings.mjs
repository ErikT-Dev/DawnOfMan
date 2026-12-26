import { chromium } from "@playwright/test";

const [target, place = "cave"] = process.argv.slice(2);
const RED = "#8e2f1a";
const OCHRE = "#d98a1e";
const SOOT = "#2a1a12";
const CHALK = "#ead9b8";

const at = (x, y, scale, shape, { flip = false, turn = 0, colour = RED } = {}) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${flip ? -scale : scale} ${scale})" fill="${colour}" stroke="${colour}" stroke-linecap="round" stroke-linejoin="round">${shape}</g>`;

const line = (path, width) => `<path d="${path}" fill="none" stroke-width="${width}"/>`;
const filled = (path) => `<path d="${path}" stroke="none"/>`;

const mammoth =
  filled(
    "M-38 2C-40-10-34-24-24-26-18-34-8-30-8-22 0-28 12-26 22-20 34-16 42-6 42 8L40 36H30L29 20C20 24 10 24 4 22L3 36H-7L-8 18C-12 18-16 16-18 12-22 14-26 12-28 10-30 18-30 26-36 32-40 34-44 32-44 28-40 28-38 22-38 14Z",
  ) +
  line("M-29 13C-36 22-48 20-54 8", 3.4) +
  line("M12 24 13 34M20 23 21 32", 2.4);
const deer =
  filled(
    "M-30 0C-20-6 0-4 12-6 18-10 20-18 24-24L34-26 40-21 32-16C30-6 26 2 18 8L20 38H16L12 14C2 16-10 16-18 14L-24 38H-28L-26 14C-32 12-34 6-30 0Z",
  ) +
  line("M-14 13-10 37M9 12 5 36", 3.2) +
  line("M26-25C20-32 22-42 14-50M21-34 10-38M20-41 26-50M30-26C32-34 40-38 40-48M34-35 44-36", 2.6);
const aurochs =
  line(
    "M-22 9-26 29M-11 12-10 30M9 12 7 30M20 8 25 27M-35-2C-39 1-41 6-40 11M30-16C31-22 35-27 40-28M35-13C38-17 42-18 46-16",
    5,
  ) +
  filled(
    "M-33-3C-22-11-6-14 13-12 20-11 25-13 29-17L35-14 38-6 32 0C29 6 25 11 18 14 3 18-14 18-28 15-34 12-38 4-33-3Z",
  );
const hunter =
  `<circle cx="0" cy="-30" r="5" stroke="none"/>` +
  line("M0-24-2-4", 6.4) +
  line("M-2-4-13 16M-2-4 8 6 11 20M0-20 14-25M0-20-13-14", 3.6) +
  line("M-26-10 34-33", 2) +
  filled("M34-33 27-35 29-27Z");
const archer =
  `<circle cx="0" cy="-30" r="5" stroke="none"/>` +
  line("M0-24-2-4", 6.4) +
  line("M-2-4-14 12-12 20M-2-4 10 8 14 19M0-20 17-22M0-20-10-20", 3.6) +
  line("M14-40C27-32 27-12 14-4M14-40 14-4", 2) +
  line("M-8-21 30-22", 1.6);
const footprint = [
  [0, 0, 6.5, 9],
  [1, 14, 4.6, 5],
  [-6, -12, 2.1, 2.3],
  [-2, -14.5, 2.4, 2.5],
  [2.4, -14.4, 2.2, 2.3],
  [6.4, -12, 1.9, 2],
]
  .map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="none"/>`)
  .join("");
const spiral = line(
  Array.from({ length: 70 }, (unused, step) => {
    const angle = step * 0.27;
    const reach = 1 + angle * 1.35;
    return `${step === 0 ? "M" : "L"}${(reach * Math.cos(angle)).toFixed(1)} ${(reach * Math.sin(angle)).toFixed(1)}`;
  }).join(""),
  3.4,
);
const sun =
  `<circle r="9" stroke="none"/>` +
  line(
    Array.from({ length: 12 }, (unused, ray) => {
      const angle = (ray * Math.PI) / 6;
      return `M${14 * Math.cos(angle)} ${14 * Math.sin(angle)}L${23 * Math.cos(angle)} ${23 * Math.sin(angle)}`;
    }).join(""),
    3,
  );
const tent = line("M-16 18 0-16 16 18M0-16-5-24M0-16 5-24M-5 18 0 6 5 18", 3.6);
const dots = (count, gap) =>
  Array.from(
    { length: count },
    (unused, place) =>
      `<circle cx="${place * gap}" cy="${Math.sin(place) * 2}" r="3.1" stroke="none"/>`,
  ).join("");
const handShape = `<ellipse cx="0" cy="2" rx="13" ry="15"/><g fill="none" stroke-width="7.6"><path d="M-9-7-15-30M-3-10-5-38M4-10 6-37M10-6 16-28M-10 6-27-7"/></g>`;

let handCount = 0;
function handStencil(x, y, scale, { turn = 0, flip = false, colour = RED } = {}) {
  handCount += 1;
  const id = `hand${handCount}`;
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${flip ? -scale : scale} ${scale})">
    <mask id="${id}" maskUnits="userSpaceOnUse" x="-60" y="-70" width="120" height="120"><rect x="-60" y="-70" width="120" height="120" fill="#fff"/><g fill="#000" stroke="#000" stroke-linecap="round">${handShape}</g></mask>
    <g mask="url(#${id})"><ellipse cx="-3" cy="-12" rx="31" ry="36" fill="${colour}" filter="url(#spray)"/></g></g>`;
}

const herd = (startX, y, flip) =>
  [
    [0, 0, 0.62, aurochs, OCHRE],
    [68, 4, 0.55, deer, RED],
    [128, -4, 0.62, aurochs, SOOT],
    [192, 5, 0.52, deer, OCHRE],
    [250, 0, 0.62, aurochs, RED],
  ]
    .map(([dx, dy, scale, shape, colour]) =>
      at(startX + dx, y + dy, scale, shape, { flip, colour }),
    )
    .join("");

const cave = [
  herd(236, 62, false),
  herd(1112, 62, true),
  at(92, 88, 1.35, mammoth, { colour: SOOT }),
  at(100, 218, 1.35, deer, { colour: RED }),
  handStencil(56, 356, 1.05, { turn: -8 }),
  handStencil(140, 392, 0.92, { turn: 12, flip: true, colour: OCHRE }),
  at(92, 505, 1.5, aurochs, { colour: OCHRE }),
  at(48, 612, 1.05, hunter, { colour: SOOT }),
  at(126, 622, 1.05, archer, { colour: RED, flip: true }),
  at(1512, 96, 1.5, aurochs, { colour: RED, flip: true }),
  at(1500, 214, 1.45, mammoth, { colour: OCHRE }),
  at(1470, 326, 0.95, hunter, { colour: RED, flip: false }),
  at(1548, 322, 0.95, archer, { colour: SOOT, flip: true }),
  handStencil(1470, 452, 0.95, { turn: -10, colour: OCHRE }),
  handStencil(1546, 430, 1.05, { turn: 9, flip: true }),
  at(1508, 556, 1.2, deer, { colour: SOOT, flip: true }),
  at(262, 190, 1.1, sun, { colour: OCHRE }),
  at(264, 330, 1.35, mammoth, { colour: RED, flip: true }),
  at(262, 470, 1.15, spiral, { colour: SOOT }),
  at(250, 600, 1.15, deer, { colour: OCHRE, flip: true }),
  at(1340, 190, 1.1, spiral, { colour: RED }),
  at(1340, 330, 1.3, aurochs, { colour: SOOT }),
  at(1330, 460, 1.2, tent, { colour: OCHRE }),
  at(1372, 474, 0.9, tent, { colour: OCHRE }),
  at(1338, 590, 1.25, mammoth, { colour: RED }),
  at(560, 430, 2.4, aurochs, { colour: RED }),
  at(1040, 440, 2.4, mammoth, { colour: SOOT }),
  at(790, 600, 2.2, deer, { colour: OCHRE }),
  ...[0, 1, 2, 3].map((step) =>
    at(190 + (step % 2) * 13, 700 - step * 30, 0.6, footprint, { colour: CHALK, turn: 8 }),
  ),
  ...[0, 1, 2, 3].map((step) =>
    at(1410 - (step % 2) * 13, 720 - step * 30, 0.6, footprint, { colour: CHALK, turn: -8 }),
  ),
  at(24, 158, 0.9, dots(8, 11), { colour: RED }),
  at(1440, 380, 0.9, dots(10, 11), { colour: SOOT }),
  at(40, 446, 0.9, dots(9, 12), { colour: SOOT }),
].join("");

const hide = [
  at(152, 412, 1.35, aurochs, { colour: RED }),
  at(152, 520, 1.3, mammoth, { colour: SOOT }),
  at(262, 500, 1.0, hunter, { colour: SOOT, flip: true }),
  at(310, 440, 1.0, archer, { colour: RED, flip: true }),
  at(150, 640, 1.4, deer, { colour: RED }),
  at(262, 640, 1.1, spiral, { colour: SOOT }),
  handStencil(118, 760, 1.05, { turn: -10 }),
  at(230, 770, 1.3, tent, { colour: SOOT }),
  at(150, 150, 1.4, sun, { colour: RED }),
  herd(260, 118, false),
  at(150, 280, 1.4, deer, { colour: SOOT }),
  at(290, 270, 1.3, mammoth, { colour: RED, flip: true }),
  herd(980, 118, true),
  at(1440, 160, 1.5, mammoth, { colour: SOOT }),
  at(1440, 300, 1.4, aurochs, { colour: RED, flip: true }),
  at(1430, 430, 1.1, hunter, { colour: SOOT }),
  handStencil(1460, 560, 1.05, { turn: 10, flip: true }),
  at(1440, 690, 1.4, deer, { colour: SOOT, flip: true }),
  at(1300, 770, 1.1, spiral, { colour: RED }),
  herd(420, 790, false),
  at(860, 780, 1.4, sun, { colour: RED }),
  at(1040, 780, 1.4, mammoth, { colour: SOOT }),
  at(560, 330, 2.4, aurochs, { colour: RED }),
  at(1050, 360, 2.4, mammoth, { colour: SOOT }),
  at(800, 560, 2.2, deer, { colour: RED }),
].join("");

const paintings = place === "hide" ? hide : cave;

const page = `<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
<defs>
<filter id="pigment" x="0" y="0" width="1600" height="900" filterUnits="userSpaceOnUse">
<feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="4" result="edge"/>
<feDisplacementMap in="SourceGraphic" in2="edge" scale="7" xChannelSelector="R" yChannelSelector="G" result="rough"/>
<feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="4" seed="11" result="wear"/>
<feColorMatrix in="wear" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 5.5 0 0 -1.75" result="worn"/>
<feComposite in="rough" in2="worn" operator="in"/>
</filter>
<filter id="spray" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
</defs><g filter="url(#pigment)">${paintings}</g></svg></body>`;

const browser = await chromium.launch();
const window = await browser.newPage({
  viewport: { width: 1600, height: 900 },
  deviceScaleFactor: 2,
});
await window.setContent(page);
await window.screenshot({ path: target, omitBackground: true });
await browser.close();
