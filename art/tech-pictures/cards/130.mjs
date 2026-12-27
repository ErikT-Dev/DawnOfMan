import { hut } from "../camp_parts.mjs";
import { painted, lined } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { tufts, fur } from "../fur.mjs";
import { stroke, fill, spray, oval, dots, pigment, strokes, fineLines } from "../paint.mjs";
import { COAL, SOOT, HIDE, BLOOD, RED_OCHRE, CREAM } from "../palette.mjs";
import { patch, bulk, softly, grass, farHerd, bandsOn } from "../patches.mjs";
import { helmet, fighter, roundShield, spearAt } from "../realm_parts.mjs";
import { limb, limbs, within, placed } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { bar } from "../workshop_parts.mjs";

const giantShadow = () => {
  const cowering = (x, look, colour) =>
    placed(
      x,
      392,
      0.92,
      0,
      inked("M-44 6C-52-34-30-66 2-64 26-62 32-34 30-20L38 8Z", colour, "", 9) +
        oval(24, -58, 22, 21, COAL) +
        oval(30, -52, 15, 15, "#d8905a") +
        rimmed(
          [
            [-2, -46, 16],
            [26, -86, 14],
            [48, -66, 12],
          ],
          "#d8905a",
          COAL,
          7,
        ),
      look,
    );
  const fist =
    limb(
      [
        [366, 170, 84],
        [452, 150, 62],
        [462, 84, 50],
      ],
      COAL,
    ) + oval(462, 58, 45, 42, COAL);
  return (
    spray(300, 190, 330, 260, "#ff7a1c", 1) +
    spray(300, 130, 240, 180, "#ffd040", 0.95) +
    pigment(
      fill("M206 420C214 330 184 230 204 172Q300 120 396 172C416 230 386 330 394 420Z", COAL) +
        limb(
          [
            [220, 178, 84],
            [128, 226, 64],
            [132, 314, 50],
          ],
          COAL,
        ) +
        fist +
        oval(300, 86, 52, 60, COAL) +
        strokes(
          [
            [262, 60, -26, -10],
            [272, 42, -20, -24],
            [290, 32, -8, -26],
            [312, 32, 10, -26],
            [330, 44, 22, -22],
            [340, 62, 26, -8],
          ],
          15,
          COAL,
        ) +
        fill("M264 84 292 96 290 106 268 102ZM336 84 308 96 310 106 332 102Z", "#ff4a1c") +
        fill("M272 124Q300 112 328 124L320 134 310 124 300 134 290 124 280 134Z", "#ff4a1c"),
    ) +
    fineLines(
      stroke("M430 44Q462 30 494 46M436 64V82M454 64V86M472 64V84M488 62V78", 6, "#ff9a3c"),
    ) +
    pigment(
      hut(52, 330, 1.25, "#5a2814", "#c86a30") +
        hut(556, 330, 1.25, "#5a2814", "#c86a30") +
        blaze(48, 288, 0.95) +
        blaze(560, 288, 0.95) +
        cowering(130, 1, "#fbf0d8") +
        cowering(224, 1, "#e8b840") +
        cowering(384, -1, "#58b0b8") +
        cowering(478, -1, "#fbf0d8"),
    )
  );
};

const RED_SIDE = {
  tunic: "#d8301c",
  trim: "#fbe0a0",
  skin: "#7a3a20",
  hair: "short",
  cap: helmet("#f0b838", "#fbf0d8"),
};
const BLUE_SIDE = {
  tunic: "#2c6ab0",
  trim: "#fbf0d8",
  skin: "#e0a060",
  hair: "short",
  cap: helmet("#b8c4d0", "#1c2c50"),
};
const clash = () => {
  const thrust = (colours, shieldColour, boss) => ({
    ...colours,
    held: spearAt(-46, -84, 96, -186),
    arms: [
      [
        [16, -110],
        [34, -142],
      ],
    ],
    shield: roundShield(8, -88, 33, shieldColour, boss),
  });
  const red = thrust(RED_SIDE, "#fbf0d8", "#d8301c");
  const blue = thrust(BLUE_SIDE, "#f0c040", "#2c6ab0");
  const armies = [
    fighter(62, 356, 0.86, 1, red),
    fighter(538, 356, 0.86, -1, blue),
    fighter(136, 372, 0.92, 1, red),
    fighter(464, 372, 0.92, -1, blue),
    fighter(216, 392, 1, 1, red),
    fighter(384, 392, 1, -1, blue),
  ];
  const arrow = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1.35,
      turn,
      bar(-40, 0, 30, 0, 5, "#fbf0d8", 6) +
        fill("M26-10 50 0 26 10Z", COAL) +
        fill("M-48-10-30 0-48 10-34 10-20 0-34-10Z", colour, `stroke="${COAL}" stroke-width="3"`),
    );
  const banner = (x, colour, mark) =>
    bar(x, 250, x, 24, 9, "#5a2c14", 6) +
    inked(`M${x - 34} 30H${x + 34}V112L${x} 92 ${x - 34} 112Z`, colour, mark, 8);
  return (
    spray(300, 200, 320, 200, "#ffe0a8", 0.7) +
    pigment(
      banner(40, "#d8301c", oval(40, 62, 15, 15, "#fbe0a0")) +
        banner(560, "#2c6ab0", fill("M560 44 576 72H544Z", "#fbf0d8")) +
        [
          [140, 46, 24, "#d8301c"],
          [228, 34, 14, "#d8301c"],
          [196, 92, 28, "#d8301c"],
          [276, 82, 30, "#d8301c"],
          [454, 44, 156, "#2c6ab0"],
          [366, 32, 166, "#2c6ab0"],
          [410, 92, 152, "#2c6ab0"],
          [336, 110, 150, "#2c6ab0"],
        ]
          .map((args) => arrow(...args))
          .join("") +
        fill("M-10 384H612V420H-10Z", "#5a2c18"),
    ) +
    armies.map(({ paint, lines }) => pigment(paint) + fineLines(lines)).join("")
  );
};

