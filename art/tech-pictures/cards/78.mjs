import { ground } from "../background.mjs";
import { hide } from "../camp_parts.mjs";
import { pointsAlong, scallop } from "../crafts.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { shape, limb, limbs, placed, around } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const whiteVeins = () => {
  const silver = [
    [
      [300, -10, 44],
      [288, 60, 38],
      [312, 118, 32],
      [296, 176, 24],
      [310, 230, 14],
    ],
    [
      [290, 56, 32],
      [220, 84, 28],
      [160, 76, 24],
      [96, 122, 18],
      [70, 176, 9],
    ],
    [
      [222, 84, 22],
      [196, 140, 18],
      [206, 196, 9],
    ],
    [
      [310, 112, 30],
      [380, 120, 26],
      [440, 92, 24],
      [516, 116, 18],
      [548, 170, 9],
    ],
    [
      [384, 120, 21],
      [420, 168, 17],
      [412, 220, 8],
    ],
    [
      [440, 92, 18],
      [470, 50, 14],
      [530, 40, 8],
    ],
    [
      [160, 76, 18],
      [130, 40, 14],
      [80, 40, 8],
    ],
  ];
  const miner = inPose("standing", {
    at: [306, 316],
    size: 0.66,
    skin: "#e08a48",
    light: "#fbd0a0",
    pelt: "#c2401c",
    hair: "short",
    arms: [
      [
        [58, -74],
        [92, -112],
      ],
      [
        [-30, -112],
        [-10, -160],
      ],
    ],
  });
  const bucket = (x) =>
    inked(`M${x - 32} 330H${x + 32}L${x + 22} 388H${x - 22}Z`, "#8c4a1c", "", 6, "#e8c890") +
    dots(
      [
        [x - 18, 326],
        [x, 320],
        [x + 18, 326],
        [x - 8, 314],
        [x + 10, 314],
      ],
      11,
      "#f4f8fa",
    );
  return (
    pigment(
      inked(
        "M14 420C-6 250 14 90 100 34 190-20 410-20 500 34 586 90 606 250 586 420Z",
        "#120d0c",
        spray(300, 330, 180, 110, "#a4562c", 0.8),
        7,
        "#a89080",
      ) +
        limbs(silver, "#eef2f4") +
        bucket(130) +
        bucket(466) +
        miner.paint +
        rimmed(
          [
            [266, 210, 9],
            [330, 200, 9],
          ],
          "#e8b050",
          COAL,
          5,
        ) +
        rimmed(
          [
            [362, 256, 9],
            [380, 196, 9],
          ],
          "#e8b050",
          COAL,
          5,
        ) +
        rimmed(
          [
            [352, 186, 26],
            [406, 204, 26],
          ],
          "#8a8078",
          COAL,
          6,
        ) +
        ground(400, "#8c5a3c"),
    ) +
    fineLines(
      miner.lines +
        stroke(
          "M296 20 304 60M306 100 304 150M250 76 190 80M350 118 410 108M140 88 104 120M470 104 510 118M210 110 200 150M398 140 416 176",
          4,
          "#8a98a4",
        ) +
        stroke("M262 184 238 172M254 212H226M264 234 244 248", 6, "#f8e070") +
        dots(
          [
            [238, 194],
            [220, 180],
            [232, 234],
          ],
          4,
          "#f8e070",
        ),
    )
  );
};

const panningInTheStream = () => {
  const man = inPose("kneeling", {
    at: [176, 268],
    size: 0.98,
    skin: COAL,
    light: "#8a4a2a",
    pelt: "#f4e8cc",
    hair: "bun",
    chest: [30, -70],
    head: [66, -126],
    turn: 14,
    arms: [
      [
        [72, -24],
        [120, 16],
      ],
      [
        [60, -10],
        [104, 34],
      ],
    ],
  });
  const grains = [
    [318, 286],
    [344, 294],
    [372, 288],
    [396, 296],
    [424, 288],
    [358, 304],
    [388, 308],
    [410, 304],
    [336, 306],
  ];
  const seam = [
    [-10, 70, 34],
    [90, 44, 46],
    [190, 84, 40],
    [300, 40, 52],
    [400, 76, 42],
    [500, 34, 50],
    [612, 66, 40],
  ];
  return (
    spray(300, 190, 320, 130, "#e08a50", 0.75) +
    pigment(
      fill("M-10-10H612V104C520 130 440 96 340 122S140 98 -10 128Z", "#4a1c12") +
        limb(
          seam.map(([x, y, w]) => [x, y, w + 10]),
          COAL,
        ) +
        limb(seam, "#f8c030") +
        fill(
          "M-10 334C60 318 120 346 200 332S340 346 430 332 540 344 612 328V420H-10Z",
          "#1f6a70",
        ) +
        man.paint +
        inked(
          "M276 286H460C452 326 416 342 368 342S284 326 276 286Z",
          "#a4562c",
          spray(330, 316, 50, 20, "#e8a060", 0.8),
          7,
          "#f0dcb0",
        ) +
        oval(368, 286, 94, 27, "#f0dcb0") +
        oval(368, 288, 84, 21, "#2a120a") +
        inked("M494 300H588L576 368H506Z", "#8c4a1c", "", 6, "#f0dcb0") +
        dots(
          [
            [512, 296],
            [534, 288],
            [556, 292],
            [574, 298],
            [544, 278],
          ],
          12,
          "#f8c030",
        ),
    ) +
    fineLines(
      man.lines +
        dots(grains, 6.5, "#f8c830") +
        stroke(
          "M60 48 110 50M180 76 210 78M280 36 330 38M390 68 420 70M480 30 520 32",
          5,
          "#fff0b0",
        ) +
        stroke(
          "M30 366C52 354 70 378 94 366M210 372C232 360 250 384 274 372M330 366C352 354 370 378 394 366M440 384C462 372 480 396 504 384M100 392C122 380 140 404 164 392",
          6,
          "#c8e8e0",
        ) +
        stroke("M470 262C484 270 486 286 480 298M264 262C252 270 250 286 256 298", 5, "#f0dcb0"),
    )
  );
};

