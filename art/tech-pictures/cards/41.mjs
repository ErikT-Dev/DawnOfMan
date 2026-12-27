import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  fineLines,
} from "../paint.mjs";
import { limb, placed, around } from "../shapes.mjs";

const uprightLoom = () => {
  const warps = Array.from({ length: 17 }, (unused, k) => 172 + k * 16);
  const row = (y, colour, height = 18) => fill(`M164 ${y}H436V${y + height}H164Z`, colour);
  const zigzag = (y, colour) =>
    stroke(
      `M168 ${y + 14}${Array.from({ length: 17 }, (unused, k) => `L${184 + k * 15.6} ${y + (k % 2 === 0 ? 0 : 14)}`).join("")}`,
      5,
      colour,
    );
  const holding = (flip, x, y) =>
    placed(
      x,
      y,
      1,
      0,
      [
        [
          [-170, 70, 62],
          [-90, 40, 46],
          [-34, 14, 40],
        ],
        [
          [-34, 4, 20],
          [-4, -6, 17],
          [20, -8, 12],
        ],
        [
          [-30, 16, 20],
          [2, 8, 17],
          [28, 6, 12],
        ],
        [
          [-34, 28, 19],
          [-4, 24, 16],
          [20, 22, 11],
        ],
      ]
        .map(
          (points) =>
            limb(
              points.map(([px, py, width]) => [px, py, width + 7]),
              "#1c0a06",
            ) + limb(points, "#7a2e16"),
        )
        .join(""),
      flip,
    );
  return (
    spray(300, 200, 310, 210, "#f8e8b8", 0.7) +
    hand(52, 60, 0.56, -10, "#8c2a17") +
    hand(548, 60, 0.56, 10, "#8c2a17") +
    pigment(
      limb(
        [
          [118, 410, 24],
          [126, 200, 20],
          [130, 20, 19],
        ],
        "#4a2010",
      ) +
        limb(
          [
            [482, 410, 24],
            [474, 200, 20],
            [470, 20, 19],
          ],
          "#4a2010",
        ) +
        limb(
          [
            [92, 42, 19],
            [300, 38, 21],
            [508, 42, 19],
          ],
          "#4a2010",
        ) +
        row(52, "#efe3c8", 164) +
        row(62, "#a42a16", 24) +
        row(100, "#2a1a14", 30) +
        row(144, "#d8861c", 20) +
        row(178, "#a42a16", 26) +
        limb(
          [
            [106, 300, 10],
            [300, 296, 11],
            [494, 300, 10],
          ],
          "#4a2010",
        ) +
        warps
          .filter((unused, k) => k % 2 === 0)
          .map((x) =>
            shaded(oval(x, 372, 14, 19, "#6a5a50"), spray(x - 4, 364, 10, 12, "#e8dccc", 0.9)),
          )
          .join("") +
        holding(1, 170, 246) +
        holding(-1, 452, 236) +
        limb(
          [
            [196, 250, 6],
            [262, 246, 30],
            [330, 244, 6],
          ],
          "#3a1a10",
        ),
    ) +
    fineLines(
      warps.map((x) => stroke(`M${x} 216V356`, 3.2, "#6a3a1c")).join("") +
        zigzag(108, CREAM) +
        dots(
          warps.map((x) => [x, 74]),
          4,
          CREAM,
        ) +
        dots(
          warps.map((x) => [x, 191]),
          4,
          "#e8b040",
        ) +
        stroke(
          "M236 240V254M246 238V256M256 236V257M266 236V257M276 237V255M286 239V253M324 244C350 240 380 226 432 218",
          4,
          "#e04a24",
        ) +
        stroke("M168 52V216M432 52V216", 3, "#4a2010") +
        dots(
          warps.filter((unused, k) => k % 2 === 0).map((x) => [x, 362]),
          3,
          COAL,
        ),
    )
  );
};