const marchingColumn = () => {
  const farSide = [
    [
      [0, -150, 38],
      [-26, -78, 27],
      [-50, -16, 18],
      [-34, -4, 12],
    ],
    [
      [4, -222, 24],
      [34, -190, 19],
      [48, -214, 14],
    ],
  ];
  const nearSide = [
    [
      [0, -150, 44],
      [4, -190, 46],
      [6, -224, 52],
    ],
    [
      [8, -230, 22],
      [12, -252, 22],
    ],
    [
      [2, -150, 42],
      [34, -86, 30],
      [28, -18, 20],
      [54, -8, 12],
    ],
  ];
  const marcher = (x, k) => {
    const kilt = limb(
      [
        [-2, -158, 50],
        [6, -128, 54],
      ],
      k % 2 === 0 ? CREAM : "#c2562f",
    );
    return {
      paint: placed(
        x,
        386,
        1,
        0,
        stroke("M22-40 62-366", 7.5, "#6a2e16") +
          fill("M62-386 74-352 62-342 52-354Z", CREAM) +
          limbs(farSide, "#5e2814") +
          softly(nearSide, "#ecc67a", 10) +
          bulk(nearSide, "#1c100b", { light: "#6a3018", shade: COAL }) +
          kilt +
          fill(
            "M-10-290C4-302 30-298 32-280L42-266 34-262 32-252C20-244 0-246-8-256-18-268-18-282-10-290Z",
            "#3a1a0e",
          ) +
          fill("M-20-262C-26-306 2-322 24-308 32-302 36-292 36-284L10-280-4-254Z", CREAM) +
          limb(
            [
              [26, -314, 11],
              [0, -326, 19],
              [-26, -306, 18],
              [-36, -268, 9],
            ],
            RED_OCHRE,
          ) +
          patch(
            "M-46-190C-48-226-22-240 4-238 32-236 46-214 44-188 42-160 22-144-4-146-30-148-44-164-46-190Z",
            BLOOD,
            spray(-10, -224, 40, 26, "#c2562f", 0.9) + spray(4, -150, 44, 24, SOOT, 0.8),
          ),
      ),
      lines: placed(
        x,
        386,
        1,
        0,
        stroke("M-10-306-14-268M0-312-2-280M12-312 12-282M24-308 24-284", 2.8, HIDE) +
          strokes(tufts(k + 4, 12, -34, -326, 56, 34, -5, -12), 2.6, SOOT) +
          oval(24, -274, 4.6, 3.6, CREAM) +
          dots([[25, -274]], 2.4, COAL) +
          stroke("M28-258 35-259", 2.6, "#e8b088") +
          within(kilt, fur(k + 2, 26, -36, -176, 76, 70, 0, 12, 2.6, [SOOT, HIDE])) +
          stroke(
            "M-30-190C-30-214-10-226 6-222 26-218 32-200 28-184 22-164 0-158-14-166-28-176-22-200-6-204 10-206 14-190 6-184",
            5.4,
            CREAM,
          ) +
          bandsOn(
            [
              [33, -62, 0.1, 10],
              [32, -50, 0.1, 10],
              [-38, -48, 0.3, 8],
              [-42, -38, 0.3, 8],
            ],
            4.2,
          ),
      ),
    };
  };
  const column = [54, 172, 290, 408, 526].map(marcher);
  return (
    spray(300, 210, 340, 200, "#f3d894", 0.7) +
    farHerd(
      [
        ["stag", 118, 40, 0.16],
        ["stag", 236, 40, 0.16],
        ["stag", 354, 40, 0.16],
      ],
      HIDE,
      0.5,
    ) +
    pigment(
      patch(
        "M0 384C160 376 420 388 600 380L600 408 0 408Z",
        "#8a4a26",
        spray(300, 410, 330, 20, SOOT, 0.8),
      ) + painted(column),
    ) +
    fineLines(
      lined(column) +
        grass(6, 402, SOOT) +
        dots(
          Array.from({ length: 16 }, (unused, k) => [20 + k * 37, 398 + (k % 2) * 5]),
          3.2,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  "Terror Power": { seed: 389, draw: giantShadow },
  Warfare: { seed: 390, draw: clash },
  Soldiers: { seed: 391, draw: marchingColumn },
};
