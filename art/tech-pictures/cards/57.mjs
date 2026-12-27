import { ground } from "../background.mjs";
import { hide, vat } from "../camp_parts.mjs";
import { lined, painted, person } from "../figures.mjs";
import { fur } from "../fur.mjs";
import { dots, fill, fineLines, hand, pigment, shaded, spray, stroke } from "../paint.mjs";
import { BONE, BRIGHT, CHALK, CLAY, COAL, CREAM, HIDE, OCHRE, SOOT, STRAW } from "../palette.mjs";
import { bandsOn, bulk, farHerd, grass, patch } from "../patches.mjs";
import { limb, limbs, placed, shape, within } from "../shapes.mjs";

const vatsOfHides = () => {
  const worker = (x, look, skin, pelt) =>
    person({
      size: 0.8,
      skin,
      light: "#c86a34",
      pelt,
      look,
      hair: "bun",
      hip: [x, 206],
      chest: [x + 10 * look, 142],
      head: [x + 24 * look, 90],
      arms: [
        [
          [x + 44 * look, 162],
          [x + 72 * look, 138],
        ],
        [
          [x + 40 * look, 130],
          [x + 74 * look, 104],
        ],
      ],
      legs: [
        [
          [x - 14, 262],
          [x - 18, 320],
          [x, 326],
        ],
        [
          [x + 16, 262],
          [x + 16, 320],
          [x + 34, 326],
        ],
      ],
    });
  const workers = [worker(156, -1, "#17100c", "#e8b040"), worker(444, 1, "#17100c", "#f0dcb0")];
  const pole = (x, toX) =>
    limb(
      [
        [x, 22, 10],
        [toX, 292, 10],
      ],
      "#e8c070",
    );
  const hanging = (x, y, colour, dark) =>
    shaded(
      fill(
        `M${x - 44} ${y - 4}C${x - 20} ${y - 26} ${x + 18} ${y - 26} ${x + 40} ${y - 4}L${x + 44} ${y + 62} ${x + 22} ${y + 48} ${x + 12} ${y + 84} ${x - 8} ${y + 54} ${x - 32} ${y + 72}Z`,
        colour,
      ),
      spray(x + 26, y + 40, 26, 60, dark, 0.7),
    );
  return (
    spray(300, 170, 310, 180, "#d8803c", 0.7) +
    pigment(
      painted(workers) +
        pole(66, 96) +
        pole(534, 504) +
        vat(98, 282, 1.04, "#2a120a", "#c87a3c", "#e8a030") +
        vat(300, 282, 1.04, "#2a120a", "#c87a3c", "#f0dcb0") +
        vat(502, 282, 1.04, "#2a120a", "#c87a3c", "#e8a030") +
        hanging(126, 292, "#f4e8cc", "#b07c44") +
        hanging(284, 292, "#e8a838", "#8c4a1c") +
        hanging(478, 292, "#f4e8cc", "#b07c44") +
        limb(
          [
            [226, 50, 10],
            [300, 42, 10],
            [374, 50, 10],
          ],
          "#17100c",
        ) +
        placed(300, 118, 0.56, 0, hide(0, 0, 1, 0, "#f4e8cc")),
    ) +
    fineLines(
      within(`<path d="M0 0H600V252H0Z"/>`, lined(workers)) +
        stroke("M262 48 258 66M338 48 342 66", 5, "#f4e8cc") +
        dots(
          [
            [282, 200],
            [318, 206],
            [300, 222],
            [290, 244],
            [314, 236],
          ],
          5,
          "#f4e8cc",
        ) +
        stroke("M60 284Q74 278 88 284M340 288Q352 282 364 288M540 286Q550 280 560 286", 4, COAL),
    )
  );
};

const barkPeeledOff = () => {
  const leaf = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      fill(
        shape([
          [0, 60],
          [14, 44],
          [34, 40],
          [28, 20],
          [44, 6],
          [30, -10],
          [36, -32],
          [18, -40],
          [0, -66],
          [-18, -40],
          [-36, -32],
          [-30, -10],
          [-44, 6],
          [-28, 20],
          [-34, 40],
          [-14, 44],
        ]),
        colour,
      ) + stroke("M0 84V-44M0 26 22 12M0 26-22 12M0-6 20-20M0-6-20-20", 5, "#2e160e"),
    );
  const acorn = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      shaded(
        fill("M-20-4C-22 24-8 40 0 50 8 40 22 24 20-4Z", "#c8701c"),
        spray(-8, 10, 12, 24, "#f8c870", 0.9),
      ) +
        fill("M-27 0C-26-28 26-28 27 0Z", "#4a2010") +
        stroke("M0-20V-38", 7, "#4a2010"),
    );
  const peeler = person({
    size: 0.86,
    skin: "#8c3a1c",
    light: "#e08a50",
    pelt: "#f4e8cc",
    look: -1,
    hair: "long",
    hip: [470, 268],
    chest: [446, 194],
    head: [424, 138],
    arms: [
      [
        [392, 214],
        [346, 218],
      ],
      [
        [394, 184],
        [342, 178],
      ],
    ],
    legs: [
      [
        [440, 322],
        [452, 378],
        [430, 388],
      ],
      [
        [508, 322],
        [528, 376],
        [506, 388],
      ],
    ],
  });
  return (
    spray(250, 200, 240, 210, "#fbecc0", 0.7) +
    pigment(
      ground(396, "#6a3414") +
        shaded(
          fill("M130-10C140 120 132 260 96 420H330C292 280 288 130 300-10Z", "#2e160e"),
          spray(150, 200, 30, 220, "#8c4a24", 0.8),
        ) +
        shaded(
          fill(
            "M196-10C204 90 200 200 186 344L240 372 284 340C270 220 266 100 272-10Z",
            "#f0b060",
            `stroke="#17100c" stroke-width="6"`,
          ),
          spray(220, 150, 26, 200, "#fff0c8", 0.9),
        ) +
        shaded(
          fill(
            "M272 60C300 90 330 130 352 166L346 232C330 210 300 190 276 180Z",
            "#5a2814",
            `stroke="#17100c" stroke-width="6"`,
          ),
          spray(290, 130, 20, 60, "#c87a40", 0.8),
        ) +
        peeler.paint +
        leaf(66, 90, 1.05, -24, "#a4562c") +
        leaf(500, 60, 0.8, 40, "#a4562c") +
        acorn(56, 230, 1, 12) +
        acorn(92, 330, 0.8, -20) +
        acorn(566, 150, 0.8, -14),
    ) +
    fineLines(
      peeler.lines +
        stroke(
          "M150 20C156 110 150 230 128 370M172 10C178 120 172 240 156 390M296 260 312 390",
          5,
          "#120806",
        ) +
        stroke("M222 40V110M244 90V180M224 170V240M246 230V310M216 280V330", 4, "#b8702c"),
    )
  );
};

