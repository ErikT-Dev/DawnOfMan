import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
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
  fineLines,
} from "../paint.mjs";
import { limb, within, placed, around } from "../shapes.mjs";

const shiningJug = () => {
  const spark = (x, y, size) =>
    fill(
      `M${x} ${y - size}L${x + size * 0.24} ${y - size * 0.24} ${x + size} ${y} ${x + size * 0.24} ${y + size * 0.24} ${x} ${y + size} ${x - size * 0.24} ${y + size * 0.24} ${x - size} ${y} ${x - size * 0.24} ${y - size * 0.24}Z`,
      "#fffaf0",
    );
  const body =
    "M318 40H442C446 84 432 104 440 124 520 156 552 226 528 296 510 350 474 384 444 392H316C286 384 250 350 232 296 208 226 240 156 320 124 328 104 314 84 318 40Z";
  const glaze =
    "M318 40H442C446 84 432 104 440 124 512 152 548 214 536 268 530 290 508 290 504 266 500 250 484 250 482 270L480 326C478 346 454 346 452 326L450 262C448 246 430 246 428 262L426 296C424 314 402 314 400 296L398 262C396 248 378 248 376 264L374 352C372 372 348 372 346 352L344 268C342 252 326 252 324 268L322 304C320 322 298 322 296 304L294 262C292 246 274 246 272 260 268 280 236 282 226 262 226 206 254 152 320 124 328 104 314 84 318 40Z";
  return (
    spray(370, 210, 270, 210, "#c98a4e", 0.75) +
    hand(48, 60, 0.56, -10, "#c2562f") +
    hand(124, 48, 0.48, 6, "#c2562f") +
    pigment(
      stroke("M440 84C520 60 580 120 520 190", 30, "#1a5a5e") +
        shaded(
          fill(body, "#b8602e"),
          spray(260, 300, 80, 110, "#e8a060", 0.8) + spray(500, 340, 90, 90, "#4a1a0c", 0.9),
        ) +
        shaded(
          fill(glaze, "#1f7a7c"),
          spray(300, 170, 80, 70, "#9ae4d8", 0.95) +
            spray(500, 200, 70, 110, "#0c3a40", 0.8) +
            spray(360, 70, 40, 60, "#9ae4d8", 0.7),
        ) +
        oval(380, 42, 62, 15, "#0c3a40") +
        fill("M24 296H190C188 350 176 382 160 394H54C38 382 26 350 24 296Z", "#5a2a18") +
        oval(107, 296, 83, 20, "#2a120a") +
        oval(107, 300, 70, 13, "#2f9a98") +
        limb(
          [
            [132, 298, 11],
            [160, 230, 10],
            [178, 172, 11],
          ],
          CREAM,
        ),
    ) +
    fineLines(
      stroke("M270 216C276 186 296 166 320 156", 11, "#e8fbf4") +
        dots([[262, 238]], 6, "#e8fbf4") +
        stroke("M338 66V104", 7, "#d8f4ec") +
        stroke("M306 266V294M360 266V338M412 266V284M466 270V318", 4.6, "#a8ece0") +
        spark(228, 120, 24) +
        spark(552, 60, 18) +
        spark(566, 266, 16) +
        spark(210, 200, 11) +
        spark(286, 72, 13) +
        stroke("M34 330H180M38 344H176", 4, CREAM) +
        dots(
          [
            [190, 262],
            [180, 284],
          ],
          5,
          "#2f9a98",
        ),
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