const boneComb = () => {
  const teeth = Array.from({ length: 13 }, (unused, k) => 168 + k * 22);
  const horse =
    "M206 128C204 96 214 78 240 76 274 82 300 82 326 72 338 52 350 34 370 24L372 10 384 22C400 30 416 50 426 66 424 78 412 80 402 72L384 66C378 84 376 104 380 128H356L348 108H262L256 128H232L230 108 222 128Z";
  const strand = (x, bend, colour) =>
    limb(
      [
        [x, 408, 9],
        [x + bend, 350, 9],
        [x - bend, 300, 8],
        [x, 250, 5],
      ],
      colour,
    );
  return (
    spray(300, 200, 300, 210, "#c98a4e", 0.65) +
    hand(48, 60, 0.56, -10, "#c2562f") +
    hand(552, 60, 0.56, 10, "#c2562f") +
    pigment(
      shaded(
        fill(horse, CREAM) +
          fill("M150 122H450C462 150 456 178 446 198H154C144 178 138 150 150 122Z", CREAM) +
          teeth
            .map((x, k) =>
              limb(
                [
                  [x, 190, 15],
                  [x, 280, 13],
                  [x, k % 12 === 0 ? 350 : 362, 5],
                ],
                CREAM,
              ),
            )
            .join(""),
        spray(420, 180, 90, 160, "#b08048", 0.7) + spray(200, 330, 200, 50, "#c89a5c", 0.6),
      ) +
        Array.from({ length: 9 }, (unused, k) =>
          shaded(
            oval(540 - (k % 2) * 16, 128 + k * 31, 19, 23, "#17100c"),
            spray(536 - (k % 2) * 16, 120 + k * 31, 14, 12, "#a87a4c", 0.9),
          ),
        ).join("") +
        limb(
          [
            [534, 396, 18],
            [530, 420, 8],
          ],
          "#17100c",
        ) +
        stroke("M518 388H550", 8, "#c2562f") +
        [strand(44, 14, "#17100c"), strand(66, 16, "#4a2414"), strand(90, 14, "#17100c")].join(""),
    ) +
    fineLines(
      dots(around(24, 300, 160, 128, 22, 0), 4.4, "#8c2a17") +
        stroke("M232 160 252 148 272 160 292 148 312 160 332 148 352 160 368 150", 4.4, "#5a2a18") +
        dots([[392, 44]], 3.6, COAL) +
        stroke("M340 58 348 72M330 70 338 84M350 44 360 58M362 32 372 44", 4, "#5a2a18") +
        stroke("M206 100C188 106 184 116 188 124", 8, CREAM) +
        dots(
          [
            [250, 94],
            [272, 96],
            [294, 96],
            [316, 92],
          ],
          3.4,
          "#8c2a17",
        ),
    )
  );
};

const dropSpindle = () => {
  const spinner = person({
    size: 1.08,
    skin: "#5a1f10",
    light: "#c2562f",
    pelt: "#e8b040",
    hair: "bun",
    look: -1,
    hip: [436, 246],
    chest: [432, 148],
    head: [414, 88],
    arms: [
      [
        [366, 176],
        [306, 156],
      ],
      [
        [400, 100],
        [336, 62],
      ],
    ],
    legs: [
      [
        [426, 316],
        [440, 382],
        [410, 388],
      ],
      [
        [452, 318],
        [470, 384],
        [440, 392],
      ],
    ],
    skirt: 0.85,
  });
  const fleece = [
    [70, 76, 48],
    [120, 52, 50],
    [176, 56, 46],
    [92, 112, 44],
    [148, 104, 50],
    [200, 90, 38],
  ];
  return (
    spray(280, 200, 320, 200, "#f8dca8", 0.65) +
    hand(548, 60, 0.56, 10, "#8c2a17") +
    pigment(
      ground(396, "#5a2a18") +
        fleece
          .map(([x, y, size]) =>
            shaded(
              oval(x, y, size, size * 0.78, "#f4ead4"),
              spray(x + 12, y + 20, size, size * 0.6, "#b89468", 0.7),
            ),
          )
          .join("") +
        limb(
          [
            [214, 84, 40],
            [270, 68, 20],
            [336, 62, 10],
          ],
          "#f4ead4",
        ) +
        limb(
          [
            [334, 64, 7],
            [300, 160, 7],
            [226, 230, 7],
          ],
          CREAM,
        ) +
        spinner.paint +
        limb(
          [
            [226, 218, 9],
            [222, 300, 13],
            [218, 384, 7],
          ],
          "#4a2010",
        ) +
        fill("M222 238C262 256 266 292 246 326H196C176 292 182 256 222 238Z", CREAM) +
        shaded(oval(220, 336, 62, 19, "#8c2a17"), spray(200, 330, 40, 10, "#e88a50", 0.9)),
    ) +
    fineLines(
      spinner.lines +
        stroke("M194 270 252 262M188 284 256 276M188 298 256 290M192 312 252 304", 3.4, "#a8784a") +
        stroke(
          "M50 74C60 58 84 58 88 74M104 44C116 30 140 34 142 50M160 50C172 38 192 42 194 58M76 112C88 98 112 102 112 116M132 100C146 86 168 92 168 106",
          4.4,
          "#a8784a",
        ) +
        stroke(
          "M136 322C130 350 160 368 196 372M304 322C312 350 280 368 246 372M136 322 126 336M136 322 148 332M304 322 292 332M304 322 316 334",
          4.6,
          "#8c2a17",
        ) +
        dots(
          [
            [40, 200],
            [62, 214],
            [40, 230],
            [62, 246],
            [40, 262],
          ],
          5,
          "#8c2a17",
        ),
    )
  );
};

export const TECHS = {
  Weaving: { seed: 118, draw: uprightLoom },
  Comb: { seed: 119, draw: boneComb },
  "Spinning Fiber": { seed: 120, draw: dropSpindle },
};
