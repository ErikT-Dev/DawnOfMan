import { chromium } from "@playwright/test";

const [target, palette] = process.argv.slice(2);
const PALETTES = {
  night: {
    ground: "#26323d",
    dark: "#18222b",
    light: "#33434f",
    line: "#e9dcc0",
    body: "#1b262f",
    second: "#c9793a",
    ice: "#cfdcdc",
    iceShade: "#7f98a3",
    wave: "#8fa3aa",
    waveOpacity: 0.42,
  },
  hide: {
    ground: "#b8996a",
    dark: "#8f7049",
    light: "#cdb084",
    line: "#33231a",
    body: "#a5522f",
    second: "#2f5566",
    ice: "#ece2ca",
    iceShade: "#6d8790",
    wave: "#3f6474",
    waveOpacity: 0.5,
  },
};
const C = PALETTES[palette];

let seed = 7;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const n = (value) => value.toFixed(1);
const put = (x, y, scale, shape, { flip = false, turn = 0 } = {}) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${flip ? -scale : scale} ${scale})" stroke-linecap="round" stroke-linejoin="round">${shape}</g>`;
const line = (path, width = 3, colour = C.line) =>
  `<path d="${path}" fill="none" stroke="${colour}" stroke-width="${width}"/>`;
const solid = (path, fill = C.body, width = 3.2, stroke = C.line) =>
  `<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const dot = (x, y, r, colour = C.line) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${colour}"/>`;