const stretchedHide = () => {
  const skin =
    "M236 74C256 92 344 92 364 74 392 62 422 60 436 84 420 122 396 160 396 206S420 290 442 324C430 350 396 350 366 338 340 332 320 346 300 372 280 346 260 332 234 338 204 350 170 350 158 324 180 290 204 252 204 206S180 122 164 84C178 60 208 62 236 74Z";
  const cords = [
    [178, 82, 122, 46],
    [422, 82, 478, 46],
    [168, 324, 122, 356],
    [432, 324, 478, 356],
    [206, 206, 124, 206],
    [394, 206, 476, 206],
    [186, 132, 124, 128],
    [414, 132, 476, 128],
    [186, 276, 124, 284],
    [414, 276, 476, 284],
    [300, 86, 300, 34],
    [300, 366, 300, 384],
  ];
  return (
    spray(300, 200, 260, 200, "#b8864e", 0.65) +
    hand(48, 56, 0.56, -10, OCHRE) +
    hand(552, 56, 0.56, 10, OCHRE) +
    farHerd(
      [
        ["bison", 58, 344, 0.46],
        ["bison", 546, 344, 0.46, -1],
      ],
      CLAY,
      0.5,
    ) +
    pigment(
      grass(5, 404, SOOT) +
        bulk(
          [
            [
              [116, -6, 24],
              [112, 200, 26],
              [106, 420, 30],
            ],
            [
              [484, -6, 24],
              [488, 200, 26],
              [494, 420, 30],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: SOOT },
        ) +
        bulk(
          [
            [
              [72, 32, 22],
              [300, 26, 24],
              [528, 32, 22],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        bulk(
          [
            [
              [72, 384, 22],
              [300, 388, 24],
              [528, 384, 22],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        limbs(
          cords.map(([fromX, fromY, toX, toY]) => [
            [fromX, fromY, 8],
            [toX, toY, 8],
          ]),
          CREAM,
        ) +
        patch(
          skin,
          CREAM,
          spray(300, 200, 90, 120, CHALK, 0.9) +
            spray(180, 90, 70, 50, CLAY, 0.85) +
            spray(420, 90, 70, 50, CLAY, 0.85) +
            spray(180, 330, 70, 50, CLAY, 0.85) +
            spray(420, 330, 70, 50, CLAY, 0.85) +
            spray(300, 360, 50, 40, HIDE, 0.8),
        ),
    ) +
    fineLines(
      bandsOn(
        [
          [112, 32, 0.8],
          [488, 32, 0.8],
        ].flatMap(([x, y, turn]) => [
          [x, y, turn, 22],
          [x, y, -turn, 22],
          [x, 386, turn, 22],
          [x, 386, -turn, 22],
        ]),
        7,
        CHALK,
      ) +
        within(
          fill(skin, COAL),
          fur(6, 16, 180, 70, 60, 270, -4, 9, 3, [HIDE]) +
            fur(9, 16, 366, 70, 60, 270, 4, 9, 3, [HIDE]),
        ) +
        stroke(
          "M288 130C284 190 286 250 292 300M300 120V310M312 130C316 190 314 250 308 300",
          4,
          CLAY,
        ) +
        stroke(
          "M12 150C30 142 46 158 78 148M8 206C30 198 50 214 84 204M12 262C34 254 50 270 78 260M522 150C540 142 556 158 588 148M516 206C540 198 560 214 592 204M522 262C544 254 560 270 588 260",
          6,
          BONE,
        ),
    )
  );
};

export const TECHS = {
  Tannery: { seed: 166, draw: vatsOfHides },
  "Oak Bark Tanning": { seed: 167, draw: barkPeeledOff },
  "Drying Leather": { seed: 168, draw: stretchedHide },
};
