import { rope } from "../crafts.mjs";
import { face } from "../figures.mjs";
import { stroke, fill, spray, oval, hand, dots, pigment, shaded, fineLines } from "../paint.mjs";
import {
  COAL,
  SOOT,
  HIDE,
  BLOOD,
  RUST,
  CLAY,
  BRIGHT,
  OCHRE,
  STRAW,
  BONE,
  CREAM,
} from "../palette.mjs";
import { patch, ripples, planted } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { shape, limbs, within, placed, around } from "../shapes.mjs";
import { rimmed, inked, posed, STANDING } from "../small_parts.mjs";

const ditches = () => {
  const plots = [
    [
      [14, 14],
      [84, 12],
      [74, 78],
      [80, 134],
      [44, 128],
      [14, 108],
    ],
    [
      [118, 14],
      [276, 12],
      [280, 90],
      [274, 180],
      [214, 146],
      [116, 142],
      [104, 92],
    ],
    [
      [14, 164],
      [108, 192],
      [206, 196],
      [274, 238],
      [272, 300],
      [212, 262],
      [120, 272],
      [14, 254],
    ],
    [
      [14, 306],
      [120, 326],
      [194, 318],
      [168, 354],
      [164, 396],
      [14, 398],
    ],
    [
      [218, 334],
      [240, 324],
      [268, 350],
      [270, 398],
      [206, 398],
    ],
  ];
  const paints = [
    [OCHRE, RUST, BRIGHT, BLOOD, OCHRE],
    [BLOOD, OCHRE, STRAW, RUST, BRIGHT],
  ];
  const seeds = [COAL, CREAM, SOOT, STRAW, BLOOD];
  const sides = paints.flatMap((colours, side) =>
    plots.map((points, k) => ({
      area: shape(points.map(([x, y]) => [side === 0 ? x : 600 - x, y + side * (k % 2) * 5])),
      colour: colours[k],
      green: seeds[(k + side) % seeds.length] === colours[k] ? COAL : seeds[(k + side) % 5],
      seed: 31 + k * 7 + side * 50,
    })),
  );
  const half = [
    [
      [300, 338, 34],
      [222, 292, 28],
      [118, 300, 21],
      [-14, 280, 14],
    ],
    [
      [299, 226, 30],
      [212, 172, 24],
      [108, 166, 17],
      [-14, 134, 11],
    ],
    [
      [220, 292, 20],
      [190, 346, 14],
      [184, 424, 9],
    ],
    [
      [112, 166, 15],
      [90, 84, 12],
      [100, -14, 7],
    ],
  ];
  const branches = [
    [
      [300, 424, 46],
      [302, 330, 42],
      [297, 246, 36],
      [303, 160, 27],
      [299, 60, 18],
      [301, -14, 13],
    ],
    ...half,
    ...half.map((points) => points.map(([x, y, width]) => [600 - x, y, width])),
  ];
  const digger = (x, y, size, look, skin, pelt) =>
    posed({
      at: [x, y],
      size,
      look,
      skin,
      pelt,
      chest: [14, -26],
      head: [28, -42],
      legs: STANDING.legs,
      arms: [
        [
          [30, -14],
          [36, 6],
        ],
        [
          [24, -8],
          [40, 0],
        ],
      ],
    }) +
    stroke(
      `M${x + 24 * look * size} ${y - 30 * size}L${x + 48 * look * size} ${y + 38 * size}`,
      6,
      SOOT,
    );
  return (
    spray(300, 200, 330, 220, "#f3e6cc", 0.6) +
    pigment(
      patch("M4 6H596V402H4Z", HIDE, spray(300, 200, 330, 230, CLAY, 0.5)) +
        sides
          .map(({ area, colour }) => patch(area, colour, spray(300, 200, 330, 230, CREAM, 0.28)))
          .join("") +
        shaded(limbs(branches, CREAM), spray(300, 210, 60, 260, BONE, 0.9)),
    ) +
    fineLines(
      sides
        .map(({ area, green, seed }) => planted(fill(area, COAL), seed, 260, [green], [2, -12]))
        .join("") +
        within(
          limbs(branches, COAL),
          ripples(
            Array.from({ length: 34 }, (unused, k) => [(k % 2) * 20 - 14, 8 + k * 12, 23, 8]),
            2,
            CLAY,
          ),
        ) +
        stroke("M264 398 264 344M336 398 336 344", 10, COAL) +
        stroke("M262 362 338 360M262 376 338 375", 8, BLOOD),
    ) +
    pigment(digger(150, 230, 1.15, 1, COAL, CREAM) + digger(196, 84, 1.15, -1, COAL, STRAW)) +
    fineLines(
      stroke("M476 240C484 222 470 206 480 192 486 184 494 186 496 190L514 194", 6, COAL) +
        fill("M440 250C448 232 474 228 484 240 484 256 462 264 440 262L424 268Z", COAL) +
        stroke("M462 260 460 288M472 258 474 286", 3.4, COAL),
    ) +
    hand(48, 62, 0.5, -10, CREAM) +
    hand(552, 356, 0.5, 12, BLOOD)
  );
};

