import { ground, stagAt } from "../background.mjs";
import { face, person } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, shaded, strokes, fineLines } from "../paint.mjs";
import { shape, limb, within, placed } from "../shapes.mjs";
import { rimmed } from "../small_parts.mjs";

const stitchedMoccasins = () => {
  const shoe = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      shaded(
        fill(
          "M-120-84C-90-92-50-92-28-84-24-50 0-30 50-16 110-6 150 14 152 46 152 66 130 72 100 72H-100C-128 72-134 40-130 4-128-30-124-60-120-84Z",
          colour,
          `stroke="#2a0f08" stroke-width="7"`,
        ),
        spray(20, 0, 130, 50, light, 0.75) + spray(0, 74, 160, 22, "#2a0f08", 0.8),
      ) +
        fill(
          "M-134-96C-100-108-50-108-14-94L-22-54-40-64-52-48-68-62-82-46-98-60-112-46-130-58Z",
          "#f8f0dc",
          `stroke="#2a0f08" stroke-width="6"`,
        ) +
        shaded(
          fill("M-14-28C30-14 100-2 122 24 80 34 20 18-14-28Z", "#f0c060"),
          spray(20, 0, 60, 20, "#fff4d0", 0.6),
        ),
    );
  const seams = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      strokes(
        Array.from({ length: 15 }, (unused, k) => [-112 + k * 17, 46, 0, 17]),
        5,
        "#f8f0dc",
      ) +
        dots(
          [
            [14, -8],
            [38, 2],
            [62, 9],
            [88, 16],
          ],
          6,
          "#a4281a",
        ) +
        dots(
          [
            [-100, 6],
            [-76, 6],
            [-52, 6],
            [-88, 24],
            [-64, 24],
          ],
          6,
          "#1f6a70",
        ) +
        stroke("M-126-78C-90-86-50-86-20-76", 5, "#a4281a") +
        stroke("M-30-74C-4-92 14-90 24-70M-30-74C-10-64-2-54 0-40", 6, "#17100c"),
    );
  const track = (x, y, turn) =>
    placed(x, y, 0.6, turn, fill("M-14 40C-26 10-22-40 2-42 24-40 22 4 12 40Z", "#7a4420"));
  return (
    spray(300, 220, 310, 190, "#fbecc0", 0.75) +
    pigment(
      `<g opacity=".7">${track(430, 60, 70) + track(500, 96, 70) + track(556, 50, 70) + track(356, 86, 70)}</g>` +
        ground(388, "#8a5426") +
        shoe(238, 136, 1.12, "#7a2414", "#d8703c") +
        shoe(338, 290, 1.24, "#a4401c", "#f0985c") +
        [16, 40, 62, 90]
          .map((x, k) =>
            limb(
              [
                [x, 408, 9],
                [x + 4, 340, 8],
                [x + (k % 2 ? 24 : -8), 270 + k * 8, 3],
              ],
              "#8a5426",
            ),
          )
          .join(""),
    ) +
    fineLines(seams(238, 136, 1.12) + seams(338, 290, 1.24))
  );
};

