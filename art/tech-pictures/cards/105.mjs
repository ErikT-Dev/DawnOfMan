import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { steed } from "../beasts.mjs";
import { bar, wheel } from "../workshop_parts.mjs";

const GALLOP = {
  near: [
    [
      [-76, -4, 48],
      [-124, 30, 22],
      [-172, 66, 14],
    ],
    [
      [50, 0, 36],
      [104, 22, 19],
      [152, 2, 14],
    ],
  ],
  far: [
    [
      [-60, 6, 34],
      [-92, 60, 18],
      [-140, 96, 13],
    ],
    [
      [44, 6, 30],
      [92, 56, 17],
      [134, 70, 13],
    ],
  ],
};

const warChariot = () => {
  const horse = (x, y, coat, light, shade) =>
    steed(x, y, 0.98, 1, { coat, light, shade, mane: "#17100c", ...GALLOP });
  const far = horse(424, 170, "#f0e0c0", "#fffaf0", "#b89870");
  const near = horse(378, 212, "#a43a1c", "#e88048", "#5a1c10");
  const looks = { light: "#d88850", size: 0.62 };
  const driver = inPose("standing", {
    ...looks,
    at: [176, 196],
    skin: "#8c3a1c",
    pelt: "#e8b040",
    hair: "short",
    arms: [
      [
        [44, -60],
        [88, -46],
      ],
      [
        [40, -48],
        [92, -34],
      ],
    ],
  });
  const archer = inPose("standing", {
    ...looks,
    at: [98, 190],
    skin: "#3a160e",
    pelt: "#c8281a",
    hair: "bun",
    arms: [
      [
        [50, -92],
        [104, -98],
      ],
      [
        [-34, -92],
        [14, -98],
      ],
    ],
  });
  return (
    spray(300, 330, 330, 90, "#a86a38", 0.7) +
    spray(40, 330, 120, 90, "#8a5a34", 0.6) +
    pigment(
      stroke("M-10 384C160 374 420 390 612 380", 16, "#6a3c20") +
        far.paint +
        bar(150, 280, 380, 214, 11, "#5a2c14") +
        near.paint +
        archer.paint +
        driver.paint +
        rimmed(
          [
            [158, 66, 5],
            [178, 92, 10],
            [180, 128, 12],
            [178, 164, 10],
            [158, 190, 5],
          ],
          "#e0a040",
          COAL,
          6,
        ) +
        inked(
          "M44 206C100 196 170 200 226 188 236 230 226 266 206 286H66C48 262 42 234 44 206Z",
          "#e0a030",
          spray(110, 220, 60, 30, "#fff0b8", 0.9),
          10,
        ) +
        wheel(128, 306, 70, 6, { wood: "#a4401c", light: "#f4c060", from: 0.3 }),
    ) +
    fineLines(
      far.lines +
        near.lines +
        archer.lines +
        driver.lines +
        stroke("M232 168C330 150 420 140 524 172M236 178C330 174 400 180 486 206", 5, "#2a120a") +
        stroke("M158 66 108 128 158 190", 3.5, "#fbf0d8") +
        stroke("M100 128H214", 5, COAL) +
        fill("M212 118 232 128 212 138Z", "#4a5a68") +
        stroke("M62 236 84 222 106 236 128 222 150 236 172 222 194 236 214 220", 7, "#a4201a") +
        stroke("M14 300Q30 286 26 270M4 344Q22 332 34 340M30 372H4", 6, "#7a4a28"),
    )
  );
};