const spreadOfTreasures = () => {
  const spots = [
    [-56, -78],
    [-20, -84],
    [22, -78],
    [60, -74],
    [-40, -44],
    [0, -50],
    [40, -42],
    [-48, -4],
    [-14, -14],
    [22, -6],
    [52, 2],
    [-44, 34],
    [-4, 26],
    [36, 36],
    [-72, 74],
    [-30, 68],
    [4, 66],
    [44, 72],
    [78, 82],
  ];
  const rosettes = spots
    .map(
      ([x, y], k) =>
        stroke(
          `M${x - 8} ${y + 2}A10 10 0 0 1 ${x + 3} ${y - 9}M${x + 9} ${y - 3}A10 10 0 0 1 ${x} ${y + 10}`,
          6,
          COAL,
        ) + oval(x, y, 3.4, 3.4, k % 2 ? "#8c3a1c" : "#6a2410"),
    )
    .join("");
  const quill = pointsAlong([
    [330, 330],
    [344, 240],
    [390, 150],
    [452, 88],
    [500, 92],
    [514, 130],
  ]);
  const barbs = quill.flatMap(([x, y], k) => {
    if (k < 6 || k > quill.length - 2) return [];
    const [nx, ny] = quill[k + 1];
    const angle = Math.atan2(ny - y, nx - x);
    const far = 30 + 26 * Math.sin((k / quill.length) * Math.PI);
    return [-1, 1].map((side) => [
      [x, y, 11],
      [
        x + Math.cos(angle + side * 1.1) * far * 0.7,
        y + Math.sin(angle + side * 1.1) * far * 0.7,
        11,
      ],
      [x + Math.cos(angle + side * 1.7) * far, y + Math.sin(angle + side * 1.7) * far, 5],
    ]);
  });
  const amber = (x, y, r) =>
    inked(
      shape(
        around(8, x, y, r * 1.2, r).map(([px, py], k) => [
          px + (k % 2 ? 5 : -4),
          py + (k % 3 ? 3 : -4),
        ]),
      ),
      "#d8580c",
      spray(x - r * 0.3, y - r * 0.3, r, r * 0.8, "#ffe080", 0.95),
      6,
    );
  return (
    spray(300, 200, 310, 210, "#6a3018", 0.45) +
    pigment(
      hide(164, 200, 1.42, -10, "#f0a030", `stroke="#17100c" stroke-width="6"`) +
        placed(164, 200, 1.42, -10, rosettes) +
        limbs(
          barbs.map((points) => points.map(([x, y, w]) => [x, y, w + 6])),
          "#5a2814",
        ) +
        limbs(barbs, "#fffaf0") +
        rimmed(
          [
            [322, 372, 9],
            [332, 320, 9],
            [344, 240, 7],
            [390, 150, 6],
            [452, 88, 5],
          ],
          "#f0dcb0",
          "#5a2814",
          5,
        ) +
        amber(440, 320, 46) +
        amber(538, 344, 38) +
        amber(520, 262, 32) +
        placed(556, 60, 0.36, 20, scallop(0, 0, 1, 0).paint) +
        placed(566, 176, 0.3, -20, scallop(0, 0, 1, 0).paint),
    ) +
    fineLines(
      placed(556, 60, 0.36, 20, scallop(0, 0, 1, 0).lines) +
        placed(566, 176, 0.3, -20, scallop(0, 0, 1, 0).lines) +
        oval(440, 322, 9, 5, "#2a0f08") +
        stroke(
          "M430 314 424 306M438 314 436 304M448 316 454 308M430 330 424 338M440 330V340M450 328 456 336",
          3,
          "#2a0f08",
        ) +
        stroke("M410 300 424 288M516 328 528 320M504 250 514 244", 6, "#fff8d8"),
    )
  );
};

export const TECHS = {
  "Silver Mine": { seed: 229, draw: whiteVeins },
  "Gold Mine": { seed: 230, draw: panningInTheStream },
  "Luxury Resources": { seed: 231, draw: spreadOfTreasures },
};
