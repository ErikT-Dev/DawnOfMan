import { lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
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
import { bulk, farHerd, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const lightOnTheCape = () => {
  const window = (x, y, size = 1) =>
    patch(
      `M${x - 9 * size} ${y + 16 * size}V${y}C${x - 9 * size} ${y - 14 * size} ${x + 9 * size} ${y - 14 * size} ${x + 9 * size} ${y}V${y + 16 * size}Z`,
      SOOT,
    );
  const storey = (x, y, half, tall) =>
    patch(
      `M${x - half} ${y}H${x + half}V${y + tall}H${x - half}Z`,
      CREAM,
      spray(x - half * 0.5, y + tall * 0.4, half * 0.8, tall * 0.8, CHALK, 1) +
        spray(x + half, y + tall * 0.7, half * 0.8, tall, CLAY, 0.9),
    ) +
    limb(
      [
        [x - half - 6, y, 13],
        [x + half + 6, y, 13],
      ],
      OCHRE,
    );
  return (
    pigment(
      patch("M-10-10H610V24L172 86 610 214V300H-10Z", COAL, spray(120, 100, 200, 190, HIDE, 0.8)) +
        patch(
          "M-10 286C150 276 440 278 610 288V420H-10Z",
          BLOOD,
          spray(460, 300, 200, 30, RUST, 0.8) + spray(300, 410, 330, 50, SOOT, 0.9),
        ) +
        patch(
          "M-10 420V356C40 334 90 326 160 326 240 326 282 356 310 420Z",
          SOOT,
          spray(120, 340, 120, 24, HIDE, 1),
        ) +
        storey(156, 252, 78, 84) +
        storey(156, 176, 54, 74) +
        storey(156, 122, 34, 54) +
        limbs(
          [
            [
              [128, 118, 9],
              [130, 64, 9],
            ],
            [
              [184, 118, 9],
              [182, 64, 9],
            ],
          ],
          OCHRE,
        ) +
        blaze(156, 116, 0.52) +
        patch("M116 66 156 22 196 66Z", RED_OCHRE, spray(144, 48, 26, 18, RUST, 1)) +
        window(156, 202) +
        window(156, 142, 0.8) +
        patch("M136 336V296C138 272 174 272 176 296V336Z", SOOT) +
        patch(
          "M394 280C430 292 520 292 560 276 552 310 526 322 480 322S408 314 394 280Z",
          OCHRE,
          spray(440, 292, 60, 18, STRAW, 1),
        ) +
        limb(
          [
            [482, 288, 8],
            [480, 176, 7],
          ],
          HIDE,
        ) +
        patch(
          "M488 178C534 200 546 236 536 264L488 270Z",
          RED_OCHRE,
          spray(504, 210, 24, 34, RUST, 1),
        ) +
        patch("M474 188 420 264 474 268Z", CREAM),
    ) +
    hand(562, 118, 0.5, 10, BLOOD) +
    farHerd([["stag", 440, 104, 0.24, -1]], HIDE, 0.45) +
    fineLines(
      ripples(
        [
          [330, 346, 8, 8],
          [360, 376, 7, 8],
          [330, 402, 9, 7],
          [12, 312, 2, 7],
          [268, 316, 3, 7],
          [566, 316, 2, 7],
        ],
        6,
        CREAM,
      ) +
        dots(
          [
            [40, 40],
            [84, 90],
            [30, 150],
            [70, 220],
            [260, 24],
            [340, 20],
            [300, 180],
            [360, 230],
            [250, 220],
            [420, 200],
            [560, 240],
            [440, 16],
          ],
          4.6,
          CREAM,
        ) +
        dots(
          [
            [110, 262],
            [202, 262],
            [120, 186],
            [192, 186],
          ],
          4.6,
          HIDE,
        ) +
        strokes(
          [
            [410, 306, 18, 4],
            [500, 308, 18, -2],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const jarsOverTheSea = () => {
  const jar = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      stroke("M-12-46C-38-46-34-18-24-14M12-46C38-46 34-18 24-14", 7, colour) +
        patch(
          "M-13-58H13L11-40C36-26 32 16 14 40H-14C-32 16-36-26-11-40Z",
          colour,
          spray(-10, -16, 22, 34, CHALK, 0.9) + spray(20, 24, 24, 30, SOOT, 0.7),
        ),
    );
  const small = (x, look, sail, light, mark) =>
    placed(
      x,
      226,
      1,
      0,
      limb(
        [
          [0, 0, 8],
          [0, -138, 7],
        ],
        HIDE,
      ) +
        limb(
          [
            [-62, -132, 9],
            [62, -132, 9],
          ],
          OCHRE,
        ) +
        patch(
          "M-58-128H58C70-94 68-64 56-34H-56C-68-64-70-94-58-128Z",
          sail,
          spray(-20, -100, 50, 40, light, 1) + spray(40, -40, 40, 40, SOOT, 0.6),
        ) +
        limbs(
          [
            [
              [-60, -98, 11],
              [60, -98, 11],
            ],
            [
              [-62, -64, 11],
              [62, -64, 11],
            ],
          ],
          mark,
        ) +
        [-48, -16, 16, 48].map((dx, k) => jar(dx, -8, 0.5, k % 2 === 0 ? RUST : STRAW)).join("") +
        patch(
          "M-108-22C-80 4 80 4 108-22 104 26 74 48 0 48S-104 26-108-22Z",
          CLAY,
          spray(-30, 4, 70, 18, STRAW, 1),
        ),
      look,
    );
  return (
    spray(300, 110, 330, 160, "#a4683a", 0.8) +
    hand(560, 40, 0.42, 10, OCHRE) +
    farHerd([["stag", 40, 44, 0.2]], CLAY, 0.5) +
    pigment(
      patch(
        "M-10 232C150 222 440 224 610 234V420H-10Z",
        EARTH,
        spray(300, 250, 320, 30, HIDE, 1) + spray(300, 410, 330, 60, COAL, 0.9),
      ) +
        small(104, 1, CREAM, CHALK, BLOOD) +
        small(496, -1, OCHRE, CHALK, HIDE) +
        limb(
          [
            [300, 300, 13],
            [300, 14, 11],
          ],
          HIDE,
        ) +
        limb(
          [
            [172, 34, 14],
            [428, 34, 14],
          ],
          OCHRE,
        ) +
        patch(
          "M184 42H416C442 100 440 160 414 212H186C160 160 158 100 184 42Z",
          BLOOD,
          spray(250, 90, 100, 70, RUST, 1) + spray(380, 200, 80, 60, SOOT, 0.8),
        ) +
        dots(around(12, 300, 108, 54, 50), 8, CREAM) +
        shaded(oval(300, 108, 30, 28, BRIGHT), spray(292, 100, 22, 18, CHALK, 1)) +
        [168, 234, 300, 366, 432]
          .map((x, k) => jar(x, 280, 1, [CLAY, CREAM, RUST, CREAM, CLAY][k]))
          .join("") +
        patch(
          "M66 248C74 262 90 288 112 296 200 312 400 312 488 296 510 288 526 262 534 248 548 330 470 378 300 378S52 330 66 248Z",
          BRIGHT,
          spray(220, 316, 150, 24, CHALK, 0.9) + spray(400, 372, 180, 40, HIDE, 0.9),
        ) +
        bulk(
          [
            [
              [546, 420, 22],
              [556, 366, 20],
              [574, 350, 19],
              [592, 362, 13],
            ],
          ],
          RED_OCHRE,
          { light: STRAW, shade: BLOOD },
        ),
    ) +
    fineLines(
      stroke("M126 318Q300 350 474 318", 8, BLOOD) +
        dots(
          [
            [150, 340],
            [200, 350],
            [250, 355],
            [300, 357],
            [350, 355],
            [400, 350],
            [450, 340],
          ],
          6,
          HIDE,
        ) +
        ripples(
          [
            [-6, 292, 3, 7],
            [10, 338, 2, 7],
            [6, 386, 6, 8],
            [200, 392, 9, 8],
            [470, 390, 3, 7],
            [520, 300, 4, 7],
          ],
          6,
          CREAM,
        ) +
        dots([[575, 350]], 3.4, CREAM) +
        stroke("M118 28q12-12 22 0 10-12 22 0M452 22q10-10 18 0 8-10 18 0", 5, CREAM) +
        stroke(
          "M190 196 214 184 238 196 262 184 286 196 310 184 334 196 358 184 382 196 408 184",
          6,
          OCHRE,
        ),
    )
  );
};

const raftsDownTheRiver = () => {
  const home = (x, y, size, roof) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-24 0H24V40H-24Z",
        CREAM,
        spray(-8, 10, 24, 24, CHALK, 1) + spray(24, 36, 20, 24, CLAY, 0.8),
      ) +
        patch("M-36 4 0-34 36 4Z", roof, spray(-10, -14, 20, 14, RUST, 1)) +
        patch("M-7 40V22H8V40Z", SOOT),
    );
  const raft = (x, y, size, load) => {
    const man = inPose("standing", {
      at: [x - 26 * size, y - 62 * size],
      size: 0.44 * size,
      skin: COAL,
      light: HIDE,
      pelt: CREAM,
      hair: "short",
      arms: [
        [
          [34, -80],
          [62, -100],
        ],
        [
          [36, -40],
          [66, -40],
        ],
      ],
    });
    return {
      paint:
        limbs(
          [-16, -4, 8].map((dy) => [
            [x - 64 * size, y + dy * size, 14 * size],
            [x + 64 * size, y + (dy + 4) * size, 14 * size],
          ]),
          BRIGHT,
        ) +
        spray(x, y - 18 * size, 60 * size, 8 * size, CHALK, 0.9) +
        man.paint +
        limb(
          [
            [x + 4 * size, y - 118 * size, 6],
            [x - 2 * size, y + 34 * size, 6],
          ],
          EARTH,
        ) +
        placed(x + 36 * size, y - 34 * size, size, 0, load),
      lines:
        man.lines +
        strokes(
          [
            [x - 44 * size, y - 20 * size, 2, 32 * size],
            [x + 46 * size, y - 18 * size, 2, 32 * size],
          ],
          5,
          HIDE,
        ),
    };
  };
  const jar = patch(
    "M-12-34H12L10-20C30-8 28 14 14 22H-14C-28 14-30-8-10-20Z",
    CREAM,
    spray(-8, -6, 18, 20, CHALK, 1) + spray(16, 14, 18, 18, CLAY, 0.8),
  );
  const bag = patch(
    "M-10-26C-16-36-14-40-10-40H12C16-40 16-36 10-26 32-16 32 10 26 22H-26C-32 10-32-16-10-26Z",
    OCHRE,
    spray(-8, -8, 20, 18, CHALK, 1),
  );
  const rafts = [raft(134, 132, 0.72, jar), raft(300, 236, 0.92, bag), raft(478, 366, 1.12, jar)];
  const reeds = (x, y) =>
    limbs(
      [-16, 0, 15].map((dx) => [
        [x + dx, y, 5],
        [x + dx * 1.3, y - 58, 5],
      ]),
      HIDE,
    ) +
    limbs(
      [-16, 0, 15].map((dx) => [
        [x + dx * 1.26, y - 50, 12],
        [x + dx * 1.34, y - 72, 11],
      ]),
      SOOT,
    );
  return (
    spray(300, 200, 330, 190, "#f6dc9a", 0.6) +
    hand(566, 40, 0.42, 10, BLOOD) +
    farHerd([
      ["stag", 330, 40, 0.24, -1],
      ["bison", 60, 246, 0.5],
    ]) +
    pigment(
      patch(
        "M-10 26C60 30 90 60 130 82 190 112 260 112 320 156 370 194 380 236 450 266 510 290 570 300 610 324V420H390C370 380 330 366 270 340 190 306 190 262 140 222 90 186 40 176-10 172Z",
        BLOOD,
        spray(260, 200, 160, 50, RUST, 0.9) + spray(500, 400, 160, 50, SOOT, 0.8),
      ) +
        home(410, 108, 0.86, BLOOD) +
        home(470, 90, 1.1, HIDE) +
        home(532, 112, 0.9, BLOOD) +
        home(50, 322, 0.9, HIDE) +
        home(112, 336, 1.12, BLOOD) +
        home(178, 356, 0.86, HIDE) +
        home(548, 214, 0.76, BLOOD) +
        home(500, 212, 0.7, HIDE) +
        reeds(236, 90) +
        reeds(20, 240) +
        painted(rafts),
    ) +
    fineLines(
      lined(rafts) +
        ripples(
          [
            [10, 60, 2, 6],
            [8, 146, 3, 6],
            [176, 176, 2, 6],
            [220, 288, 4, 7],
            [370, 260, 2, 6],
            [540, 334, 2, 6],
            [400, 398, 3, 6],
            [20, 100, 2, 6],
            [230, 148, 2, 6],
          ],
          6,
          CREAM,
        ) +
        dots(
          [
            [270, 392],
            [310, 398],
            [230, 398],
            [420, 200],
            [390, 170],
            [572, 290],
          ],
          5,
          HIDE,
        ),
    )
  );
};

export const TECHS = {
  Lighthouse: { seed: 447, draw: lightOnTheCape },
  "Sea Trade": { seed: 448, draw: jarsOverTheSea },
  "River Routes": { seed: 449, draw: raftsDownTheRiver },
};