const sixSpokes = () =>
  spray(300, 204, 320, 220, "#2a0c08", 0.6) +
  pigment(
    placed(
      66,
      324,
      1,
      -14,
      inked(
        "M-74 0C-74-44-40-74 0-74L-14-30 12-4-10 30 0 74C-44 72-74 42-74 0Z",
        "#8a5a30",
        spray(-40, -20, 40, 50, "#d8a060", 0.8),
        9,
      ) + stroke("M-60-34 -10-50M-68 8 0 4M-52 46 -10 40", 5, "#3a1c10"),
    ) +
      wheel(306, 204, 178, 6, {
        wood: "#f0c878",
        light: "#a4501c",
        hub: "#17100c",
        from: Math.PI / 2,
      }) +
      rimmedLimbs(
        [
          [
            [640, 330, 62],
            [560, 306, 50],
            [506, 276, 42],
          ],
        ],
        "#4a1a10",
        COAL,
        9,
      ) +
      [
        [-20, -30],
        [-4, -36],
        [12, -34],
        [26, -24],
      ]
        .map(([dx, dy]) =>
          bar(500 + dx * 0.4, 272 + dy * 0.5, 470 + dx * 0.9, 262 + dy, 15, "#4a1a10", 7),
        )
        .join(""),
  ) +
  fineLines(
    around(6, 306, 204, 164, 164, 0)
      .map(([x, y]) => dots([[x, y]], 6, "#17100c"))
      .join("") + stroke("M556 330 566 284M572 336 582 290", 6, CREAM),
  );

const spinningBowl = () => {
  const palm = (look) => {
    const skin = look > 0 ? "#5a1f12" : "#7a2c16";
    return placed(
      300 - look * 100,
      150,
      1,
      0,
      rimmed(
        [
          [-240, 60, 70],
          [-120, 26, 58],
          [-36, 0, 50],
        ],
        skin,
        COAL,
        9,
      ) +
        [
          [-34, 30, -62],
          [-12, 40, -42],
          [8, 42, -20],
          [28, 36, 2],
        ]
          .map(([y, reach, tip]) =>
            rimmed(
              [
                [-44, y * 0.8, 24],
                [reach * 0.3, y - 10, 20],
                [reach * 0.7, tip + 8, 15],
              ],
              skin,
              COAL,
              7,
            ),
          )
          .join(""),
      look,
    );
  };
  return (
    spray(300, 220, 330, 200, "#7a3c14", 0.7) +
    pigment(
      bar(300, 290, 300, 372, 34, "#6a3418") +
        oval(300, 378, 190, 30, COAL) +
        oval(300, 374, 180, 23, "#8a6a50") +
        oval(300, 296, 216, 42, COAL) +
        oval(300, 288, 206, 35, "#a88868") +
        oval(300, 286, 170, 25, "#c8aa84") +
        inked(
          "M178 104C184 190 214 262 254 288H346C386 262 416 190 422 104Z",
          "#c8502a",
          spray(262, 160, 60, 110, "#f8b078", 0.95),
          10,
        ) +
        oval(300, 104, 126, 34, COAL) +
        oval(300, 104, 116, 26, "#e88a58") +
        oval(300, 110, 98, 18, "#5a1c10") +
        palm(1) +
        palm(-1) +
        rimmed(
          [
            [640, 250, 54],
            [566, 330, 38],
            [540, 362, 32],
            [480, 372, 28],
            [452, 374, 22],
          ],
          "#5a1f12",
          COAL,
          8,
        ),
    ) +
    fineLines(
      stroke(
        "M214 196Q300 224 386 196M226 226Q300 252 374 226M242 254Q300 276 358 254",
        6,
        "#7a2412",
      ) +
        stroke("M128 306Q180 326 250 330M472 306Q440 322 390 328", 6, "#fbf0d8") +
        stroke("M150 52Q200 26 260 24M450 52Q400 26 340 24", 8, "#7a2c16") +
        strokes(
          [
            [436, 362, 0, 9],
            [446, 360, 0, 9],
            [456, 358, 0, 9],
          ],
          5,
          COAL,
        ) +
        strokes(
          [
            [580, 286, 24, 16],
            [570, 300, 24, 16],
          ],
          6,
          CREAM,
        ) +
        strokes(
          [
            [70, 170, 8, 38],
            [94, 164, 8, 38],
            [530, 170, -8, 38],
            [506, 164, -8, 38],
          ],
          6,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  Chariot: { seed: 310, draw: warChariot },
  Spoke: { seed: 311, draw: sixSpokes },
  "Potters Wheel": { seed: 312, draw: spinningBowl },
};
