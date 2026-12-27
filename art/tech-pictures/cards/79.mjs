import { ground } from "../background.mjs";
import { face, openHand } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import {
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
  BONE,
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const goldenCollar = () => {
  const arc = (r) =>
    `M${300 - r} 158C${300 - r} ${158 + r * 1.3} ${300 + r} ${158 + r * 1.3} ${300 + r} 158`;
  const collar = `${arc(214)}L374 150C370 214 230 214 226 150Z`;
  const wearer = face({
    at: [300, 82],
    size: 1.75,
    isFront: true,
    skin: EARTH,
    light: CLAY,
    hair: "bun",
    mark: OCHRE,
  });
  const discs = around(9, 300, 158, 178, 172, Math.PI * 0.06, Math.PI * 1.06);
  return (
    spray(300, 200, 290, 200, "#d8b088", 0.7) +
    hand(54, 60, 0.6, -10, BLOOD) +
    hand(546, 60, 0.6, 10, BLOOD) +
    farHerd([
      ["stag", 80, 160, 0.22],
      ["stag", 520, 160, 0.22, -1],
    ]) +
    pigment(
      patch(
        "M6 420C20 300 90 210 210 180L250 130H350L390 180C510 210 580 300 594 420Z",
        EARTH,
        spray(300, 330, 240, 90, HIDE, 0.7) + spray(300, 170, 90, 50, SOOT, 0.9),
      ) +
        wearer.paint +
        patch(
          collar,
          BRIGHT,
          spray(200, 210, 110, 80, STRAW, 0.95) + spray(400, 320, 150, 60, HIDE, 0.7),
        ) +
        [
          [218, 116],
          [382, 116],
        ]
          .map(([x, y]) =>
            shaded(oval(x, y, 25, 25, BRIGHT), spray(x - 7, y - 8, 18, 16, CHALK, 0.8)),
          )
          .join("") +
        discs.map(([x, y]) => oval(x, y, 23, 22, BLOOD)).join(""),
    ) +
    fineLines(
      wearer.lines +
        within(
          fill(collar, COAL),
          stroke(arc(142), 11, BLOOD) +
            stroke(arc(100), 8, SOOT) +
            strokes(
              around(23, 300, 158, 104, 100, 0, Math.PI).map(([x, y]) => [
                x,
                y,
                (x - 300) * 0.24,
                (y - 158) * 0.24,
              ]),
              8,
              CHALK,
            ),
        ) +
        discs
          .map(([x, y]) =>
            strokes(
              around(4, 0, 0, 14, 14, 0.4, Math.PI + 0.4).map(([dx, dy]) => [
                x - dx,
                y - dy,
                dx * 2,
                dy * 2,
              ]),
              5,
              STRAW,
            ),
          )
          .join("") +
        dots(
          [
            [218, 116],
            [382, 116],
          ],
          8,
          BLOOD,
        ) +
        dots(
          around(17, 300, 158, 210, 208, 0.12, Math.PI + 0.12).map(([x, y]) => [x, y + 28]),
          6,
          CREAM,
        ),
    )
  );
};

const beatenSheet = () => {
  const smith = inPose("standing", {
    at: [464, 262],
    size: 0.98,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [52, -58],
        [96, -20],
      ],
      [
        [26, -138],
        [66, -178],
      ],
    ],
  });
  const boy = inPose("sitting", {
    at: [64, 342],
    size: 0.68,
    skin: CLAY,
    light: STRAW,
    pelt: BLOOD,
    hair: "bun",
    arms: [
      [
        [44, -44],
        [84, -22],
      ],
      [
        [40, -30],
        [78, -6],
      ],
    ],
  });
  const sheet = [
    [
      [118, 238, 22],
      [190, 246, 30],
      [280, 232, 34],
      [364, 244, 20],
    ],
  ];
  const stoneShape =
    "M140 262C200 246 300 248 344 262 338 300 348 350 366 404H112C132 350 144 306 140 262Z";
  return (
    spray(240, 220, 260, 200, "#c2662f", 0.95) +
    spray(240, 210, 150, 110, "#f0c070", 0.7) +
    hand(48, 56, 0.54, -10, OCHRE) +
    farHerd([["bison", 560, 60, 0.36, -1]], CLAY, 0.5) +
    pigment(
      patch(
        stoneShape,
        "#7d7166",
        spray(220, 270, 110, 30, STRAW, 0.95) + spray(250, 400, 150, 80, COAL, 0.85),
      ) +
        bulk(sheet, BRIGHT, { light: CHALK, shade: RED_OCHRE }) +
        limb(
          [
            [338, 124, 16],
            [420, 78, 15],
          ],
          OCHRE,
        ) +
        patch("M302 96 362 62 398 122 338 154Z", "#8d8073", spray(326, 90, 34, 26, CHALK, 0.9)) +
        limbs(
          [
            [
              [384, 236, 11],
              [340, 238, 10],
            ],
            [
              [384, 252, 11],
              [340, 252, 10],
            ],
          ],
          SOOT,
        ) +
        smith.paint +
        boy.paint +
        patch(
          "M96 310 150 326 152 352 96 372C80 350 80 330 96 310Z",
          HIDE,
          spray(110, 330, 20, 24, CLAY, 0.9),
        ) +
        ground(402, COAL),
    ) +
    fineLines(
      smith.lines +
        boy.lines +
        strokes(
          [
            [180, 196, -22, -40],
            [214, 184, -10, -50],
            [252, 180, 4, -54],
            [288, 188, 18, -44],
            [148, 216, -34, -22],
          ],
          8,
          STRAW,
        ) +
        dots(
          [
            [140, 130],
            [186, 90],
            [236, 80],
            [282, 110],
            [110, 180],
            [212, 116],
            [158, 166],
            [262, 60],
            [96, 116],
          ],
          6,
          OCHRE,
        ) +
        strokes(
          [
            [150, 246, 40, 4],
            [230, 242, 46, -4],
            [300, 236, 34, 4],
          ],
          6,
          CHALK,
        ) +
        stroke("M270 52C280 32 300 20 322 18M288 70C294 52 308 42 326 38", 6, CREAM) +
        stroke("M150 300 196 312 236 300 262 330 310 336", 5, COAL) +
        stroke("M104 322V364M116 324V360", 5, STRAW),
    )
  );
};

