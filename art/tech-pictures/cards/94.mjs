import { hut } from "../camp_parts.mjs";
import { pointsAlong } from "../crafts.mjs";
import { painted, lined } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  strokes,
  faded,
  fineLines,
} from "../paint.mjs";
import { limbs, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { sheep } from "../field_parts.mjs";
import { ox, goat, steed } from "../beasts.mjs";

const rearingHorse = () => {
  const body = [
    [
      [196, 262, 96],
      [250, 214, 100],
      [318, 160, 104],
    ],
    [
      [186, 280, 78],
      [226, 330, 38],
      [178, 352, 24],
      [170, 392, 20],
    ],
    [
      [318, 160, 96],
      [364, 100, 64],
      [386, 62, 50],
    ],
    [
      [384, 62, 50],
      [422, 84, 40],
      [446, 112, 32],
    ],
    [
      [366, 44, 15],
      [364, 22, 14],
      [372, 8, 5],
    ],
    [
      [340, 188, 52],
      [414, 186, 28],
      [424, 238, 20],
      [408, 262, 18],
    ],
  ];
  const mane = pointsAlong([
    [286, 98],
    [318, 62],
    [348, 28],
  ]);
  return (
    spray(280, 220, 290, 220, "#d8a868", 0.7) +
    faded(
      [0, 1, 2, 3]
        .map(
          (k) =>
            steed(470 + k * 34, 330 + (k % 2) * 16, 0.17, 1, {
              coat: "#4a2a1c",
              light: "#4a2a1c",
              shade: "#4a2a1c",
            }).paint,
        )
        .join(""),
      0.85,
    ) +
    pigment(
      rimmed(
        [
          [152, 246, 30],
          [92, 232, 40],
          [54, 290, 34],
          [50, 350, 8],
        ],
        "#17100c",
        "#17100c",
        0,
      ) +
        rimmedLimbs(
          [
            [
              [204, 286, 62],
              [278, 326, 34],
              [244, 360, 22],
              [250, 394, 19],
            ],
            [
              [334, 170, 46],
              [392, 134, 26],
              [446, 160, 19],
              [448, 184, 17],
            ],
          ],
          "#8c4418",
          COAL,
          9,
        ) +
        shaded(
          rimmedLimbs(body, "#d0802c", COAL, 11),
          spray(330, 140, 90, 70, "#f8d088", 0.9) + spray(190, 330, 80, 70, "#5a240c", 0.9),
        ) +
        limbs(
          [
            [
              [178, 352, 22],
              [170, 392, 20],
            ],
            [
              [423, 236, 20],
              [408, 262, 18],
            ],
          ],
          COAL,
        ) +
        strokes(
          mane.filter((unused, k) => k % 2 === 0).map(([x, y]) => [x + 16, y + 14, -34, -25]),
          15,
          COAL,
        ),
    ) +
    fineLines(
      oval(402, 66, 8, 7, CREAM) +
        oval(404, 66, 4, 4, COAL) +
        oval(452, 110, 4, 5, COAL) +
        stroke("M436 130 454 126", 5, COAL) +
        stroke("M452 86Q474 80 484 90M462 102Q484 100 494 110", 5, "#8c4418") +
        strokes(
          mane.filter((unused, k) => k % 3 === 0).map(([x, y]) => [x + 4, y + 4, -18, -13]),
          4,
          "#e8a850",
        ) +
        dots(
          [
            [110, 384],
            [84, 366],
            [300, 392],
            [324, 372],
            [130, 356],
            [60, 392],
            [352, 390],
          ],
          8,
          "#5a2c18",
        ) +
        stroke("M20 398H400", 6, "#5a2c18"),
    )
  );
};

const flockOnTheMove = () => {
  const path = [
    [306, 128, 0.17],
    [326, 142, 0.18],
    [298, 154, 0.2],
    [334, 166, 0.22],
    [286, 178, 0.24],
    [328, 196, 0.26],
    [380, 206, 0.27],
    [290, 216, 0.28],
    [350, 232, 0.31],
    [412, 246, 0.33],
    [310, 262, 0.35],
    [470, 282, 0.37],
    [386, 288, 0.38],
    [296, 318, 0.42],
    [452, 338, 0.45],
    [366, 354, 0.47],
    [540, 350, 0.46],
  ];
  const beasts = path.map(([x, y, size], k) =>
    k % 4 === 2
      ? goat(x, y, size * 1.15, -1, { coat: "#2a1510", light: "#8c5030", shade: "#17100c" })
      : sheep(x, y, size, -1, {
          wool: k % 5 === 3 ? "#b0683a" : "#f8f0dc",
          skin: "#2a1510",
          curl: "#a88464",
        }),
  );
  const herder = inPose("standing", {
    at: [104, 250],
    size: 0.98,
    look: 1,
    skin: "#7a2c18",
    light: "#d07040",
    pelt: "#e8b040",
    arms: [
      [
        [26, -30],
        [60, -44],
      ],
      [
        [-10, -30],
        [30, -20],
      ],
    ],
  });
  return (
    pigment(
      fill("M-10 110H612V-10H-10Z", "#e0a050") +
        oval(312, 74, 34, 34, "#fbe08c") +
        fill("M-10 60C100 40 220 90 290 128 230 190 210 280 160 420H-10Z", "#5a6a28") +
        fill("M612 40C500 40 390 90 326 128 420 190 540 240 612 290Z", "#3a5428") +
        fill("M290 126H326C420 190 540 240 612 290V420H150C210 280 230 190 290 126Z", "#d89850"),
    ) +
    pigment(
      hut(470, 104, 0.62, "#f0dcb0", "#fff") +
        hut(540, 116, 0.72, "#f0dcb0", "#fff") +
        painted(beasts) +
        herder.paint +
        rimmed(
          [
            [166, 104, 12],
            [162, 206, 11],
            [160, 396, 10],
          ],
          "#e0b070",
          COAL,
          6,
        ) +
        rimmed(
          [
            [166, 106, 12],
            [178, 84, 12],
            [194, 94, 9],
          ],
          "#e0b070",
          COAL,
          6,
        ),
    ) +
    fineLines(
      lined(beasts) + herder.lines + strokes(tufts(5, 26, 6, 150, 190, 230, 2, -14), 4, "#9aa848"),
    )
  );
};

const roundPen = () => {
  const ring = around(26, 300, 214, 250, 150, Math.PI * 0.62, Math.PI * 2.38);
  const post = ([x, y]) =>
    rimmed(
      [
        [x, y + 14, 15],
        [x, y - 36, 13],
      ],
      "#b0703a",
      COAL,
      7,
    );
  const back = ring.filter(([, y]) => y < 214);
  const front = ring.filter(([, y]) => y >= 214);
  const rail = (points, lift) => `M${points.map(([x, y]) => `${x} ${y - lift}`).join("L")}`;
  const left = front.filter(([x]) => x < 300);
  const right = front.filter(([x]) => x >= 300);
  const beasts = [
    ox(212, 138, 0.58, 1, { coat: "#a4401c", light: "#e89050", shade: "#5a2010", reach: 1 }),
    sheep(404, 144, 0.48, -1, { wool: "#fbf4e2", skin: "#2a1510", curl: "#a88464" }),
    goat(150, 238, 0.62, 1, { coat: "#17100c", light: "#6a4430", shade: "#17100c" }),
    ox(430, 238, 0.58, -1, {
      coat: "#fbf0d8",
      light: "#f8e0b0",
      shade: "#c8a070",
      reach: 0.8,
      patches: oval(0, -10, 40, 40, "#8c3a18"),
    }),
    sheep(306, 214, 0.42, 1, { wool: "#fbf4e2", skin: "#2a1510", curl: "#a88464" }),
  ];
  const keeper = inPose("front", {
    at: [300, 342],
    size: 0.45,
    skin: "#c2562f",
    light: "#f0a060",
    pelt: "#1f7a78",
    hair: "short",
    arms: [
      [
        [-52, -60],
        [-96, -64],
      ],
      [
        [52, -60],
        [96, -64],
      ],
    ],
  });
  return (
    spray(300, 214, 320, 210, "#c98a2e", 0.8) +
    pigment(
      oval(300, 214, 246, 146, "#e8b848") +
        stroke(rail(back, 18), 9, "#8c4a1c") +
        stroke(rail(back, 0), 9, "#8c4a1c") +
        back.map(post).join("") +
        painted(beasts) +
        [left, right]
          .map(
            (side) =>
              stroke(rail(side, 18), 16, COAL) +
              stroke(rail(side, 0), 16, COAL) +
              stroke(rail(side, 18), 9, "#d8904c") +
              stroke(rail(side, 0), 9, "#d8904c"),
          )
          .join("") +
        front.map(post).join("") +
        keeper.paint,
    ) +
    fineLines(
      lined(beasts) + keeper.lines + strokes(tufts(8, 40, 110, 130, 380, 170, 14, 5), 3, "#a87420"),
    )
  );
};

export const TECHS = {
  Horse: { seed: 277, draw: rearingHorse },
  Pastoralism: { seed: 278, draw: flockOnTheMove },
  "Animal Husbandry": { seed: 279, draw: roundPen },
};
