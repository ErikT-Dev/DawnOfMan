import { stroke, fill, spray, oval, dots, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar } from "../workshop_parts.mjs";

const pavedStreet = () => {
  const edge = (side, y) => 300 + side * (40 + (y - 96) * 0.98);
  const rows = [96, 122, 156, 200, 256, 324, 412];
  const tones = ["#d8b080", "#b87848", "#e8cfa0", "#a4603a", "#c89a6a"];
  const slabs = [-1, 1]
    .flatMap((side) =>
      rows.slice(1).flatMap((low, k) => {
        const high = rows[k];
        const count = 3;
        const shift = k % 2 === 0 ? 0 : 0.14;
        const at = (part, y) => {
          const inner = 300 + side * (6 + (y - 96) * 0.09);
          return inner + (edge(side, y) - inner) * part;
        };
        return Array.from({ length: count }, (unused, n) => {
          const [a, b] = [
            n === 0 ? 0 : n / count + shift,
            n === count - 1 ? 1 : (n + 1) / count + shift,
          ];
          return fill(
            `M${at(a, high)} ${high}L${at(b, high)} ${high}L${at(b, low)} ${low}L${at(a, low)} ${low}Z`,
            tones[(k * 2 + n + (side > 0 ? 2 : 0)) % 5],
            `stroke="${COAL}" stroke-width="${4 + k * 1.5}" stroke-linejoin="round"`,
          );
        });
      }),
    )
    .join("");
  const paver = inPose("kneeling", {
    at: [446, 214],
    size: 0.86,
    look: -1,
    skin: "#3a160e",
    light: "#b06838",
    pelt: "#c8281a",
    hair: "short",
    arms: [
      [
        [56, -40],
        [92, 20],
      ],
      [
        [36, -20],
        [76, 34],
      ],
    ],
  });
  const house = (look, colour) =>
    placed(
      300,
      0,
      1,
      0,
      inked("M46 100V38L310-20V330Z", colour, spray(150, 80, 120, 90, "#fbe8c0", 0.6), 9) +
        fill("M92 142V92L122 84V172ZM176 226V74L222 60V270Z", COAL),
      look,
    );
  return (
    spray(300, 60, 130, 70, "#e8a050", 0.8) +
    pigment(
      house(1, "#c87840") +
        house(-1, "#d89850") +
        slabs +
        fill("M294 96H306L346 412H254Z", COAL) +
        fill("M297 100H303L334 412H266Z", "#1f8a94") +
        paver.paint +
        inked("M322 262 378 250 404 278 340 294Z", "#f4e0b4", "", 9),
    ) +
    fineLines(
      paver.lines +
        stroke(
          "M298 150Q304 170 298 190M294 230Q306 260 296 290M288 330Q306 356 292 392",
          5,
          "#c8f0e8",
        ) +
        stroke("M56 372 74 340M80 376 98 344", 12, "#5a2412"),
    )
  );
};

