import { smallPerson } from "../background.mjs";
import { face, lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import { H, dots, fineLines, hand, oval, pigment, shaded, spray, strokes } from "../paint.mjs";
import {
  BLOOD,
  BONE,
  BRIGHT,
  CHALK,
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs } from "../shapes.mjs";

const fortAboveThePass = () => {
  const troop = Array.from({ length: 9 }, (unused, k) =>
    smallPerson(262 + k * 38, 382 - k * 10 - (k % 2) * 3, 0.72, COAL),
  ).join("");
  return (
    spray(430, 120, 220, 160, "#c2562f", 0.8) +
    hand(566, 38, 0.44, 8, OCHRE) +
    farHerd([["stag", 330, 50, 0.22]], CLAY, 0.6) +
    pigment(
      patch(
        "M400 420C420 300 470 250 520 190 552 170 584 176 610 160V420Z",
        SOOT,
        spray(500, 240, 50, 80, HIDE, 1),
      ) +
        patch(
          "M-10 176C40 150 90 156 148 150 210 146 270 156 306 164 286 206 246 214 240 262 232 310 210 340 206 420H-10Z",
          OCHRE,
          spray(110, 176, 160, 60, CHALK, 0.8) +
            spray(230, 260, 40, 120, HIDE, 1) +
            spray(60, 400, 150, 90, HIDE, 0.95),
        ) +
        patch(
          "M204 420C230 380 320 384 400 350 470 330 540 316 610 286V336C540 366 460 390 420 420Z",
          STRAW,
          spray(420, 360, 120, 30, CHALK, 0.9),
        ) +
        patch(
          "M56 86H78V98H100V86H122V98H144V86H166V98H188V86H210V98H232V86H254V160C180 150 120 152 56 160Z",
          CREAM,
          spray(110, 104, 80, 40, CHALK, 1) + spray(230, 156, 70, 40, CLAY, 0.9),
        ) +
        patch(
          "M40 40H58V52H72V40H90V52H104V40H118V164L40 166Z",
          BONE,
          spray(64, 66, 34, 50, CHALK, 1) + spray(110, 160, 36, 60, CLAY, 0.9),
        ) +
        patch(
          "M196 30H214V42H228V30H246V42H260V30H276V160L196 158Z",
          BONE,
          spray(220, 56, 34, 50, CHALK, 1) + spray(270, 150, 36, 60, CLAY, 0.9),
        ) +
        patch("M136 154V124C142 104 172 104 178 124V154Z", COAL) +
        limb(
          [
            [236, 34, 6],
            [236, 2, 5],
          ],
          COAL,
        ) +
        patch("M238 2C262 8 280 0 300 8L290 24C272 18 256 26 238 20Z", COAL) +
        troop +
        limb(
          [
            [390, 96, 7],
            [424, 84, 20],
            [458, 100, 24],
            [494, 80, 20],
            [530, 92, 7],
          ],
          COAL,
        ) +
        limb(
          [
            [456, 92, 24],
            [458, 124, 20],
            [456, 148, 7],
          ],
          COAL,
        ) +
        shaded(oval(462, 80, 12, 11, CREAM)),
    ) +
    fineLines(
      dots(
        [
          [78, 90],
          [78, 118],
          [236, 78],
          [236, 106],
        ],
        6.5,
        SOOT,
      ) +
        patch("M472 78 484 84 472 87Z", BRIGHT) +
        dots([[464, 78]], 2.6, COAL) +
        strokes(
          [
            [404, 100, 6, 10],
            [420, 98, 6, 12],
            [500, 94, -4, 12],
            [514, 94, -4, 10],
            [448, 140, 2, 12],
            [460, 142, 0, 12],
          ],
          4,
          HIDE,
        ) +
        strokes(
          [
            [40, 214, -6, 40],
            [104, 206, 8, 60],
            [166, 204, -8, 44],
            [70, 300, 8, 44],
            [140, 316, -6, 50],
          ],
          6,
          HIDE,
        ) +
        strokes(
          Array.from({ length: 9 }, (unused, k) => [
            271 + k * 38,
            374 - k * 10 - (k % 2) * 3,
            0,
            -42,
          ]),
          3.4,
          COAL,
        ),
    )
  );
};

const wallWithItsGate = () => {
  const tones = ["#8d8073", "#a89c8c", "#7a6d61", "#9c8f80", "#857868"];
  const block = (x, y, w, h, k) =>
    patch(
      `M${x} ${y}H${x + w + 2}V${y + h + 2}H${x}Z`,
      tones[k % 5],
      spray(x + w * 0.3, y + h * 0.2, w * 0.5, h * 0.5, CHALK, 0.6) +
        spray(x + w * 0.7, y + h, w * 0.6, h * 0.4, SOOT, 0.35),
    );
  const course = (y, h, shift) =>
    Array.from({ length: 9 }, (unused, k) =>
      block(-60 + shift + k * 78, y, 78, h, k * 2 + Math.round(y / 40)),
    ).join("");
  const watcher = (x, look, pelt) =>
    inPose("standing", {
      at: [x, 108],
      size: 0.44,
      look,
      skin: COAL,
      light: HIDE,
      pelt,
      hair: "short",
      arms: [
        [
          [10, -40],
          [28, -20],
        ],
        [
          [30, -56],
          [44, -80],
        ],
      ],
    });
  const watchers = [watcher(86, -1, OCHRE), watcher(520, 1, CREAM)];
  const spear = (x) =>
    limb(
      [
        [x, 140, 5],
        [x, 26, 5],
      ],
      HIDE,
    ) + patch(`M${x - 7} 30L${x} 6 ${x + 7} 30Z`, COAL);
  return (
    spray(300, 60, 320, 80, "#f0dcae", 0.5) +
    hand(300, 40, 0.44, 0, BLOOD) +
    farHerd([
      ["stag", 190, 66, 0.22],
      ["stag", 410, 66, 0.22, -1],
    ]) +
    pigment(
      painted(watchers) +
        spear(68) +
        spear(538) +
        [0, 116, 232, 348, 464, 580].map((x, k) => block(x - 26, 114, 56, 40, k + 1)).join("") +
        course(148, 56, 0) +
        course(204, 58, -40) +
        course(262, 58, 6) +
        course(320, 58, -30) +
        patch("M-10 376C150 368 440 370 610 378V420H-10Z", HIDE) +
        patch(
          "M196 384V246C204 156 396 156 404 246V384Z",
          BLOOD,
          spray(260, 230, 70, 60, RUST, 1) + spray(340, 370, 80, 60, SOOT, 0.9),
        ) +
        limbs(
          [
            [
              [180, 266, 25],
              [420, 262, 25],
            ],
            [
              [180, 334, 25],
              [420, 338, 25],
            ],
          ],
          BRIGHT,
        ) +
        spray(260, 258, 90, 10, CHALK, 0.8) +
        spray(260, 328, 90, 10, CHALK, 0.8) +
        limbs(
          [
            [
              [20, 402, 8],
              [150, 390, 8],
            ],
            [
              [24, 384, 8],
              [150, 372, 8],
            ],
          ],
          OCHRE,
        ) +
        limbs(
          [42, 70, 98, 126].map((x) => [
            [x, 402 - x * 0.09, 6],
            [x + 2, 382 - x * 0.09, 6],
          ]),
          OCHRE,
        ),
    ) +
    fineLines(
      lined(watchers) +
        strokes(
          [
            [250, 214, 0, 34],
            [300, 200, 0, 46],
            [350, 214, 0, 34],
            [250, 284, 0, 38],
            [300, 284, 0, 38],
            [350, 284, 0, 38],
          ],
          5,
          SOOT,
        ) +
        dots(
          [
            [196, 265],
            [230, 264],
            [370, 262],
            [404, 262],
            [196, 334],
            [230, 335],
            [370, 337],
            [404, 338],
          ],
          5,
          HIDE,
        ) +
        dots(
          [
            [460, 396],
            [500, 390],
            [540, 400],
            [440, 386],
          ],
          5,
          SOOT,
        ),
    )
  );
};

const slenderFireTower = () => {
  const watcher = face({
    at: [462, 352],
    size: 0.66,
    look: -1,
    turn: 10,
    skin: CLAY,
    light: STRAW,
    hair: "short",
  });
  const blower = inPose("standing", {
    at: [132, 266],
    size: 0.84,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    head: [16, -148],
    arms: [
      [
        [40, -92],
        [66, -136],
      ],
      [
        [30, -100],
        [50, -138],
      ],
    ],
  });
  return (
    spray(352, 60, 250, 150, "#f0c080", 1) +
    hand(48, 42, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 172, 58, 0.24],
      ["stag", 540, 116, 0.22, -1],
    ]) +
    pigment(
      patch(
        "M-10 372C120 356 250 350 352 346 460 350 540 362 610 374V420H-10Z",
        BLOOD,
        spray(352, 356, 160, 30, RUST, 0.8),
      ) +
        patch(
          "M318 158H386L404 364H300Z",
          SOOT,
          spray(330, 230, 34, 150, CLAY, 0.9) + spray(394, 280, 30, 130, COAL, 0.9),
        ) +
        patch("M338 364V332C340 314 366 314 368 332V364Z", BRIGHT) +
        patch("M288 112H416L392 166H312Z", HIDE, spray(326, 122, 50, 30, CLAY, 1)) +
        limb(
          [
            [280, 110, 20],
            [424, 110, 20],
          ],
          OCHRE,
        ) +
        patch(
          "M312 66H392C388 92 374 104 352 104S316 92 312 66Z",
          COAL,
          spray(336, 74, 26, 14, HIDE, 1),
        ) +
        blaze(352, 74, 0.72) +
        blaze(330, 72, 0.44) +
        blaze(376, 72, 0.44) +
        blower.paint +
        limb(
          [
            [84, 146, 9],
            [56, 132, 15],
            [34, 104, 25],
            [28, 84, 31],
          ],
          CREAM,
        ) +
        bulk(
          [
            [
              [474, 366, 28],
              [510, 346, 38],
              [548, 356, 34],
            ],
            [
              [474, 366, 24],
              [448, 372, 26],
            ],
            [
              [548, 360, 26],
              [592, 372, 16],
            ],
            [
              [476, 370, 15],
              [452, 392, 11],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ) +
        watcher.paint,
    ) +
    fineLines(
      blower.lines +
        oval(28, 76, 11, 6, HIDE) +
        dots(
          [
            [352, 292],
            [346, 240],
            [354, 188],
          ],
          9,
          BRIGHT,
        ) +
        strokes(
          [
            [8, 60, -10, -8],
            [22, 44, -4, -14],
            [42, 46, 6, -14],
          ],
          5,
          BLOOD,
        ) +
        watcher.lines +
        limb(
          [
            [430, 392, 5],
            [400, 384, 5],
          ],
          "#8d8073",
        ) +
        strokes(
          [
            [500, 338, 4, 16],
            [516, 336, 4, 16],
          ],
          4,
          CREAM,
        ) +
        strokes(tufts(9, 26, 440, 402, 160, 8, 2, -16), 3.4, OCHRE) +
        strokes(
          [
            [262, 44, -16, -8],
            [270, 24, -12, -12],
            [436, 44, 16, -8],
            [430, 24, 12, -12],
          ],
          5,
          RED_OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Strategic Point": { seed: 395, draw: fortAboveThePass },
  "Stone Wall": { seed: 396, draw: wallWithItsGate },
  "Watch Tower": { seed: 397, draw: slenderFireTower },
};