const nuggetsInHand = () => {
  const palm = openHand({
    at: [440, 236],
    size: 2.05,
    turn: -90,
    flip: 1,
    skin: COAL,
    light: HIDE,
    long: 120,
  });
  const lump = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      patch(
        "M-44 6C-58-20-34-44-12-38 4-56 40-46 42-22 62-6 50 28 26 30 14 48-18 46-26 32-40 32-48 20-44 6Z",
        BRIGHT,
        spray(-14, -20, 40, 30, CHALK, 0.95) + spray(20, 34, 50, 26, HIDE, 0.9),
      ),
    );
  const pebbles = [
    [40, 50, 26, 18],
    [96, 30, 18, 13],
    [560, 60, 28, 20],
    [506, 34, 18, 13],
    [48, 372, 28, 18],
    [104, 388, 18, 12],
    [552, 376, 26, 18],
  ];
  return (
    spray(300, 220, 310, 200, "#e8b888", 0.6) +
    farHerd([["bison", 200, 40, 0.4]]) +
    pigment(
      pebbles.map(([x, y, rx, ry]) => stone(x, y, rx, ry, "#6b5d50", BONE)).join("") +
        palm.paint +
        lump(282, 178, 1.15, 0) +
        lump(382, 226, 1.05, 70) +
        lump(286, 290, 1.1, 160),
    ) +
    fineLines(
      palm.lines +
        strokes(
          [
            [262, 160, 22, -8],
            [370, 204, 20, -6],
            [272, 270, 20, -6],
          ],
          7,
          CHALK,
        ) +
        dots(
          [
            [304, 196],
            [398, 246],
            [308, 306],
            [270, 200],
            [360, 236],
          ],
          5,
          HIDE,
        ) +
        strokes(
          [
            [210, 110, -14, -22],
            [250, 96, -4, -26],
            [430, 146, 16, -20],
            [200, 352, -16, 18],
          ],
          7,
          STRAW,
        ) +
        dots(
          [
            [150, 60],
            [470, 80],
            [150, 372],
            [480, 350],
            [520, 340],
          ],
          6,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  "Gold Ornaments": { seed: 232, draw: goldenCollar },
  "Metal Working": { seed: 233, draw: beatenSheet },
  "Gold Nuggets": { seed: 234, draw: nuggetsInHand },
};
