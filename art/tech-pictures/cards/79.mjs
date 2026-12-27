import { ground } from "../background.mjs";
import { face } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import {
  H,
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
  fineLines,
} from "../paint.mjs";
import { around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const goldenCollar = () => {
  const wearer = face({
    at: [300, 78],
    size: 1.75,
    isFront: true,
    skin: "#8c4a24",
    light: "#d88a50",
    hair: "bun",
    mark: "#f8c840",
  });
  const arc = (rx, ry) => `M${300 - rx} 158A${rx} ${ry} 0 0 0 ${300 + rx} 158`;
  const discs = Array.from({ length: 7 }, (unused, k) => {
    const angle = Math.PI * (0.08 + 0.14 * k);
    return [300 + Math.cos(angle) * 158, 164 + Math.sin(angle) * 142];
  });
  const sun = (x, y, r) => oval(x, y, r + 5, r + 5, COAL) + oval(x, y, r, r, "#fbd450");
  const rays = (x, y, r) =>
    around(8, x, y, r, r)
      .map(([toX, toY]) => `M${x} ${y}L${toX} ${toY}`)
      .join("");
  return (
    spray(300, 220, 290, 200, "#6a4028", 0.6) +
    pigment(
      inked(
        "M10 420C20 280 80 196 240 172H360C520 196 580 280 590 420Z",
        "#8c4a24",
        spray(130, 300, 90, 100, "#d88a50", 0.6),
        8,
      ) +
        fill("M248 100H352V190H248Z", "#6a3418") +
        wearer.paint +
        inked(
          "M96 158A204 194 0 0 0 504 158L372 158A72 44 0 0 1 228 158Z",
          "#e8a820",
          spray(210, 230, 110, 80, "#fff0a0", 0.85) + spray(440, 260, 70, 90, "#a4600c", 0.6),
          9,
        ) +
        discs.map(([x, y]) => sun(x, y, 21)).join("") +
        sun(226, 122, 22) +
        sun(374, 122, 22),
    ) +
    fineLines(
      wearer.lines +
        stroke(arc(180, 168) + arc(128, 112) + arc(100, 80), 6, "#7a3a08") +
        discs
          .map(([x, y]) => stroke(rays(x, y, 15), 4, "#a4281a") + dots([[x, y]], 6, "#a4281a"))
          .join("") +
        stroke(rays(226, 122, 15) + rays(374, 122, 15), 4, "#a4281a") +
        stroke(
          Array.from({ length: 11 }, (unused, k) => {
            const angle = Math.PI * (0.06 + 0.088 * k);
            return `M${300 + Math.cos(angle) * 104} ${160 + Math.sin(angle) * 84}L${300 + Math.cos(angle) * 124} ${160 + Math.sin(angle) * 108}`;
          }).join(""),
          6,
          "#1f6a70",
        ),
    )
  );
};

const beatenSheet = () => {
  const smith = inPose("standing", {
    at: [448, 266],
    size: 0.96,
    look: -1,
    skin: "#c86a34",
    light: "#fbc080",
    pelt: "#f4e8cc",
    hair: "short",
    chest: [14, -78],
    head: [34, -140],
    turn: -10,
    arms: [
      [
        [64, -44],
        [116, -2],
      ],
      [
        [34, -122],
        [88, -164],
      ],
    ],
  });
  const boy = inPose("sitting", {
    at: [68, 334],
    size: 0.56,
    skin: "#c86a34",
    light: "#fbc080",
    pelt: "#c2401c",
    hair: "bun",
    arms: [
      [
        [44, -40],
        [84, -26],
      ],
    ],
  });
  const sparks = [
    [150, 180],
    [112, 214],
    [196, 148],
    [286, 150],
    [320, 190],
    [236, 120],
    [90, 176],
    [164, 124],
    [262, 172],
    [130, 146],
  ];
  return (
    spray(236, 270, 240, 190, "#f08a30", 0.95) +
    spray(236, 262, 130, 90, "#ffe090", 0.8) +
    pigment(
      inked(
        "M136 300C150 282 320 280 342 300L362 404H116Z",
        "#6a6058",
        spray(200, 320, 80, 40, "#d8ccc0", 0.8),
        8,
      ) +
        inked(
          "M126 274C170 256 300 254 356 270L362 292C300 302 180 304 122 294Z",
          "#f8a020",
          spray(230, 276, 90, 22, "#fff8c0", 0.95),
          7,
          "#a4281a",
        ) +
        smith.paint +
        rimmed(
          [
            [366, 262 - 160 + 60, 13],
            [336, 86, 13],
          ],
          "#8c4a1c",
          COAL,
          6,
        ) +
        inked(
          "M276 74 366 46 380 92 292 122Z",
          "#a8a098",
          spray(320, 74, 40, 20, "#f8f4ec", 0.8),
          7,
        ) +
        rimmed(
          [
            [344, 258, 8],
            [318, 268, 8],
          ],
          "#3a302a",
          COAL,
          4,
        ) +
        boy.paint +
        inked("M100 340 122 312 138 340 122 368Z", "#7a2414", "", 5) +
        rimmed(
          [
            [134, 340, 10],
            [154, 336, 7],
          ],
          "#e8b050",
          COAL,
          4,
        ) +
        ground(402, "#3a1c10"),
    ) +
    fineLines(
      smith.lines +
        boy.lines +
        stroke("M206 240 188 196M236 236V176M266 240 288 200M180 250 146 226", 6, "#fff0a0") +
        dots(sparks, 6, "#ffd860") +
        stroke("M262 40C240 50 226 70 224 92M288 24C270 26 256 32 246 40", 6, "#f4e8cc"),
    )
  );
};

const nuggetsInHand = () => {
  const nugget = (x, y, r, seed) => {
    const knobs = around(8, x, y, r * 0.6, r * 0.52, seed).map(([px, py], k) => [
      px,
      py,
      r * (0.42 + ((k * seed * 7) % 3) * 0.07),
    ]);
    return (
      knobs.map(([px, py, pr]) => oval(px, py, pr + 7, pr + 6, COAL)).join("") +
      shaded(
        knobs.map(([px, py, pr]) => oval(px, py, pr, pr, "#e8a010")).join("") +
          oval(x, y, r * 0.7, r * 0.6, "#e8a010"),
        spray(x - r * 0.3, y - r * 0.4, r * 0.9, r * 0.8, "#fff4a0", 0.95) +
          spray(x + r * 0.4, y + r * 0.6, r * 0.7, r * 0.5, "#8c4a08", 0.8),
      )
    );
  };
  const skin = "#5a2414";
  return (
    spray(280, 200, 290, 200, "#f8d8a0", 0.75) +
    pigment(
      [
        [48, 378, 28],
        [120, 392, 22],
        [544, 376, 26],
        [566, 56, 26],
        [496, 40, 18],
        [40, 44, 22],
      ]
        .map(([x, y, r]) => stone(x, y, r, r * 0.7, "#6a5a50", "#c8b8a8"))
        .join("") +
        rimmedLimbs(
          [
            [
              [620, 262, 116],
              [500, 246, 112],
              [440, 232, 140],
            ],
            [
              [430, 220, 190],
              [372, 218, 184],
              [330, 220, 176],
            ],
            [
              [430, 150, 60],
              [366, 78, 50],
              [288, 52, 36],
            ],
          ],
          skin,
          COAL,
          10,
        ) +
        [
          [
            [330, 154, 48],
            [190, 112, 42],
            [104, 116, 32],
          ],
          [
            [320, 200, 50],
            [160, 180, 44],
            [60, 184, 33],
          ],
          [
            [320, 248, 50],
            [166, 250, 43],
            [72, 256, 32],
          ],
          [
            [336, 292, 46],
            [210, 314, 38],
            [130, 322, 28],
          ],
        ]
          .map((finger) => rimmed(finger, skin, COAL, 9))
          .join("") +
        shaded(oval(390, 222, 92, 82, skin), spray(380, 220, 90, 80, "#c8703c", 0.8)) +
        nugget(262, 190, 62, 1) +
        nugget(382, 276, 58, 2) +
        nugget(396, 156, 50, 3),
    ) +
    fineLines(
      strokes(
        [
          [536, 200, 6, 96],
          [562, 204, 6, 98],
        ],
        8,
        CREAM,
      ) +
        [
          [240, 164],
          [362, 252],
          [380, 134],
        ]
          .map(([x, y]) =>
            stroke(`M${x - 13} ${y}H${x + 13}M${x} ${y - 13}V${y + 13}`, 5, "#fffbe0"),
          )
          .join("") +
        stroke("M180 72 192 52M214 88 216 66M458 330 474 348M470 312 492 322", 6, "#fff4c0"),
    )
  );
};

export const TECHS = {
  "Gold Ornaments": { seed: 232, draw: goldenCollar },
  "Metal Working": { seed: 233, draw: beatenSheet },
  "Gold Nuggets": { seed: 234, draw: nuggetsInHand },
};
