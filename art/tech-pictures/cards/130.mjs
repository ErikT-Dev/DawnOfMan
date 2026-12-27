import { lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { fur, tufts } from "../fur.mjs";
import { dots, fill, fineLines, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { bandsOn, bulk, farHerd, grass, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { fighter } from "../realm_parts.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const shadowOverThePeople = () => {
  const cowering = (x, y, look, skin, pelt) =>
    inPose("kneeling", {
      at: [x, y],
      size: 0.62,
      look,
      skin,
      light: CHALK,
      shade: HIDE,
      pelt,
      hair: look === 1 ? "bun" : "short",
      chest: [44, -44],
      head: [82, -78],
      arms: [
        [
          [96, -40],
          [104, -108],
        ],
        [
          [92, -50],
          [86, -122],
        ],
      ],
    });
  const crowd = [
    cowering(42, 344, 1, STRAW, RED_OCHRE),
    cowering(132, 352, 1, CLAY, CREAM),
    cowering(558, 344, -1, STRAW, CREAM),
    cowering(468, 352, -1, CLAY, RED_OCHRE),
  ];
  const burning = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      patch("M-46 40-34-24 0-60 34-24 46 40Z", COAL, spray(0, 20, 30, 40, RUST, 0.9)) +
        blaze(0, -36, 0.62),
    );
  return (
    pigment(
      patch(
        "M-10 26C140-6 460-4 610 30V330H-10Z",
        BLOOD,
        spray(300, 150, 300, 190, RUST, 1) + spray(300, 90, 170, 110, BRIGHT, 0.7),
      ) +
        patch("M-10 322C150 310 440 312 610 324V420H-10Z", SOOT) +
        burning(66, 252, 1) +
        burning(538, 246, 1) +
        limb(
          [
            [204, 190, 74],
            [152, 246, 58],
            [186, 314, 44],
            [202, 344, 40],
          ],
          COAL,
        ) +
        limb(
          [
            [384, 176, 76],
            [462, 172, 60],
            [470, 104, 50],
            [462, 70, 46],
          ],
          COAL,
        ) +
        patch(
          "M182 172C214 138 256 142 272 128H324C344 142 392 134 414 160 414 230 392 300 404 420H194C208 310 186 240 182 172Z",
          COAL,
          spray(300, 250, 90, 90, EARTH, 0.8),
        ) +
        shaded(oval(298, 90, 48, 54, COAL)) +
        limbs(
          [
            [
              [262, 58, 24],
              [230, 32, 13],
              [222, 4, 6],
            ],
            [
              [334, 58, 24],
              [366, 32, 13],
              [374, 4, 6],
            ],
          ],
          COAL,
        ) +
        limbs(
          [
            [
              [438, 60, 23],
              [440, 36, 21],
            ],
            [
              [458, 56, 23],
              [460, 30, 21],
            ],
            [
              [478, 58, 23],
              [482, 34, 20],
            ],
            [
              [436, 78, 22],
              [492, 74, 24],
            ],
          ],
          COAL,
        ) +
        patch("M264 78 292 92 266 98Z", BRIGHT, spray(276, 88, 14, 10, CHALK, 1)) +
        patch("M334 78 306 92 332 98Z", BRIGHT, spray(322, 88, 14, 10, CHALK, 1)) +
        patch("M270 118C290 108 308 108 328 118 316 134 282 134 270 118Z", RED_OCHRE) +
        painted(crowd),
    ) +
    fineLines(
      lined(crowd) +
        stroke("M276 119 284 125 292 118 300 125 308 118 316 125 322 119", 4, CREAM) +
        strokes(
          [
            [438, 50, 12, 2],
            [460, 46, 12, 2],
          ],
          4,
          HIDE,
        ) +
        dots(
          [
            [60, 130],
            [104, 90],
            [140, 150],
            [510, 60],
            [546, 120],
            [566, 80],
            [30, 80],
            [180, 40],
          ],
          4.6,
          STRAW,
        ) +
        strokes(
          [
            [230, 186, 26, 12],
            [230, 204, 26, 12],
            [370, 186, -26, 12],
            [370, 204, -26, 12],
          ],
          6,
          BLOOD,
        ),
    )
  );
};

const twoArmiesClash = () => {
  const fighter = (x, y, look, skin, light, pelt, plume, disc, ring) => {
    const at = ([dx, dy]) => [x + dx * look * 0.78, y + dy * 0.78];
    const man = inPose("running", {
      at: [x, y],
      size: 0.78,
      look,
      skin,
      light,
      pelt,
      hair: "short",
      arms: [
        [
          [70, -80],
          [104, -112],
        ],
        [
          [56, -46],
          [84, -40],
        ],
      ],
    });
    const [handX, handY] = at([104, -112]);
    const [headX, headY] = at([56, -134]);
    const [shieldX, shieldY] = at([72, -36]);
    return {
      paint:
        limb(
          [
            [handX - look * 92, handY - 14, 11],
            [handX + look * 78, handY + 12, 11],
          ],
          HIDE,
        ) +
        patch(
          `M${handX + look * 70} ${handY - 4}L${handX + look * 114} ${handY + 17}L${handX + look * 66} ${handY + 28}Z`,
          "#8d8073",
          spray(handX + look * 80, handY + 6, 16, 8, CHALK, 1),
        ) +
        man.paint +
        limb(
          [
            [headX + look * 14, headY - 28, 13],
            [headX - look * 10, headY - 36, 20],
            [headX - look * 32, headY - 16, 15],
            [headX - look * 38, headY + 10, 8],
          ],
          plume,
        ) +
        shaded(
          oval(shieldX, shieldY, 33, 37, disc),
          spray(shieldX - 10, shieldY - 14, 28, 26, light, 0.7),
        ),
      lines:
        man.lines +
        oval(shieldX, shieldY, 9, 10, ring) +
        dots(around(9, shieldX, shieldY, 23, 26), 3.6, ring),
    };
  };
  const left = [
    fighter(24, 266, 1, COAL, HIDE, CREAM, OCHRE, RED_OCHRE, CREAM),
    fighter(100, 258, 1, COAL, HIDE, OCHRE, CREAM, BLOOD, CREAM),
    fighter(178, 266, 1, COAL, HIDE, CREAM, OCHRE, RED_OCHRE, CREAM),
  ];
  const right = [
    fighter(576, 266, -1, STRAW, CHALK, BLOOD, COAL, CREAM, BLOOD),
    fighter(500, 258, -1, STRAW, CHALK, COAL, BLOOD, CHALK, COAL),
    fighter(422, 266, -1, STRAW, CHALK, BLOOD, COAL, CREAM, BLOOD),
  ];
  const armies = [...left, ...right];
  const shaft = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [-38, 0, 9],
          [36, 0, 9],
        ],
        BLOOD,
      ) +
        patch("M28-13 58 0 28 13Z", COAL) +
        patch("M-56-13H-26L-18 0-26 13H-56L-46 0Z", CREAM),
    );
  return (
    spray(300, 90, 320, 110, "#f0c080", 0.6) +
    pigment(
      patch(
        "M-10 358C150 346 440 348 610 360V420H-10Z",
        BLOOD,
        spray(300, 370, 300, 30, HIDE, 0.8),
      ) +
        shaft(150, 42, 24) +
        shaft(236, 72, 28) +
        shaft(92, 84, 22) +
        shaft(270, 28, 20) +
        shaft(356, 50, 156) +
        shaft(440, 34, 158) +
        shaft(504, 80, 154) +
        shaft(396, 92, 150) +
        painted(armies) +
        limb(
          [
            [250, 392, 22],
            [300, 388, 26],
            [340, 392, 20],
          ],
          COAL,
        ) +
        shaded(oval(366, 390, 15, 14, COAL)),
    ) +
    fineLines(
      lined(armies) +
        strokes(
          [
            [288, 158, -10, -22],
            [300, 152, 0, -26],
            [312, 158, 10, -22],
            [280, 172, -20, -8],
            [320, 172, 20, -8],
          ],
          6,
          CREAM,
        ) +
        strokes(
          [
            [274, 380, 4, 18],
            [288, 378, 4, 18],
          ],
          4,
          CREAM,
        ) +
        dots(
          [
            [60, 386],
            [140, 392],
            [200, 384],
            [430, 392],
            [510, 386],
            [560, 396],
          ],
          5,
          OCHRE,
        ),
    )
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
  "Terror Power": { seed: 389, draw: shadowOverThePeople },
  Warfare: { seed: 390, draw: twoArmiesClash },
  Soldiers: { seed: 391, draw: marchingColumn },
};