const shovelInHeap = () => {
  const worker = inPose("standing", {
    at: [470, 258],
    size: 0.86,
    look: -1,
    skin: "#17100c",
    light: "#8a4a2c",
    pelt: "#e8b040",
    hair: "short",
    chest: [22, -72],
    head: [44, -128],
    arms: [
      [
        [50, -30],
        [66, -88],
      ],
      [
        [44, -20],
        [72, -76],
      ],
    ],
  });
  return (
    spray(250, 200, 240, 220, "#e0a050", 0.55) +
    pigment(
      fill("M-10 384C120 366 480 372 612 380V420H-10Z", "#2a0e08") +
        worker.paint +
        bar(411, 176, 404, 384, 11, "#c88a48", 6) +
        inked(
          "M40 392C60 330 120 300 176 296 260 286 330 326 366 392Z",
          "#4a2412",
          spray(170, 320, 90, 40, "#a8683a", 0.8),
          10,
        ) +
        bar(214, 40, 214, 230, 24, "#e8b868", 10) +
        bar(166, 34, 262, 34, 24, "#e8b868", 10) +
        inked(
          "M136 198C160 190 268 190 292 198L286 300C270 330 236 352 214 366 192 352 158 330 142 300Z",
          "#f4ead0",
          spray(180, 240, 40, 70, "#ffffff", 0.8),
          11,
        ) +
        bar(214, 190, 214, 250, 24, "#e8b868", 10) +
        inked(
          "M60 392C90 360 130 346 170 352 200 334 240 334 262 354 300 350 332 370 350 392Z",
          "#7a4422",
          spray(170, 366, 80, 20, "#c88a50", 0.8),
          9,
        ),
    ) +
    fineLines(
      worker.lines +
        stroke("M190 214 236 224M190 232 236 242", 6, "#a4301a") +
        dots(
          [
            [104, 376],
            [150, 372],
            [206, 362],
            [260, 376],
            [310, 384],
          ],
          5,
          "#e0a868",
        ) +
        strokes(
          [
            [494, 104, 10, 14],
            [470, 88, 4, 16],
            [404, 96, -10, 12],
          ],
          6,
          "#8fd0d8",
        ),
    )
  );
};

const roadToGate = () => {
  const cart = (x, y, size) =>
    placed(
      x,
      y,
      size,
      -8,
      bar(-20, -12, 20, -12, 22, "#c8281a", 6) +
        [-12, 14].map((atX) => oval(atX, 6, 10, 10, COAL) + oval(atX, 6, 5, 5, "#e8b868")).join(""),
    );
  const mile = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      inked("M-14 20V-22Q0-42 14-22V20Z", "#c8b8a4", "", 7) +
        stroke("M-5-10H5M-5 2H5", 4, "#5a2412"),
    );
  return (
    spray(420, 90, 340, 170, "#f0902c", 0.95) +
    pigment(
      fill("M-10 190C80 140 180 150 260 176 360 116 480 96 612 130V420H-10Z", "#8a4a20") +
        inked(
          "M430 124V44H462V24H484V44H524V24H546V44H578V124H530V84Q504 58 478 84V124Z",
          "#f0d8a8",
          "",
          9,
        ) +
        fill("M484 124V88Q504 66 524 88V124Z", "#fff4c0") +
        fill("M484 118H524C500 146 452 160 420 178H350C400 156 460 140 484 118Z", "#fbeecb") +
        fill("M-10 250C90 180 240 180 340 208 440 160 540 170 612 206V420H-10Z", "#5a3418") +
        fill(
          "M330 204 424 180C396 214 330 246 280 276H150C220 250 300 230 330 204Z",
          "#fbeecb",
          `stroke="${COAL}" stroke-width="6"`,
        ) +
        fill("M-10 330C80 262 200 262 300 284 420 250 520 270 612 300V420H-10Z", "#2e1a10") +
        fill(
          "M130 274 292 270C230 330 180 370 150 420H-80C10 370 90 320 130 274Z",
          "#fbeecb",
          `stroke="${COAL}" stroke-width="8"`,
        ) +
        cart(150, 326, 1.5) +
        cart(336, 214, 0.8) +
        mile(330, 318, 1.5) +
        mile(452, 200, 0.9),
    ) +
    fineLines(
      stroke("M70 392 124 330M176 296 214 278M262 262 330 224M400 176 460 148", 6, "#c89a60") +
        [
          [470, 330, 1],
          [530, 350, 1.2],
          [400, 366, 1.1],
          [60, 214, 0.8],
          [230, 194, 0.7],
          [560, 190, 0.8],
        ]
          .map(([x, y, s]) =>
            placed(x, y, s, 0, fill("M0-34 16 6H-16ZM0-14 20 26H-20Z", "#4a7a3a")),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  "Street Paving": { seed: 313, draw: pavedStreet },
  Shovel: { seed: 314, draw: shovelInHeap },
  Roads: { seed: 315, draw: roadToGate },
};
