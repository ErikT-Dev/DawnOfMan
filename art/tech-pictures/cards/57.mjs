import { ground } from "../background.mjs";
import { hide, vat } from "../camp_parts.mjs";
import { person, painted, lined } from "../figures.mjs";
import { stroke, fill, spray, dots, pigment, shaded, COAL, fineLines } from "../paint.mjs";
import { shape, limb, within, placed } from "../shapes.mjs";
import { rimmed } from "../small_parts.mjs";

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
  const pegs = [
    [-88, -96],
    [-30, -92],
    [30, -92],
    [88, -96],
    [92, -30],
    [88, 34],
    [98, 94],
    [30, 96],
    [-30, 96],
    [-98, 94],
    [-88, 34],
    [-92, -30],
  ];
  const cords = pegs.map(([x, y]) => {
    const far = Math.abs(x) > 80 ? [Math.sign(x) * 172, y * 1.1] : [x * 1.2, Math.sign(y) * 164];
    return `M${300 + x * 1.18} ${204 + y * 1.2}L${300 + far[0]} ${204 + far[1]}`;
  });
  return (
    spray(300, 200, 300, 210, "#c8702c", 0.75) +
    pigment(
      stroke(cords.join(""), 10, "#e8c070") +
        shaded(
          hide(300, 200, 1.36, 0, "#f0dcb0", `stroke="#17100c" stroke-width="5"`),
          spray(300, 190, 60, 130, "#fffaf0", 0.9) +
            spray(190, 300, 90, 80, "#a8622c", 0.8) +
            spray(410, 300, 90, 80, "#a8622c", 0.8) +
            spray(300, 60, 120, 40, "#a8622c", 0.7),
        ) +
        [
          [
            [124, 6, 17],
            [128, 402, 19],
          ],
          [
            [476, 6, 17],
            [472, 402, 19],
          ],
          [
            [96, 32, 16],
            [504, 36, 16],
          ],
          [
            [96, 374, 16],
            [504, 372, 16],
          ],
        ]
          .map((points) => rimmed(points, "#a4562c", "#17100c", 7))
          .join(""),
    ) +
    fineLines(
      [
        [125, 33],
        [475, 35],
        [128, 374],
        [472, 372],
      ]
        .map(([x, y]) =>
          stroke(
            `M${x - 14} ${y - 14}L${x + 14} ${y + 14}M${x + 14} ${y - 14}L${x - 14} ${y + 14}`,
            6,
            "#f0dcb0",
          ),
        )
        .join("") +
        stroke("M300 100V290M286 130V260M314 130V260", 3.4, "#c89a5c") +
        stroke(
          "M18 120C40 108 56 130 82 116M14 200C40 188 56 210 84 196M20 280C40 268 58 290 84 276",
          6,
          "#d8b070",
        ) +
        stroke(
          "M520 120C544 108 560 130 586 116M516 200C544 188 560 210 588 196M518 280C544 268 560 290 586 276",
          6,
          "#d8b070",
        ),
    )
  );
};

export const TECHS = {
  Tannery: { seed: 166, draw: vatsOfHides },
  "Oak Bark Tanning": { seed: 167, draw: barkPeeledOff },
  "Drying Leather": { seed: 168, draw: stretchedHide },
};