const yokeAndBuckets = () => {
  const bearer = inPose("front", {
    at: [300, 232],
    size: 1,
    skin: "#6a2c16",
    light: "#e08848",
    hair: "short",
    pelt: "#fbf0d4",
    mark: "#fbe8c0",
    arms: [
      [
        [-74, -58],
        [-104, -112],
      ],
      [
        [74, -58],
        [104, -112],
      ],
    ],
  });
  const bucket = (look) =>
    placed(
      300 + 196 * look,
      188,
      1,
      22,
      inked("M-46-32H46L34 44H-34Z", "#d89a48", spray(-20, 0, 20, 40, "#ffe8b0", 0.7), 10) +
        oval(0, -32, 46, 13, COAL) +
        oval(0, -31, 37, 8, "#3aa0c4") +
        stroke("M-42-8H42M-38 20H38", 6, "#7a4418"),
      look,
    );
  const shoot = (x) =>
    placed(
      x,
      384,
      1,
      0,
      stroke("M0 6V-34", 13, COAL) +
        stroke("M0 6V-34", 7, "#8ad050") +
        inked(
          "M0-24C-8-44-26-46-38-38-30-22-14-18 0-24ZM0-30C8-50 26-52 38-44 30-28 14-24 0-30Z",
          "#8ad050",
          "",
          7,
        ),
    );
  const pour = (look) =>
    rimmed(
      [
        [300 + 236 * look, 176, 20],
        [300 + 262 * look, 220, 24],
        [300 + 262 * look, 362, 34],
      ],
      "#3aa0c4",
      "#12384c",
      8,
    );
  return (
    spray(300, 180, 320, 220, "#fbe0b0", 0.8) +
    pigment(
      fill("M-10 372C140 360 460 360 612 372V420H-10Z", "#4a2412") +
        pour(-1) +
        pour(1) +
        bearer.paint +
        [-1, 1]
          .map((look) =>
            stroke(
              `M${300 + 196 * look} 112L${300 + 160 * look} 162M${300 + 196 * look} 112L${300 + 232 * look} 166`,
              8,
              "#2a120a",
            ),
          )
          .join("") +
        rimmed(
          [
            [92, 116, 15],
            [200, 100, 20],
            [300, 124, 22],
            [400, 100, 20],
            [508, 116, 15],
          ],
          "#e8b060",
          COAL,
          9,
        ) +
        rimmed(
          [
            [190, 104, 20],
            [206, 116, 18],
          ],
          "#6a2c16",
          COAL,
          5,
        ) +
        rimmed(
          [
            [410, 104, 20],
            [394, 116, 18],
          ],
          "#6a2c16",
          COAL,
          5,
        ) +
        bucket(-1) +
        bucket(1) +
        [36, 110, 184, 416, 490, 564].map(shoot).join(""),
    ) +
    fineLines(
      bearer.lines +
        stroke("M34 240V300M44 320V350M566 240V300M556 320V350", 5, "#c8f0f8") +
        dots(
          [
            [74, 340],
            [90, 316],
            [12, 320],
            [526, 340],
            [510, 316],
            [588, 320],
          ],
          6,
          "#3aa0c4",
        ),
    )
  );
};

const deepWell = () => {
  const ring = (count, rx, ry, w, h, colour, light, from) =>
    around(count, 300, 232, rx, ry, from, from + Math.PI * 2)
      .map(([x, y]) =>
        placed(
          x,
          y,
          1,
          (Math.atan2((y - 232) / ry, (x - 300) / rx) * 180) / Math.PI + 90,
          inked(
            `M${-w} ${-h}Q0 ${-h - 9} ${w} ${-h}L${w - 6} ${h}Q0 ${h - 5} ${-w + 6} ${h}Z`,
            colour,
            spray(-w * 0.3, -h * 0.4, w, h, light, 0.8),
            8,
          ),
        ),
      )
      .join("");
  const peering = (x, y, turn, skin, colour, hair) =>
    placed(
      x,
      y,
      1,
      turn,
      inked("M-66-30C-56-74 56-74 66-30L52 24H-52Z", colour, "", 9) +
        placed(
          0,
          6,
          1.05,
          0,
          face({ at: [0, 0], size: 1, isFront: true, skin, light: "#f8b880", hair }).paint,
        ),
    );
  const peeringLines = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      placed(
        0,
        6,
        1.05,
        0,
        face({ at: [0, 0], size: 1, isFront: true, skin: COAL, light: COAL }).lines,
      ),
    );
  return (
    pigment(
      oval(300, 232, 206, 160, "#120a08") +
        ring(18, 194, 146, 33, 24, "#c8b89c", "#fffaf0", 0.1) +
        ring(14, 142, 104, 29, 18, "#7a6a5a", "#c8b498", 0.3) +
        oval(300, 236, 112, 78, "#0c0808") +
        oval(300, 244, 92, 60, "#1c7894") +
        spray(270, 230, 60, 40, "#a8ecf8", 0.95) +
        peering(116, 66, -34, "#a8582c", "#d8a03c", "short") +
        peering(484, 66, 34, "#8a4020", "#c8381c", "long") +
        rope(
          [
            [300, -10],
            [304, 90],
            [300, 188],
          ],
          13,
          "#f0d090",
          "#7a4a1c",
        ).paint +
        stroke("M268 212C268 176 332 176 332 212", 14, COAL) +
        stroke("M268 212C268 176 332 176 332 212", 7, "#d8dce0") +
        inked("M258 210H342L330 282H270Z", "#c87a34", spray(284, 240, 20, 40, "#ffd898", 0.8), 10) +
        oval(300, 211, 40, 10, "#6ad0e8"),
    ) +
    fineLines(
      rope(
        [
          [300, -10],
          [304, 90],
          [300, 188],
        ],
        13,
        "#f0d090",
        "#7a4a1c",
      ).lines +
        peeringLines(116, 66, -34) +
        peeringLines(484, 66, 34) +
        stroke("M264 232H336M268 260H332", 5, "#5a2e10") +
        stroke(
          "M224 238Q236 228 248 238M352 262Q362 254 374 262M360 232Q368 226 376 232",
          5,
          "#e0fafc",
        ),
    )
  );
};

export const TECHS = {
  Irrigation: { seed: 359, draw: ditches },
  Watering: { seed: 360, draw: yokeAndBuckets },
  "Water Well": { seed: 361, draw: deepWell },
};