const fringedDress = () => {
  const woman = person({
    size: 1.1,
    skin: "#6a2412",
    light: "#d87a44",
    pelt: "#f4e4c0",
    mark: "#f8f0dc",
    isFront: true,
    hair: "long",
    hip: [190, 236],
    chest: [190, 142],
    head: [190, 72],
    arms: [
      [
        [126, 190],
        [104, 252],
      ],
      [
        [254, 190],
        [276, 252],
      ],
    ],
    legs: [
      [
        [176, 320],
        [172, 380],
        [152, 386],
      ],
      [
        [204, 320],
        [208, 380],
        [228, 386],
      ],
    ],
  });
  const fringe = (fromX, fromY, toX, toY, count, dx, dy) =>
    Array.from({ length: count }, (unused, k) => [
      fromX + ((toX - fromX) * k) / (count - 1),
      fromY + ((toY - fromY) * k) / (count - 1),
      dx,
      dy,
    ]);
  return (
    spray(210, 210, 250, 210, "#f8cc90", 0.75) +
    pigment(
      ground(394, "#5a1c10") +
        stagAt(470, 246, 0.86, "#7a2414") +
        woman.paint +
        shaded(
          fill(
            "M152 116C176 132 204 132 228 116L292 176 268 210 236 186C238 240 254 290 270 340H110C126 290 142 240 144 186L112 210 88 176Z",
            "#e8b468",
            `stroke="#3a140a" stroke-width="6"`,
          ),
          spray(190, 210, 40, 120, "#fff0c8", 0.8) + spray(190, 344, 100, 26, "#a4501c", 0.7),
        ) +
        strokes(
          [
            ...fringe(114, 344, 266, 344, 13, 0, 34),
            ...fringe(92, 184, 114, 212, 4, -14, 26),
            ...fringe(288, 184, 266, 212, 4, 14, 26),
          ],
          7,
          "#e8b468",
        ),
    ) +
    fineLines(
      within(
        `<path d="M0 0H600V128H0ZM0 236H86V300H0ZM60 220H134V300H60ZM246 220H320V300H246Z"/>`,
        woman.lines,
      ) +
        stroke("M138 168 154 184 170 168 186 184 202 168 218 184 234 168", 8, "#a4281a") +
        stroke("M146 200H234", 6, "#1f6a70") +
        stroke("M144 250H238M134 292H248", 6, "#17100c") +
        dots(
          [
            [152, 271],
            [172, 271],
            [192, 271],
            [212, 271],
            [232, 271],
          ],
          7,
          "#a4281a",
        ) +
        dots(
          [
            [136, 318],
            [160, 318],
            [184, 318],
            [208, 318],
            [232, 318],
            [252, 318],
          ],
          6,
          "#1f6a70",
        ) +
        dots([[190, 140]], 9, "#1f6a70"),
    )
  );
};

const stiffSleeve = () => {
  const patient = face({
    at: [196, 92],
    size: 1.75,
    look: 1,
    skin: "#a4481c",
    light: "#f0985c",
    hair: "long",
    hairColour: "#120a08",
    mark: "#f8f0dc",
  });
  const cast = [
    [196, 330, 92],
    [262, 356, 96],
    [336, 326, 86],
    [436, 262, 70],
  ];
  return (
    spray(290, 210, 310, 210, "#d8803c", 0.8) +
    pigment(
      shaded(
        fill(
          shape([
            [60, 420],
            [66, 270],
            [104, 186],
            [176, 150],
            [246, 176],
            [286, 260],
            [296, 420],
          ]),
          "#a4481c",
        ),
        spray(210, 220, 80, 90, "#f0985c", 0.6) + spray(80, 340, 60, 110, "#3a140a", 0.8),
      ) +
        patient.paint +
        stroke("M226 160C300 200 360 240 392 288", 13, "#17100c") +
        stroke("M226 160C300 200 360 240 392 288", 7, "#e8c070") +
        stroke("M104 190C100 250 130 300 200 330", 13, "#17100c") +
        stroke("M104 190C100 250 130 300 200 330", 7, "#e8c070") +
        rimmed(
          [
            [132, 214, 70],
            [150, 280, 66],
            [196, 330, 64],
          ],
          "#a4481c",
          "#2a0f08",
          9,
        ) +
        rimmed(
          [
            [430, 266, 52],
            [488, 226, 46],
          ],
          "#a4481c",
          "#2a0f08",
          9,
        ) +
        oval(508, 206, 40, 36, "#a4481c", `stroke="#2a0f08" stroke-width="6"`) +
        shaded(
          limb(
            cast.map(([x, y, w]) => [x, y, w + 9]),
            "#17100c",
          ) + limb(cast, "#f4e8cc"),
          spray(300, 390, 170, 40, "#a8703c", 0.85),
        ),
    ) +
    fineLines(
      patient.lines +
        stroke("M488 180 506 206M508 172 526 200M528 176 540 202", 6, "#2a0f08") +
        [
          [250, 316, 256, 396],
          [306, 294, 338, 366],
          [366, 262, 402, 326],
        ]
          .map(
            ([x, y, toX, toY]) =>
              stroke(`M${x} ${y}L${toX} ${toY}`, 15, "#17100c") +
              stroke(`M${x} ${y}L${toX} ${toY}`, 9, "#a4401c") +
              stroke(`M${x} ${y}l-14-18M${x} ${y}l12-20`, 7, "#e08a50"),
          )
          .join("") +
        stroke("M526 116 542 92M556 144 580 128M562 186 590 184", 7, "#f0dcb0"),
    )
  );
};

export const TECHS = {
  Footwear: { seed: 178, draw: stitchedMoccasins },
  "Buckskin Clothing": { seed: 179, draw: fringedDress },
  "Raw Hide Plaster": { seed: 180, draw: stiffSleeve },
};