function smooth(points, steps = 12) {
  const out = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [a, b, c, d] = [
      points[Math.max(i - 1, 0)],
      points[i],
      points[i + 1],
      points[Math.min(i + 2, points.length - 1)],
    ];
    for (let s = 0; s < steps; s += 1) {
      const t = s / steps;
      out.push(
        [0, 1].map(
          (k) =>
            0.5 *
            (2 * b[k] +
              (c[k] - a[k]) * t +
              (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
              (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3),
        ),
      );
    }
  }
  return [...out, points.at(-1)];
}

function tube(
  spine,
  widthAt,
  { fill = C.body, bands = 5, bandColour = C.line, dots = false, spikes = 0 } = {},
) {
  const sides = spine.map(([x, y], i) => {
    const [ax, ay] = spine[Math.max(i - 1, 0)];
    const [bx, by] = spine[Math.min(i + 1, spine.length - 1)];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    const w = widthAt(i / (spine.length - 1));
    return { x, y, nx: -(by - ay) / length, ny: (bx - ax) / length, w };
  });
  const left = sides.map(({ x, y, nx, ny, w }) => `${n(x + nx * w)} ${n(y + ny * w)}`);
  const right = sides.map(({ x, y, nx, ny, w }) => `${n(x - nx * w)} ${n(y - ny * w)}`).reverse();
  let marks = "";
  sides.forEach(({ x, y, nx, ny, w }, i) => {
    if (bands > 0 && i % bands === 2 && w > 2.5) {
      marks += dots
        ? dot(x + nx * w * 0.35, y + ny * w * 0.35, w * 0.24, bandColour)
        : line(
            `M${n(x + nx * w * 0.75)} ${n(y + ny * w * 0.75)}L${n(x - nx * w * 0.35)} ${n(y - ny * w * 0.35)}`,
            2,
            bandColour,
          );
    }
    if (spikes !== 0 && i % 5 === 0 && w > 4) {
      const s = Math.sign(spikes);
      const [px, py] = [x + s * nx * w, y + s * ny * w];
      marks += solid(
        `M${n(px - ny * 5)} ${n(py + nx * 5)}L${n(px + s * nx * Math.abs(spikes))} ${n(py + s * ny * Math.abs(spikes))}L${n(px + ny * 5)} ${n(py - nx * 5)}`,
        C.second,
        2,
      );
    }
  });
  return solid(`M${left.join("L")}L${right.join("L")}Z`, fill) + marks;
}

const ripples = (width, y = 0) =>
  [0, 1, 2]
    .map((row) => {
      const w = width * (1 - row * 0.24);
      const humps = Math.round(w / 18);
      return line(
        `M${n(-w / 2)} ${y + row * 8}` +
          Array.from({ length: humps }, () => `q${n(w / humps / 2)} -7 ${n(w / humps)} 0`).join(""),
        2.4 - row * 0.4,
        row === 0 ? C.line : C.wave,
      );
    })
    .join("");

function hump(x, w, h) {
  const arch = Array.from({ length: 25 }, (unused, i) => [
    x + (w / 2) * Math.cos(Math.PI - (Math.PI * i) / 24),
    -h * Math.sin((Math.PI * i) / 24),
  ]);
  return tube(arch, (t) => 8 + 6 * Math.sin(Math.PI * t), { spikes: -12 });
}

const serpentHead =
  solid(
    "M-14 8C-18-8-8-22 8-22 20-24 34-18 50-15 54-13 53-8 48-7L24-3 46 3C49 6 46 10 41 10 26 13 8 16-4 15Z",
  ) +
  line("M27-4 30 1 33-5 36-1 39-6 42-3", 2) +
  dot(12, -12, 4.2) +
  dot(13, -12, 1.8, C.body) +
  dot(44, -12, 1.4) +
  solid("M-2-20C-8-30-8-38-16-42-4-42 6-34 8-22Z", C.second, 2.4) +
  line("M46 0C56 0 60-4 66-2M56-2 64 4", 2, C.second);
const serpent =
  tube(
    [
      [-172, -2],
      [-180, -22],
      [-192, -38],
      [-206, -44],
    ].reverse(),
    (t) => 1.5 + 6 * t,
    { bands: 4 },
  ) +
  solid(
    "M-204-42C-216-50-222-62-216-70-210-62-206-58-204-50-198-58-190-60-184-58-186-50-194-44-204-42Z",
    C.second,
    2.4,
  ) +
  hump(-128, 62, 38) +
  hump(-54, 70, 50) +
  hump(28, 70, 58) +
  tube(
    smooth([
      [92, 4],
      [90, -30],
      [104, -62],
      [126, -86],
      [122, -116],
      [138, -132],
    ]),
    (t) => 15 - 5 * t,
    { spikes: 13 },
  ) +
  put(144, -130, 0.95, serpentHead) +
  put(-128, 5, 1, ripples(90)) +
  put(-54, 5, 1, ripples(96)) +
  put(28, 5, 1, ripples(96)) +
  put(96, 6, 1, ripples(74));

function arm(startX, startY, heading, length, curl, width) {
  const points = [[startX, startY]];
  let [x, y, angle] = [startX, startY, heading];
  const steps = 62;
  for (let i = 0; i < steps; i += 1) {
    const t = i / steps;
    angle += curl * (0.012 + 0.2 * t ** 2.4) - curl * 0.05 * Math.sin(t * 7);
    x += (length / steps) * (1 - 0.45 * t) * Math.cos(angle);
    y += (length / steps) * (1 - 0.45 * t) * Math.sin(angle);
    points.push([x, y]);
  }
  return tube(points, (t) => width * (1 - t) ** 0.8 + 1.4, { bands: 4, dots: true });
}
const octopus =
  arm(-22, 6, 3.0, 150, 1, 10) +
  arm(22, 6, 0.14, 150, -1, 10) +
  arm(-19, 14, 2.5, 160, -1, 11) +
  arm(19, 14, 0.64, 160, 1, 11) +
  arm(-10, 20, 2.0, 150, 1, 11) +
  arm(10, 20, 1.14, 150, -1, 11) +
  solid(
    "M-30 18C-36-4-46-30-38-58-30-84-12-94 0-94 12-94 30-84 38-58 46-30 36-4 30 18 14 28-14 28-30 18Z",
  ) +
  [-1, 1]
    .map(
      (s) =>
        solid(
          `M${s * 6}-8C${s * 8}-20 ${s * 24}-20 ${s * 25}-8 ${s * 22} 2 ${s * 8} 2 ${s * 6}-8Z`,
          C.line,
          1.5,
        ) + dot(s * 16, -9, 4.4, C.body),
    )
    .join("") +
  line("M-24-40Q0-52 24-40M-27-54Q0-68 27-54M-22-69Q0-82 22-69", 2.6, C.second) +
  [-14, 0, 14].map((x) => dot(x, -31, 2.6)).join("");

const toothFish =
  solid("M-70 0-104-30-94 0-106 30Z", C.second, 2.8) +
  solid("M-24-30-10-58 2-36 18-60 26-34 42-50 44-26Z", C.second, 2.6) +
  solid("M-10 30-20 52 14 32Z", C.second, 2.6) +
  solid(
    "M-72 0C-50-30-10-40 30-34 58-30 78-18 90-4L48 4 84 16C70 30 40 36 10 34-26 32-54 20-72 0Z",
  ) +
  solid("M86-5 80 3 75-4 70 4 65-2 60 5 55 0 50 5 57 9 62 6 66 12 71 9 76 14 80 14", C.line, 1.2) +
  dot(54, -18, 6) +
  dot(55, -18, 2.6, C.body) +
  line("M32-32C22-14 22 14 32 33", 2.6) +
  line(
    "M-62 0H20M-48-10-42 0-48 10M-34-15-28 0-34 15M-20-19-14 0-20 19M-6-21 0 0-6 21M8-22 14 0 8 22",
    2.2,
  );

const whale =
  solid(
    "M-96-26C-88-30-76-24-72-12-66-24-54-32-44-28-46-16-56-6-66 0-40-30 10-44 54-36 84-30 98-12 96 2 92 20 70 28 40 28-6 30-44 18-70 6-82-2-94-14-96-26Z",
  ) +
  line("M94 6C78 12 60 10 48 4", 2.8) +
  dot(62, -8, 3.6) +
  line("M44 14 40 27M54 16 52 28M64 17 64 27M74 16 76 24", 2.2) +
  solid("M10 24C4 40-8 48-20 48-16 36-10 28-4 24Z", C.second, 2.6) +
  line("M-40-10Q0-28 38-22M-34 0Q0-14 34-10", 2.2, C.second) +
  line("M56-38C54-52 46-58 38-58M56-38C58-54 66-60 74-58M56-38V-62", 2.8);

const longNeck =
  tube(
    smooth([
      [-58, -2],
      [-84, 8],
      [-112, 2],
    ]),
    (t) => 13 - 11 * t,
    { bands: 4 },
  ) +
  solid("M-22 14C-34 34-48 42-62 42-56 26-46 14-34 8Z", C.second, 2.6) +
  solid("M26 14C36 34 50 44 64 42 58 26 50 14 40 8Z", C.second, 2.6) +
  tube(
    smooth([
      [34, -8],
      [62, -26],
      [70, -58],
      [58, -86],
      [76, -104],
    ]),
    (t) => 14 - 7 * t,
    { bands: 4 },
  ) +
  solid("M68-98C66-112 80-118 92-112L112-104C114-100 110-97 104-97L84-92C76-90 70-92 68-98Z") +
  dot(86, -106, 2.8) +
  line("M108-101 88-99", 2) +
  solid("M-64 0C-46-28 24-32 48-6 40 20-40 24-64 0Z") +
  [
    [-40, -4],
    [-24, -12],
    [-6, -15],
    [12, -14],
    [28, -8],
    [-26, 4],
    [-8, 1],
    [10, 2],
  ]
    .map(([x, y]) => dot(x, y, 3.4, C.second))
    .join("");

function iceberg(peaks, width) {
  const left = -width / 2;
  const step = width / (peaks.length + 1);
  const top = peaks.map((height, i) => [left + step * (i + 1), -height]);
  const outline = [[left, 0], ...top, [width / 2, 0]];
  const facets = top.map(([x, y], i) => {
    const foot = x + (i % 2 === 0 ? 0.35 : -0.25) * step;
    const next = outline[i + 2];
    const isPeak = y < outline[i][1] && y <= next[1];
    const shade = isPeak
      ? `<path d="M${n(x)} ${n(y)}L${n(next[0])} ${n(next[1])}L${n(next[0])} 0L${n(foot)} 0Z" fill="${C.iceShade}"/>`
      : "";
    const hatch = isPeak
      ? [0.35, 0.55, 0.75]
          .map((t) =>
            line(
              `M${n(foot + (x - foot) * (1 - t) + 3)} ${n(y * (1 - t))}l${n(step * 0.45)} ${n(-y * 0.12)}`,
              1.6,
            ),
          )
          .join("")
      : "";
    return `${shade}${line(`M${n(x)} ${n(y)}L${n(foot)} 0`, 2.2)}${hatch}`;
  });
  return (
    `<path d="M${outline.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}Z" fill="${C.ice}"/>` +
    facets.join("") +
    solid(`M${outline.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}Z`, "none", 3.4) +
    line(
      `M${n(left + 8)} 9L${n(left + width * 0.3)} 26 0 18 ${n(width * 0.22)} 30 ${n(width / 2 - 8)} 9`,
      2,
      C.iceShade,
    ) +
    put(0, 7, 1, ripples(width * 1.15))
  );
}
const bigIce = iceberg([46, 54, 96, 84, 126, 118, 72, 78, 40, 34], 220);
const smallIce = iceberg([30, 36, 70, 62, 40, 46, 22], 136);
const tinyIce = iceberg([20, 40, 36, 24, 26], 92);
const glacier = iceberg(
  [38, 44, 82, 76, 60, 104, 98, 70, 78, 122, 112, 84, 90, 58, 74, 66, 36, 30],
  430,
);

const boat =
  line("M-62-22C-60-6-52 4-40 6H42C54 4 62-8 66-26M-54-8H56", 4) +
  line("M-62-22-72-28M66-26 78-30 74-22", 3.4, C.second) +
  Array.from(
    { length: 8 },
    (unused, i) => line(`M${-38 + i * 11}-8V-24`, 3) + dot(-38 + i * 11, -29, 3.4),
  ).join("") +
  line("M-30 4-40 20M-8 5-18 21M14 5 4 21M36 5 26 21", 2.2);
const whirlpool = line(
  Array.from(
    { length: 84 },
    (unused, i) =>
      `${i === 0 ? "M" : "L"}${n((2 + i * 0.62) * Math.cos(i * 0.27))} ${n((2 + i * 0.62) * 0.62 * Math.sin(i * 0.27))}`,
  ).join(""),
  2.8,
  C.second,
);
const smallFish = (colour) =>
  `<path d="M-16 0C-6-9 8-9 16 0 8 9-6 9-16 0L-26-8V8Z" fill="none" stroke="${colour}" stroke-width="2.6"/>${dot(8, -1, 1.8, colour)}`;

const placed = [
  [140, 500, 118, serpent, 0.62],
  [122, 700, 112, octopus, 0.86],
  [262, 640, 40, tinyIce, 0.9],
  [62, 372, 64, smallIce, 0.85],
  [170, 356, 30, smallFish(C.second), 1],
  [205, 372, 24, smallFish(C.line), 0.8],
  [400, 214, 150, glacier, 0.66],
  [345, 330, 76, whale, 0.62],
  [330, 760, 86, toothFish, 0.8],
  [470, 770, 60, boat, 0.8],
  [100, 170, 100, longNeck, 1],
  [300, 70, 60, whirlpool, 0.8],
  [230, 250, 60, boat, 0.8],
  [600, 80, 60, boat, 0.62],
  [790, 70, 76, whale, 0.6],
  [980, 78, 60, tinyIce, 1.0],
  [1120, 150, 90, longNeck, 0.72, true],
  [1175, 275, 76, bigIce, 0.62],
  [1180, 420, 60, whirlpool, 0.9],
  [1175, 560, 70, toothFish, 0.66, true],
  [1130, 740, 106, octopus, 0.72],
  [960, 775, 90, serpent, 0.42],
  [800, 780, 60, smallIce, 0.8],
  [640, 780, 80, whale, 0.62],
  [1420, 200, 130, serpent, 0.7, true],
  [1440, 420, 110, bigIce, 1.0],
  [1420, 640, 110, whale, 1.0, true],
  [1500, 800, 80, boat, 0.9],
  [560, 280, 110, longNeck, 0.9],
  [800, 420, 160, octopus, 1.2],
  [620, 560, 110, toothFish, 1.0],
  [980, 560, 110, serpent, 0.6],
  [110, 872, 90, glacier, 0.42],
];
const creatures = placed
  .map(([x, y, , shape, scale, flip = false]) => put(x, y, scale, shape, { flip }))
  .join("");

let waves = "";
for (let row = 0; row < 40; row += 1) {
  for (let column = 0; column < 32; column += 1) {
    const x = column * 52 + (row % 2) * 26 + random() * 8 - 8;
    const y = row * 23 + random() * 5;
    if (
      random() < 0.86 &&
      placed.every(([px, py, reach]) => Math.hypot(x + 15 - px, (y - py) * 1.15) > reach * 0.95)
    ) {
      waves += `<path d="M${n(x)} ${n(y)}q7 8 14 0q7 8 14 0q7 8 14 0" fill="none" stroke="${C.wave}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
  }
}

const page = `<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
<defs>
<filter id="stone" x="0" y="0" width="1600" height="900" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.0045 0.007" numOctaves="4" seed="3" result="cloud"/>
<feColorMatrix in="cloud" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3.4 0 0 0 -1.35" result="cloudMask"/>
<feFlood flood-color="${C.light}"/><feComposite in2="cloudMask" operator="in" result="lightPatches"/>
<feColorMatrix in="cloud" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3.4 0 0 -1.6" result="darkMask"/>
<feFlood flood-color="${C.dark}"/><feComposite in2="darkMask" operator="in" result="darkPatches"/>
<feMerge result="wash"><feMergeNode in="SourceGraphic"/><feMergeNode in="lightPatches"/><feMergeNode in="darkPatches"/></feMerge>
<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="5" seed="9" result="grain"/>
<feDiffuseLighting in="grain" surfaceScale="2.6" diffuseConstant="1.05" lighting-color="#fff" result="relief"><feDistantLight azimuth="200" elevation="62"/></feDiffuseLighting>
<feComposite in="wash" in2="relief" operator="arithmetic" k1="1.08" k2="0" k3="0" k4="0"/>
</filter>
<filter id="pigment" x="0" y="0" width="1600" height="900" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" seed="4" result="edge"/>
<feDisplacementMap in="SourceGraphic" in2="edge" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="rough"/>
<feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="4" seed="11" result="wear"/>
<feColorMatrix in="wear" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 6 0 0 -1.7" result="worn"/>
<feComposite in="rough" in2="worn" operator="in"/>
</filter>
</defs>
<rect width="1600" height="900" fill="${C.ground}" filter="url(#stone)"/>
<g filter="url(#pigment)" opacity="${C.waveOpacity}">${waves}</g>
<g filter="url(#pigment)" opacity="0.9">${creatures}</g>
</svg></body>`;

const browser = await chromium.launch();
const window = await browser.newPage({
  viewport: { width: 1600, height: 900 },
  deviceScaleFactor: 1.6,
});
await window.setContent(page);
await window.screenshot({ path: target });
await browser.close();
