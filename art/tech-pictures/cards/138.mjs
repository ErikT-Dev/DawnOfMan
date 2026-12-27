import { blaze } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import { stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { bar, box, puffs, sparks } from "../workshop_parts.mjs";
import { fighter } from "../realm_parts.mjs";

const dungForked = () => {
  const farmer = fighter(350, 388, 1.2, 1, {
    tunic: "#d8a02c",
    trim: "#8a3c14",
    skin: "#7a3a20",
    hair: "short",
    held:
      bar(-62, -84, 96, -168, 9, "#f0c890", 7) +
      puffs(
        [
          [126, -224, 20],
          [154, -214, 22],
          [138, -240, 16],
        ],
        "#5a3418",
      ) +
      stroke("M78-196 114-140M80-194 122-228M96-168 148-202M112-142 166-176", 15, COAL) +
      stroke("M78-196 114-140M80-194 122-228M96-168 148-202M112-142 166-176", 7, "#c8d4e0"),
    arms: [
      [
        [-34, -104],
        [-16, -108],
      ],
      [
        [30, -112],
        [54, -146],
      ],
    ],
  });
  const heap = [
    [40, 350, 50],
    [104, 352, 52],
    [168, 352, 50],
    [226, 366, 38],
    [66, 300, 46],
    [128, 296, 48],
    [186, 316, 36],
    [96, 252, 40],
    [142, 252, 30],
  ];
  const sprout = (x, size) =>
    placed(
      x,
      392,
      size,
      0,
      bar(0, 0, 0, -56, 9, "#4a8a24", 7) +
        inked("M0-26C-10-56-34-60-50-52-44-30-22-18 0-26Z", "#7ac83c", "", 7) +
        inked("M0-42C8-76 34-80 52-70 46-48 22-34 0-42Z", "#7ac83c", "", 7),
    );
  return (
    spray(320, 200, 300, 200, "#ffe0a0", 0.8) +
    pigment(
      inked(
        "M-20 172C10 92 92 86 122 140L118 236H92L88 200 40 206 36 262H8L-20 220Z",
        "#fbf0d8",
        oval(36, 146, 28, 22, "#5a2c14") + oval(92, 184, 18, 14, "#5a2c14"),
        10,
      ) +
        rimmed(
          [
            [112, 128, 10],
            [140, 160, 10],
            [136, 204, 17],
          ],
          "#fbf0d8",
        ) +
        fill("M-10 384H612V420H-10Z", "#4a2412") +
        puffs(heap, "#5a3418") +
        heap
          .map(([x, y, r]) => spray(x - r * 0.3, y - r * 0.4, r * 0.6, r * 0.4, "#c88a50", 0.8))
          .join("") +
        strokes(tufts(5, 26, 30, 262, 180, 110, 20, -8), 6, "#e8b858"),
    ) +
    pigment(farmer.paint) +
    fineLines(farmer.lines) +
    pigment(
      sprout(452, 0.8) +
        sprout(520, 1.05) +
        sprout(578, 0.9) +
        [
          [156, 214],
          [196, 246],
          [60, 226],
          [212, 196],
          [176, 176],
        ]
          .map(
            ([x, y]) =>
              oval(x, y, 6, 5, COAL) +
              oval(x - 5, y - 6, 6, 3, "#ffffff") +
              oval(x + 5, y - 6, 6, 3, "#ffffff"),
          )
          .join(""),
    )
  );
};

const terracedSlope = () => {
  const steps = [0, 1, 2, 3, 4];
  const terrace = (k) => {
    const [left, right, top] = [-20, 190 + k * 92, 88 + k * 62];
    const wall = `M${left} ${top + 24}Q${right * 0.6} ${top + 40} ${right} ${top + 18}V${top + 72}Q${right * 0.6} ${top + 94} ${left} ${top + 78}Z`;
    const field = `M${left} ${top - 8}Q${right * 0.6} ${top + 4} ${right} ${top + 18}Q${right * 0.6} ${top + 42} ${left} ${top + 26}Z`;
    const blocks = Array.from(
      { length: Math.ceil(right / 38) },
      (unused, j) => `M${j * 38 + (k % 2) * 16} ${top + 34}v44`,
    ).join("");
    return (
      inked(
        wall,
        "#b07a48",
        spray(right * 0.5, top + 50, right * 0.5, 24, "#f0c890", 0.6) +
          stroke(
            `${blocks}M${left} ${top + 56}Q${right * 0.6} ${top + 70} ${right} ${top + 46}`,
            5,
            "#5a3418",
          ),
        9,
      ) + inked(field, k % 2 === 0 ? "#78b838" : "#e8c83c", "", 9)
    );
  };
  const plants = steps.flatMap((k) =>
    Array.from({ length: 3 + k * 2 }, (unused, j) => [
      26 + j * 46,
      108 + k * 62 + Math.min(14, j * 3),
      0,
      -20,
    ]),
  );
  const digger = fighter(540, 300, 0.62, -1, {
    tunic: "#d8301c",
    skin: "#7a3a20",
    hair: "short",
    held:
      bar(-10, -84, 84, -190, 9, "#8a5028", 7) +
      inked("M70-196 96-210 116-168 96-158Z", "#5a6470", "", 7),
    arms: [
      [
        [30, -114],
        [32, -134],
      ],
    ],
  });
  return (
    spray(330, 190, 300, 200, "#fff8e0", 0.8) +
    pigment(
      inked("M-20 420V60Q40 34 110 50C240 110 380 250 620 330V420Z", "#8a5c34", "", 11) +
        steps.map(terrace).join("") +
        strokes(plants, 8, "#2c6a24") +
        limb(
          [
            [420, -10, 46],
            [400, 60, 42],
            [450, 120, 44],
            [560, 150, 46],
            [620, 180, 50],
          ],
          "#1c5a78",
        ) +
        limb(
          [
            [420, -10, 32],
            [400, 60, 30],
            [450, 120, 32],
            [560, 150, 34],
            [620, 180, 38],
          ],
          "#48b0d0",
        ) +
        [
          [270, 96],
          [320, 128],
        ]
          .map(
            ([x, y]) =>
              box(x - 13, y - 26, 26, 36, "#a8602c", "", 7) +
              oval(x, y - 26, 17, 8, COAL) +
              oval(x, y - 26, 12, 5, "#f8d8a0"),
          )
          .join("") +
        digger.paint,
    ) +
    fineLines(digger.lines + stroke("M414 20Q408 50 424 84M470 122Q510 140 550 144", 5, "#ffffff"))
  );
};

const forestFire = () => {
  const tree = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      bar(0, 0, 0, -50, 17, "#8a5028") +
        puffs(
          [
            [-28, -74, 28],
            [28, -74, 28],
            [0, -104, 32],
            [0, -70, 28],
          ],
          "#4a9a34",
        ) +
        spray(-12, -106, 26, 20, "#c8f080", 0.8),
    );
  const stump = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      inked(
        "M-22 0-16-44-4-34 4-50 14-36 18 0Z",
        "#3a3230",
        stroke("M-6-26V-6M6-30V-8", 5, "#ff6a1c"),
        9,
      ),
    );
  const fires = [
    [560, 128, 0.8],
    [494, 170, 0.95],
    [424, 212, 1.05],
    [346, 254, 1.15],
    [262, 300, 1.25],
    [172, 346, 1.35],
    [74, 392, 1.4],
  ];
  const bearer = fighter(470, 396, 0.88, -1, {
    tunic: "#f0c890",
    trim: "#8a3c14",
    skin: "#a85a30",
    hair: "short",
    held: bar(44, -120, 78, -180, 11, "#8a5028", 7) + placed(80, -184, 0.6, 14, blaze(0, 0, 1)),
    arms: [
      [
        [26, -108],
        [46, -124],
      ],
    ],
  });
  return (
    spray(300, 230, 330, 200, "#ff8a2c", 1) +
    pigment(
      inked("M-20 420V380L620 110V420Z", "#8a8078", spray(420, 340, 200, 80, "#c8c0b8", 0.6), 4) +
        [
          [60, 150, 1],
          [150, 120, 1],
          [246, 128, 1],
          [340, 110, 0.9],
          [430, 92, 0.8],
          [100, 244, 1.1],
          [204, 222, 1.05],
          [306, 190, 0.95],
          [20, 262, 1],
        ]
          .map((spot) => tree(...spot))
          .join("") +
        fires.map((spot) => blaze(...spot)).join("") +
        [
          [562, 218, 0.8],
          [390, 306, 0.95],
          [270, 384, 1.1],
          [560, 330, 1.1],
          [370, 396, 1.05],
        ]
          .map((spot) => stump(...spot))
          .join("") +
        bearer.paint,
    ) +
    fineLines(bearer.lines + sparks(5, 26, 300, 170, 290, 120))
  );
};

export const TECHS = {
  Fertilizer: { seed: 413, draw: dungForked },
  "Altering Land": { seed: 414, draw: terracedSlope },
  "Slash-and-Burn": { seed: 415, draw: forestFire },
};
