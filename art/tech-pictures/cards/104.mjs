import { face, painted, lined, openHand } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, placed, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const familyInFile = () => {
  const walker = (x, size, skin, pelt, hair, arms) =>
    inPose("standing", {
      at: [x, 268 - 141 * size],
      size,
      skin,
      light: "#a4502c",
      pelt,
      hair,
      arms,
      legs: [
        [
          [-24, 58],
          [-44, 122],
          [-24, 138],
        ],
        [
          [28, 58],
          [30, 128],
          [54, 138],
        ],
      ],
    });
  const file = [
    walker(486, 0.78, "#17100c", "#f0c040", "short", [
      [
        [30, -40],
        [64, -56],
      ],
      [
        [-26, -34],
        [-44, 4],
      ],
    ]),
    walker(350, 0.8, "#3a140c", "#a4281a", "long", [
      [
        [34, -40],
        [50, -10],
      ],
      [
        [-20, -34],
        [-28, 6],
      ],
    ]),
    walker(222, 0.56, "#17100c", "#1f8a84", "short", [
      [
        [34, -44],
        [56, -70],
      ],
      [
        [-26, -34],
        [-40, 0],
      ],
    ]),
    walker(112, 0.72, "#3a140c", "#f0e4c8", "bun", [
      [
        [30, -40],
        [46, -64],
      ],
      [
        [-14, -34],
        [22, -40],
      ],
    ]),
  ];
  const shadow = [
    [486, 236],
    [350, 226],
    [222, 160],
    [112, 206],
  ]
    .map(
      ([x, tall]) =>
        limb(
          [
            [x + 6, 270, 26],
            [x - tall * 0.2, 270 + tall * 0.34, 44],
            [x - tall * 0.34, 270 + tall * 0.54, 30],
          ],
          "#3a140a",
        ) + oval(x - tall * 0.38, 270 + tall * 0.6, 22, 17, "#3a140a"),
    )
    .join("");
  return (
    spray(300, 130, 320, 200, "#f0b060", 0.8) +
    pigment(
      oval(300, 168, 128, 128, "#fbd878") +
        fill("M-10 262C140 250 420 254 612 262V420H-10Z", "#c87a3c") +
        limb(
          [
            [60, 284, 24],
            [300, 290, 30],
            [540, 284, 24],
          ],
          "#3a140a",
        ) +
        shadow +
        painted(file) +
        rimmedLimbs(
          [
            [
              [312, 172, 40],
              [308, 204, 44],
            ],
          ],
          "#e8b868",
          COAL,
          7,
        ) +
        oval(306, 144, 20, 20, COAL) +
        oval(306, 146, 14, 14, "#c2703c") +
        inked(
          "M42 82C20 84 14 124 24 158 44 168 68 164 84 152L86 88Z",
          "#a4602c",
          spray(44, 110, 20, 24, "#e8b070", 0.8),
          8,
        ) +
        rimmed(
          [
            [560, 122, 10],
            [548, 270, 9],
          ],
          "#8c4a1c",
          COAL,
          5,
        ),
    ) +
    fineLines(
      lined(file) +
        oval(302, 146, 3, 3, COAL) +
        oval(312, 146, 3, 3, COAL) +
        stroke("M26 122 82 114M290 190 330 184M290 206 330 200", 5, "#f4e0b8"),
    )
  );
};

