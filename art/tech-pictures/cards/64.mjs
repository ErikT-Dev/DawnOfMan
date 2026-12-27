import { person, painted, lined } from "../figures.mjs";
import {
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
import { limb, limbs, within, placed, around } from "../shapes.mjs";
import { rimmed, fish } from "../small_parts.mjs";

const bowlsToTheSun = () => {
  const bather = (x, y, size, pelt) =>
    person({
      size,
      skin: "#d8803c",
      light: "#fbc880",
      shade: "#8c3a1c",
      pelt,
      mark: "#17100c",
      eye: "#fffaf0",
      isFront: true,
      hair: "long",
      hip: [x, y + 78 * size],
      chest: [x, y],
      head: [x, y - 62 * size],
      arms: [
        [
          [x - 56 * size, y - 40 * size],
          [x - 24 * size, y - 112 * size],
        ],
        [
          [x + 56 * size, y - 40 * size],
          [x + 24 * size, y - 112 * size],
        ],
      ],
    });
  const places = [
    [110, 250, 0.86],
    [300, 244, 0.98],
    [490, 250, 0.86],
  ];
  const bathers = places.map(([x, y, size]) => bather(x, y, size, "#e8b040"));
  const bowl = ([x, y, size]) =>
    placed(
      x,
      y - 118 * size,
      size,
      0,
      fill(
        "M-46-22H46C44 10 20 22 0 22S-44 10-46-22Z",
        "#f4e8cc",
        `stroke="#17100c" stroke-width="5"`,
      ) + oval(0, -22, 46, 9, "#2f8a90"),
    );
  const wave = (y, colour) =>
    fill(
      `M-10 ${y}C40 ${y - 16} 70 ${y + 14} 120 ${y}S200 ${y + 14} 250 ${y}S330 ${y + 14} 380 ${y}S460 ${y + 14} 510 ${y}S580 ${y + 12} 612 ${y}V420H-10Z`,
      colour,
    );
  const flower = (x, y) =>
    around(6, x, y, 12, 6)
      .map(([px, py]) => oval(px, py, 7, 5, "#f8f0dc"))
      .join("") + oval(x, y, 6, 4, "#e8a020");
  return (
    spray(300, 30, 320, 170, "#f8b040", 0.95) +
    pigment(
      oval(300, 6, 74, 62, "#f8c848") +
        strokes(
          around(11, 300, 6, 96, 82, 0.1, Math.PI).map(([x, y]) => [
            x,
            y,
            (x - 300) * 0.42,
            (y - 6) * 0.3,
          ]),
          9,
          "#f8c848",
        ) +
        painted(bathers) +
        places.map(bowl).join("") +
        wave(312, "#1f6a70") +
        wave(362, "#174e58"),
    ) +
    fineLines(
      within(`<path d="M0 0H600V306H0Z"/>`, lined(bathers)) +
        places
          .map(([x]) =>
            stroke(
              `M${x - 58} 326Q${x} 344 ${x + 58} 326M${x - 78} 340Q${x} 364 ${x + 78} 340`,
              5,
              "#c8e4d8",
            ),
          )
          .join("") +
        [
          [36, 352],
          [204, 340],
          [398, 342],
          [566, 354],
          [150, 388],
          [452, 388],
          [300, 384],
        ]
          .map(([x, y]) => flower(x, y))
          .join(""),
    )
  );
};

const paintedPaddle = () => {
  const blade = fill(
    "M-6-60C50-52 66 0 62 70 58 130 30 168 0 176-30 168-58 130-62 70-66 0-50-52 6-60Z",
    "#a4401c",
    `stroke="#17100c" stroke-width="8"`,
  );
  const paddle = placed(
    228,
    236,
    1.02,
    48,
    limb(
      [
        [0, -350, 34],
        [0, -200, 32],
        [0, -20, 38],
      ],
      "#17100c",
    ) +
      limb(
        [
          [0, -350, 21],
          [0, -200, 20],
          [0, -20, 26],
        ],
        "#8c4a20",
      ) +
      blade +
      shaded(
        blade,
        fill("M-80 6H80V46H-80ZM-80 118H80V190H-80Z", "#f8f0dc") +
          spray(-40, 60, 30, 110, "#f09a5c", 0.6),
      ),
  );
  return (
    spray(300, 200, 310, 200, "#fbecc0", 0.7) +
    pigment(
      fill("M-10 300C60 284 120 316 190 300S330 316 400 300 540 314 612 298V420H-10Z", "#2f7a80") +
        paddle +
        limbs(
          [
            [
              [508, 366, 7],
              [508, 288, 7],
            ],
            [
              [528, 366, 7],
              [526, 288, 7],
            ],
            [
              [470, 256, 14],
              [506, 270, 46],
              [552, 278, 24],
              [584, 292, 6],
            ],
            [
              [486, 262, 19],
              [474, 220, 13],
              [500, 190, 12],
              [494, 160, 15],
            ],
            [
              [494, 158, 13],
              [462, 164, 4],
            ],
            [
              [496, 152, 8],
              [526, 146, 3],
            ],
          ],
          "#17100c",
        ),
    ) +
    fineLines(
      placed(
        228,
        236,
        1.02,
        48,
        stroke("M-50 26-34 14-17 38 0 14 17 38 34 14 50 26", 7, "#17100c") +
          stroke("M0 66C22 66 22 100 0 100-16 98-16 78 0 80", 8, "#f8f0dc") +
          dots(
            [
              [-34, 82],
              [34, 82],
              [0, 142],
              [-20, 132],
              [20, 132],
            ],
            6,
            "#17100c",
          ) +
          stroke("M-10-90H10M-10-104H10M-10-118H10M-10-250H10M-10-264H10", 6, "#f8f0dc"),
      ) +
        dots([[498, 158]], 3, CREAM) +
        stroke(
          "M30 392C20 366 50 352 70 368 84 384 60 398 52 384M150 392C140 370 166 358 184 372 196 386 176 396 170 384M300 350C322 338 344 360 366 348M400 390C422 378 444 400 466 388M250 390C266 382 282 396 298 388",
          6,
          "#e0f0e4",
        ) +
        [
          [96, 230],
          [70, 196],
          [60, 254],
          [40, 226],
        ]
          .map(([x, y]) =>
            fill(
              `M${x} ${y - 16}C${x + 14} ${y + 8} ${x - 14} ${y + 8} ${x} ${y - 16}Z`,
              "#1f6a70",
            ),
          )
          .join(""),
    )
  );
};

const dugoutCanoe = () => {
  const paddler = (x, skin, pelt) =>
    person({
      size: 0.88,
      skin,
      light: "#f0a060",
      pelt,
      look: 1,
      hair: "long",
      mark: "#f8f0dc",
      hip: [x, 236],
      chest: [x + 14, 164],
      head: [x + 32, 108],
      arms: [
        [
          [x + 56, 158],
          [x + 74, 126],
        ],
        [
          [x + 48, 198],
          [x + 86, 206],
        ],
      ],
    });
  const paddlers = [paddler(150, "#a4401c", "#f0dcb0"), paddler(356, "#a4401c", "#e8b050")];
  const oar = (x) =>
    rimmed(
      [
        [x + 70, 96, 11],
        [x + 92, 250, 11],
      ],
      "#e8c070",
    ) +
    fill(
      `M${x + 84} 250C${x + 74} 290 ${x + 84} 350 ${x + 104} 362 ${x + 124} 346 ${x + 118} 280 ${x + 102} 248Z`,
      "#e8c070",
      `stroke="#17100c" stroke-width="5"`,
    );
  return (
    spray(300, 180, 310, 190, "#d8803c", 0.8) +
    pigment(
      painted(paddlers) +
        shaded(
          fill(
            "M16 214C40 226 70 236 110 238H490C530 236 560 224 586 204 584 262 544 316 480 322H130C70 318 24 274 16 214Z",
            "#c8803c",
            `stroke="#17100c" stroke-width="7"`,
          ),
          spray(300, 320, 260, 36, "#3a180e", 0.9) + spray(300, 244, 260, 16, "#fbd090", 0.8),
        ) +
        fill(
          "M-10 316C40 302 80 330 130 316S230 330 280 316 380 330 430 316 530 330 612 312V420H-10Z",
          "#1f5a64",
        ) +
        oar(150) +
        oar(356) +
        fish(90, 372, 0.7, 4, "#e8a050", COAL) +
        fish(340, 384, 0.7, -4, "#e8a050", COAL) +
        fish(540, 366, 0.7, 6, "#e8a050", COAL, -1),
    ) +
    fineLines(
      within(`<path d="M0 0H600V232H0Z"/>`, lined(paddlers)) +
        stroke(
          "M70 262C160 276 240 264 320 274S470 266 530 258M110 290C200 300 280 288 380 298",
          4.5,
          "#5a2410",
        ) +
        stroke("M40 236C52 232 60 246 50 250 44 252 40 246 44 242", 5, "#17100c") +
        stroke(
          "M30 344C50 334 70 354 90 344M160 344C180 334 200 354 220 344M300 350C320 340 340 360 350 350M480 344C500 334 520 354 540 344",
          6,
          "#c8e4d8",
        ),
    )
  );
};

export const TECHS = {
  "Water Rituals": { seed: 187, draw: bowlsToTheSun },
  Oar: { seed: 188, draw: paintedPaddle },
  Logboat: { seed: 189, draw: dugoutCanoe },
};
