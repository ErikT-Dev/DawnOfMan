import { aurochs, ground, stagAt, bison } from "../background.mjs";
import { face, person, painted, lined } from "../figures.mjs";
import { flame } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import {
  H,
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, placed, around } from "../shapes.mjs";

const elderAndChildren = () => {
  const teller = person({
    size: 1.3,
    look: -1,
    skin: "#e0a848",
    light: "#f6dca0",
    shade: "#7a4a1c",
    mark: BLOOD,
    pelt: COAL,
    hairColour: CREAM,
    hip: [478, 312],
    chest: [466, 202],
    head: [440, 128],
    turn: 6,
    arms: [
      [
        [386, 170],
        [352, 90],
      ],
      [
        [536, 160],
        [556, 76],
      ],
    ],
    legs: [
      [
        [388, 318],
        [470, 374],
        [506, 384],
      ],
      [
        [402, 344],
        [480, 382],
        [520, 388],
      ],
    ],
  });
  const child = (x, size, looks) =>
    person({
      size,
      hip: [x, 392 - 46 * size],
      chest: [x + 6 * size, 392 - 118 * size],
      head: [x + 20 * size, 392 - 172 * size],
      turn: -16,
      arms: [
        [
          [x + 34 * size, 392 - 80 * size],
          [x + 56 * size, 392 - 46 * size],
        ],
      ],
      legs: [
        [
          [x + 58 * size, 392 - 60 * size],
          [x + 44 * size, 392 - 12 * size],
          [x + 64 * size, 392 - 6 * size],
        ],
      ],
      ...looks,
    });
  const children = [
    child(56, 0.92, { skin: COAL, light: "#8a4626", pelt: "#e0a848" }),
    child(154, 0.78, {
      skin: "#efe3c8",
      light: "#fffaf0",
      shade: "#a4683a",
      mark: BLOOD,
      pelt: "#17100c",
      hair: "bun",
      seed: 9,
    }),
    child(240, 0.68, { skin: COAL, light: "#8a4626", pelt: "#efe3c8", hair: "short", seed: 14 }),
  ];
  const stream = Array.from({ length: 24 }, (unused, k) => {
    const part = k / 23;
    return [392 - part * 372, 128 - Math.sin(part * Math.PI) * 100 + part * 34];
  });
  return (
    spray(440, 220, 210, 200, "#c9742e", 0.75) +
    spray(150, 280, 200, 140, "#a4502c", 0.6) +
    hand(562, 200, 0.56, 12, "#e0a848") +
    pigment(
      ground(398, "#3a1008") +
        teller.paint +
        painted(children) +
        fill("M412 142C404 178 414 206 432 226 446 204 454 176 452 154Z", CREAM),
    ) +
    fineLines(
      teller.lines +
        lined(children) +
        stroke("M420 160 428 204M434 162 438 204", 3, "#a4805a") +
        dots(stream, 5, CREAM) +
        bison(296, 78, 0.62, "#e8b858", "#4a1408", -1) +
        stagAt(206, 78, 0.24, CREAM, -1) +
        aurochs(120, 86, 0.8, "#e8b858") +
        stagAt(50, 100, 0.18, CREAM, -1) +
        strokes(tufts(9, 40, 10, 396, 580, 8, 1, -13), 2.8, "#e0a848"),
    )
  );
};

const worldSerpent = () => {
  const ring = (from, to, count, widthAt) =>
    Array.from({ length: count }, (unused, k) => {
      const part = k / (count - 1);
      const angle = from + (to - from) * part;
      return [300 + 222 * Math.cos(angle), 206 + 148 * Math.sin(angle), widthAt(part)];
    });
  const body = limb(
    ring(-1.05, -1.05 + Math.PI * 1.9, 26, (part) => 14 + Math.min(1, part * 2.4) * 38),
    COAL,
  );
  const scales = ring(-0.72, 4.5, 30, () => 0)
    .map(([x, y], k) => {
      const turn = ((-0.72 + (5.22 * k) / 29) * 180) / Math.PI;
      const size = 0.4 + Math.min(1, (k / 29) * 2.2) * 0.6;
      return placed(
        x,
        y,
        size,
        turn,
        fill("M-15 0 0-13 15 0 0 13Z", k % 2 === 0 ? "#e8b858" : CREAM),
      );
    })
    .join("");
  const head = placed(
    362,
    54,
    1,
    8,
    fill("M-72-22C-40-44 10-38 44-16L62-4 20 2 60 16C36 36-20 38-70 24Z", COAL) +
      fill("M20 2 62-4 60 16Z", BLOOD),
  );
  const tail = limb(
    [
      [382, 60, 10],
      [420, 72, 17],
      [452, 92, 24],
    ],
    "#e8b858",
  );
  const sunRays = around(16, 300, 158, 60, 60).map(([x, y]) => [
    x,
    y,
    (x - 300) * 0.34,
    (y - 158) * 0.34,
  ]);
  const dancer = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      `<circle cx="0" cy="-42" r="10" fill="${colour}"/>` +
        fill("M-9-32 9-32 11 2-11 2Z", colour) +
        stroke("M-7-28-24-48M7-28 24-48M-6 0-10 26M6 0 10 26", 7, colour),
    );
  return (
    spray(300, 200, 210, 150, "#f0c070", 0.95) +
    hand(34, 60, 0.56, -10, "#8c2a17") +
    hand(566, 60, 0.56, 10, "#8c2a17") +
    pigment(
      body +
        tail +
        head +
        `<circle cx="300" cy="158" r="46" fill="#a42c18"/>` +
        strokes(sunRays, 8, "#a42c18") +
        dancer(202, 262, 1, COAL) +
        dancer(251, 280, 1.06, "#5a1f10") +
        dancer(302, 286, 1.14, COAL) +
        dancer(353, 280, 1.06, "#5a1f10") +
        dancer(402, 262, 1, COAL),
    ) +
    fineLines(
      scales +
        placed(
          362,
          54,
          1,
          8,
          oval(6, -16, 8, 7, "#f0c040") +
            dots([[8, -16]], 3.6, COAL) +
            stroke("M-60-8-20-12M-60 6-16 6", 5, CREAM),
        ) +
        `<circle cx="300" cy="158" r="30" fill="none" stroke="${CREAM}" stroke-width="5"/>` +
        dots([[300, 158]], 9, CREAM) +
        [
          [70, 150],
          [40, 240],
          [84, 330],
          [530, 150],
          [562, 240],
          [520, 334],
          [150, 40],
          [470, 30],
        ]
          .map(([x, y]) =>
            stroke(
              `M${x - 9} ${y}H${x + 9}M${x} ${y - 9}V${y + 9}M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}`,
              3,
              CREAM,
            ),
          )
          .join("") +
        stroke(
          "M10 390Q30 374 50 390T90 390 130 390 170 390M430 390Q450 374 470 390T510 390 550 390 590 390",
          5,
          CREAM,
        ),
    )
  );
};

