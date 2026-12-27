import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
import {
  H,
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import {
  BLOOD,
  CLAY,
  COAL,
  CREAM,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { farHerd, grass, patch } from "../patches.mjs";
import { around, limb, placed, within } from "../shapes.mjs";
import { jar } from "../trade_parts.mjs";

const shiningJug = () => {
  const body =
    "M318 40H442C446 84 432 104 440 124 520 156 556 226 532 296 514 350 476 384 446 394H314C284 384 246 350 228 296 204 226 240 156 320 124 328 104 314 84 318 40Z";
  const glaze =
    "M318 40H442C446 84 432 104 440 124 512 152 552 214 538 268 530 292 508 290 504 266 500 250 484 250 482 270L480 330C478 350 454 350 452 330L450 262C448 246 430 246 428 262L426 296C424 314 402 314 400 296L398 262C396 248 378 248 376 264L374 356C372 376 348 376 346 356L344 268C342 252 326 252 324 268L322 304C320 322 298 322 296 304L294 262C292 246 274 246 272 260 268 280 236 282 222 262 222 206 254 152 320 124 328 104 314 84 318 40Z";
  const rays = around(11, 380, 190, 1, 1, Math.PI * 1.06, Math.PI * 2.04).map(([x, y]) => {
    const [dx, dy] = [x - 380, y - 190];
    return [380 + dx * 190, 190 + dy * 176, dx * 26, dy * 26];
  });
  return (
    spray(370, 210, 270, 210, "#b8743e", 0.6) +
    hand(48, 60, 0.56, -10, RUST) +
    farHerd(
      [
        ["stag", 124, 64, 0.24],
        ["stag", 176, 74, 0.17],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      stroke("M446 84C530 60 592 120 526 194", 32, BLOOD) +
        patch(
          body,
          RED_OCHRE,
          spray(260, 320, 80, 90, RUST, 0.9) + spray(510, 350, 100, 90, SOOT, 0.9),
        ) +
        patch(
          glaze,
          CREAM,
          spray(290, 180, 80, 70, "#ffffff", 0.7) + spray(520, 220, 70, 120, CLAY, 0.85),
        ) +
        oval(380, 42, 63, 15, SOOT) +
        patch(
          "M20 296H194C192 350 180 382 164 396H50C34 382 22 350 20 296Z",
          HIDE,
          spray(80, 330, 50, 50, CLAY, 0.8) + spray(160, 390, 60, 40, COAL, 0.8),
        ) +
        oval(107, 296, 87, 21, SOOT) +
        oval(107, 300, 74, 14, CREAM) +
        limb(
          [
            [128, 298, 24],
            [150, 240, 12],
            [170, 172, 12],
          ],
          OCHRE,
        ) +
        limb(
          [
            [128, 300, 25],
            [134, 276, 20],
          ],
          CREAM,
        ),
    ) +
    fineLines(
      strokes(rays, 6.5, STRAW) +
        stroke(
          "M34 336 50 348 66 336 82 348 98 336 114 348 130 336 146 348 162 336 178 346",
          5,
          CREAM,
        ) +
        stroke("M250 330Q380 376 512 330", 5, SOOT) +
        dots(around(12, 380, 300, 128, 62, 0.35, 2.95), 5, SOOT) +
        dots(
          [
            [152, 268],
            [160, 286],
            [204, 320],
            [212, 344],
            [204, 372],
          ],
          6,
          CREAM,
        ) +
        grass(5, 404, SOOT),
    )
  );
};

const paintedBelly = () => {
  const bird = (x, y, look) =>
    placed(
      x,
      y,
      1,
      0,
      fill("M-46 4C-30-20 6-26 30-10L44-6C36 14 8 24-14 20L-40 24-30 14Z", COAL) +
        limb(
          [
            [30, -4, 15],
            [46, -26, 9],
            [40, -46, 8],
            [52, -56, 10],
          ],
          COAL,
        ) +
        fill("M52-62 78-54 52-50Z", "#a42a16") +
        stroke("M-6 18-10 46-2 48M10 18 10 46 18 48", 5, COAL) +
        dots([[53, -57]], 2.6, CREAM),
      look,
    );
  const jar =
    "M196-10H404C402 20 420 34 452 46 540 80 580 150 578 226 576 310 520 380 440 420H160C80 380 24 310 22 226 20 150 60 80 148 46 180 34 198 20 196-10Z";
  const belt = (y, height, colour) =>
    fill(
      `M0 ${y}Q300 ${y + 50} 600 ${y}V${y + height}Q300 ${y + height + 50} 0 ${y + height}Z`,
      colour,
    );
  const wave = (y) =>
    stroke(
      `M0 ${y}${Array.from({ length: 12 }, (unused, k) => {
        const x = k * 52;
        const bow = 25 * Math.sin((x / 600) * Math.PI);
        return `M${x} ${y + bow + 18}C${x + 8} ${y + bow - 16} ${x + 40} ${y + bow - 14} ${x + 38} ${y + bow + 4}C${x + 34} ${y + bow + 12} ${x + 24} ${y + bow + 6} ${x + 28} ${y + bow - 1}M${x + 30} ${y + bow + 18}H${x + 52}`;
      }).join("")}`,
      7,
      "#f4e8cc",
    );
  const wide =
    belt(112, 118, "#f4e4c0") +
    belt(250, 46, "#17100c") +
    belt(82, 14, "#17100c") +
    belt(316, 12, "#f4e4c0") +
    belt(62, 9, "#f4e4c0");
  return (
    spray(300, 200, 330, 220, "#f8e8b8", 0.6) +
    pigment(
      fill(jar, "#a43c1c", `stroke="#3a1008" stroke-width="10"`) +
        within(
          fill(jar, COAL),
          wide + bird(110, 186, 1) + bird(236, 206, 1) + bird(362, 206, 1) + wave(262),
        ) +
        limb(
          [
            [620, 74, 20],
            [540, 130, 15],
            [494, 162, 13],
          ],
          "#4a2414",
        ) +
        fill("M502 148 510 164 478 186 456 188 470 172Z", COAL) +
        [
          [
            [660, 160, 54],
            [600, 136, 40],
            [556, 112, 27],
          ],
          [
            [660, 180, 40],
            [606, 166, 30],
            [556, 138, 23],
          ],
        ]
          .map(
            (points) =>
              limb(
                points.map(([x, y, width]) => [x, y, width + 7]),
                "#1c0a06",
              ) + limb(points, "#8c3418"),
          )
          .join(""),
    ) +
    fineLines(
      within(
        fill(jar, COAL),
        stroke(
          `M0 356${Array.from({ length: 25 }, (unused, k) => `L${k * 25} ${356 + 25 * Math.sin((k / 24) * Math.PI) + (k % 2) * 16}`).join("")}`,
          5,
          "#f4e4c0",
        ) + stroke("M60 180C70 130 110 100 150 86", 9, "#f8c8a0"),
      ) +
        dots(around(13, 300, 28, 118, 12, 0.2, 2.95), 4.4, "#f4e4c0") +
        stroke("M436 192C424 190 414 194 408 200", 7, COAL),
    )
  );
};

const coilingUrn = () => {
  const potter = person({
    size: 1.12,
    skin: "#1c0f0a",
    light: "#8a4a28",
    pelt: "#e8b040",
    hair: "bun",
    look: 1,
    hip: [112, 304],
    chest: [132, 198],
    head: [158, 134],
    arms: [
      [
        [206, 178],
        [270, 118],
      ],
      [
        [188, 228],
        [262, 204],
      ],
    ],
    legs: [
      [
        [196, 312],
        [160, 380],
        [192, 388],
      ],
      [
        [182, 336],
        [110, 384],
        [76, 386],
      ],
    ],
    skirt: 0.75,
  });
  const levels = [
    [384, 58],
    [362, 74],
    [340, 90],
    [318, 102],
    [296, 110],
    [274, 114],
    [252, 113],
    [230, 108],
    [208, 98],
    [186, 84],
    [164, 70],
    [142, 60],
    [120, 58],
  ];
  const pot = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      shaded(
        fill("M-22-50H22L18-34C46-18 48 24 22 46H-22C-48 24-46-18-18-34Z", colour),
        spray(-14, -4, 24, 36, "#fbe8c0", 0.9),
      ) + stroke("M-32-4H32M-32 8H32", 4, "#5a1c0c"),
    );
  return (
    spray(330, 210, 320, 210, "#e8a050", 0.65) +
    hand(50, 56, 0.58, -10, "#d8a060") +
    pigment(
      ground(396, "#17100c") +
        fill("M276 390H444L430 404H290Z", "#17100c") +
        levels
          .map(
            ([y, half]) =>
              limb(
                [
                  [360 - half, y - 3, 23],
                  [360, y + 7, 25],
                  [360 + half, y - 3, 23],
                ],
                "#5a2410",
              ) +
              limb(
                [
                  [360 - half, y - 5, 16],
                  [360, y + 4, 18],
                  [360 + half, y - 5, 16],
                ],
                "#f0d8a0",
              ),
          )
          .join("") +
        limb(
          [
            [414, 116, 16],
            [390, 92, 16],
            [330, 92, 17],
            [276, 116, 16],
          ],
          "#f0d8a0",
        ) +
        potter.paint +
        pot(520, 344, 1.05, "#d8903c") +
        pot(566, 256, 0.62, "#e8b860") +
        pot(504, 262, 0.7, "#e8b860") +
        fill("M470 292H596V304H470Z", "#17100c") +
        limb(
          [
            [196, 398, 13],
            [230, 386, 13],
            [262, 398, 12],
          ],
          "#f0d8a0",
        ),
    ) +
    fineLines(
      potter.lines +
        stroke("M288 300C300 320 306 332 312 350M276 262C276 274 278 282 282 292", 6, "#fff6dc") +
        dots(
          [
            [480, 60],
            [504, 46],
            [528, 60],
            [552, 46],
          ],
          5.4,
          "#e0a848",
        ),
    )
  );
};

export const TECHS = {
  Glazing: { seed: 127, draw: shiningJug },
  "Pot Decorations": { seed: 128, draw: paintedBelly },
  Pottery: { seed: 129, draw: coilingUrn },
};