const signsBetweenFaces = () => {
  const speaker = (x, look, skin, light, hair, hairColour) =>
    face({ at: [x, 214], size: 3.1, look, skin, light, hair, hairColour, mark: "#f4e6c8" });
  const faces = [
    speaker(92, 1, "#a4401c", "#f0a060", "short", "#17100c"),
    speaker(508, -1, "#e0a040", "#fbe0a0", "bun", "#4a1c10"),
  ];
  return (
    spray(300, 200, 200, 220, "#d89848", 0.95) +
    pigment(
      painted(faces) +
        rimmedLimbs(
          [
            [
              [262, 74, 10],
              [286, 74, 34],
              [318, 64, 18],
              [328, 56, 18],
            ],
            [
              [290, 72, 20],
              [276, 40, 16],
              [256, 24, 6],
            ],
            [
              [300, 72, 20],
              [306, 38, 16],
              [298, 18, 6],
            ],
          ],
          "#f4e6c8",
          COAL,
          7,
        ) +
        rimmed(
          [
            [334, 58, 7],
            [346, 62, 3],
          ],
          "#e8b040",
          COAL,
          4,
        ) +
        placed(
          300,
          156,
          1,
          0,
          inked(
            "M-44 0C-24-28 14-30 42 0 14 30-24 28-44 0ZM-36 0-66-24-58 0-66 24Z",
            "#1f8a84",
            "",
            8,
          ),
        ) +
        openHand({ at: [300, 266], size: 0.42, skin: "#c8281a", light: "#f08050", long: 40 })
          .paint +
        oval(300, 346, 36, 36, COAL) +
        oval(300, 346, 28, 28, "#fbd048") +
        strokes(
          around(8, 300, 346, 44, 44).map(([x, y]) => [x, y, (x - 300) * 0.24, (y - 346) * 0.24]),
          8,
          "#fbd048",
        ),
    ) +
    fineLines(
      lined(faces) +
        stroke("M286 144V168M270 146V166", 5, "#f4e6c8") +
        dots([[322, 150]], 4, "#f4e6c8") +
        dots([[326, 54]], 3, COAL) +
        stroke(
          "M212 262Q222 274 212 288M226 252Q242 274 226 298M388 262Q378 274 388 288M374 252Q358 274 374 298",
          6,
          "#fbf0d8",
        ),
    )
  );
};

const namingTheSun = () => {
  const teacher = inPose("standing", {
    at: [128, 248],
    size: 1.04,
    skin: "#7a2c18",
    light: "#d07040",
    pelt: "#17100c",
    hair: "long",
    arms: [
      [
        [60, -96],
        [120, -128],
      ],
      [
        [44, -30],
        [84, -20],
      ],
    ],
  });
  const child = inPose("standing", {
    at: [288, 308],
    size: 0.66,
    skin: "#5a1f12",
    light: "#c06838",
    pelt: "#c8281a",
    hair: "short",
    head: [16, -146],
    arms: [
      [
        [44, -84],
        [84, -112],
      ],
      [
        [40, -60],
        [82, -74],
      ],
    ],
  });
  const sun = (x, y, r, rays) =>
    strokes(
      around(rays, x, y, r * 1.3, r * 1.3).map(([atX, atY]) => [
        atX,
        atY,
        (atX - x) * 0.32,
        (atY - y) * 0.32,
      ]),
      r * 0.3 + 5,
      COAL,
    ) +
    strokes(
      around(rays, x, y, r * 1.3, r * 1.3).map(([atX, atY]) => [
        atX,
        atY,
        (atX - x) * 0.32,
        (atY - y) * 0.32,
      ]),
      r * 0.3,
      "#e0501c",
    ) +
    oval(x, y, r + 5, r + 5, COAL) +
    oval(x, y, r, r, "#fbe068");
  const [mouthX, mouthY] = [320, 224];
  return (
    spray(440, 130, 220, 180, "#c8602c", 0.75) +
    pigment(
      sun(470, 118, 66, 12) +
        teacher.paint +
        child.paint +
        oval(mouthX, mouthY, 11, 12, COAL) +
        oval(mouthX, mouthY, 6, 7, "#c8281a") +
        sun(386, 262, 13, 7) +
        sun(452, 288, 18, 8) +
        sun(534, 312, 24, 9) +
        limb(
          [
            [20, 398, 9],
            [300, 402, 11],
            [580, 398, 9],
          ],
          "#5a3418",
        ),
    ) +
    fineLines(
      teacher.lines +
        child.lines +
        stroke("M342 222Q354 232 346 246M356 214Q374 230 362 252", 6, "#7a2c18") +
        dots(around(14, 470, 118, 44, 44), 5, "#e0501c") +
        stroke("M470 118a8 8 0 1 1-10 8a20 20 0 1 1 28 10", 6, "#e0501c"),
    )
  );
};

export const TECHS = {
  Band: { seed: 307, draw: familyInFile },
  Language: { seed: 308, draw: signsBetweenFaces },
  Words: { seed: 309, draw: namingTheSun },
};