const floatingSeer = () => {
  const seer =
    limbs(
      [
        [
          [274, 292, 48],
          [196, 282, 40],
          [178, 296, 34],
        ],
        [
          [182, 302, 34],
          [250, 322, 28],
          [318, 318, 20],
        ],
        [
          [326, 292, 48],
          [404, 282, 40],
          [422, 296, 34],
        ],
        [
          [418, 302, 34],
          [350, 322, 28],
          [282, 318, 20],
        ],
        [
          [300, 290, 78],
          [300, 236, 70],
          [300, 190, 84],
        ],
        [
          [300, 190, 32],
          [300, 158, 30],
        ],
        [
          [266, 190, 32],
          [216, 226, 25],
          [190, 268, 18],
        ],
        [
          [334, 190, 32],
          [384, 226, 25],
          [410, 268, 18],
        ],
      ],
      COAL,
    ) + fill("M254 272C280 262 320 262 346 272L356 304C330 316 270 316 244 304Z", "#a43c1e");
  const head = face({
    at: [300, 126],
    size: 1.24,
    isFront: true,
    skin: "#7a2e1a",
    light: "#c8643a",
    hair: "long",
  });
  const spiral = (x, y, size, flip) =>
    placed(
      x,
      y,
      size,
      0,
      stroke(
        "M0 0C6-10 20-4 16 10 10 26-16 24-20 4-22-22 6-36 26-24 48-8 44 34 18 44",
        6.5,
        "#a43c1e",
      ),
      flip,
    );
  const candle = (x, y) =>
    fill(`M${x - 20} ${y}C${x - 18} ${y + 18} ${x + 18} ${y + 18} ${x + 20} ${y}Z`, "#4a3024") +
    flame(x, y, 0.36, "#a42c18", "#e08a2e", "#f6dc90");
  return (
    spray(300, 210, 230, 200, "#d8944a", 0.9) +
    spray(300, 372, 150, 24, "#4a2414", 0.6) +
    `<g opacity=".75">${fineLines(stagAt(66, 56, 0.22, "#9a5a3a") + bison(530, 56, 0.58, "#9a5a3a", "#2a1a12", -1))}</g>` +
    pigment(
      spiral(78, 206, 1.1, 1) +
        spiral(522, 206, 1.1, -1) +
        shaded(seer, spray(300, 230, 60, 60, "#7a3018", 0.8)) +
        head.paint +
        candle(100, 372) +
        candle(170, 384) +
        candle(430, 384) +
        candle(500, 372),
    ) +
    fineLines(
      head.lines +
        dots(around(22, 300, 122, 84, 80, Math.PI * 0.86, Math.PI * 2.14), 7, "#a42c18") +
        dots(around(28, 300, 122, 108, 102, Math.PI * 0.9, Math.PI * 2.1), 5, COAL) +
        dots(around(7, 300, 176, 44, 26, 0.5, 2.8), 6, CREAM) +
        stroke("M276 216H324M280 232H320M284 248H316", 5, CREAM) +
        stroke(
          "M214 214 230 230M202 230 218 246M386 214 370 230M398 230 382 246M200 274 208 296M222 274 230 296M400 274 392 296M378 274 370 296",
          5,
          CREAM,
        ) +
        stroke("M252 346V358M276 350V366M300 352V370M324 350V366M348 346V358", 5, "#a43c1e") +
        strokes(tufts(9, 50, 10, 396, 580, 8, 1, -13), 2.8, "#4a3024"),
    )
  );
};

export const TECHS = {
  "Oral Lore": { seed: 54, draw: elderAndChildren },
  Myths: { seed: 55, draw: worldSerpent },
  Mysticism: { seed: 56, draw: floatingSeer },
};
