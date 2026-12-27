import { face, lined, painted, person } from "../figures.mjs";
import {
  H,
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import {
  BLOOD,
  BONE,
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
import { bulk, farHerd, grass, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const stallsAndCrowd = () => {
  const stall = (x, y, w, [one, two], goods) => {
    const awning = `M${x} ${y}H${x + w}L${x + w + 12} ${y + 74}Q${x + w - 6} ${y + 92} ${x + w * 0.8} ${y + 76}T${x + w * 0.6} ${y + 78}T${x + w * 0.4} ${y + 78}T${x + w * 0.2} ${y + 78}T${x - 12} ${y + 74}Z`;
    const stripes = Array.from({ length: 7 }, (unused, k) =>
      stroke(
        `M${x + (w / 6) * k} ${y - 10}L${x - 10 + ((w + 20) / 6) * k} ${y + 100}`,
        w / 6 + 2,
        k % 2 === 0 ? one : two,
      ),
    ).join("");
    return (
      patch(
        `M${x + 2} ${y + 40}H${x + w - 2}V270H${x + 2}Z`,
        COAL,
        spray(x + w / 2, 180, w * 0.6, 60, EARTH, 0.9),
      ) +
      goods +
      patch(
        `M${x - 8} 226H${x + w + 8}V312H${x - 8}Z`,
        HIDE,
        spray(x + w * 0.4, 232, w * 0.6, 24, CLAY, 1),
      ) +
      within(
        fill(awning, COAL),
        stripes +
          spray(x + w * 0.3, y + 10, w * 0.5, 40, CHALK, 0.4) +
          spray(x + w * 0.6, y + 90, w * 0.6, 26, COAL, 0.6),
      )
    );
  };
  const heap = (x, colour, light) =>
    [
      [-34, 214],
      [-11, 216],
      [12, 215],
      [35, 214],
      [-22, 194],
      [1, 195],
      [24, 194],
      [-10, 175],
      [13, 175],
    ]
      .map(([dx, y]) =>
        shaded(oval(x + dx, y, 14, 13, colour), spray(x + dx - 4, y - 5, 11, 9, light, 1)),
      )
      .join("");
  const pot = (x, colour, light) =>
    patch(
      `M${x - 11} 162H${x + 11}L${x + 9} 174C${x + 28} 186 ${x + 26} 214 ${x + 12} 228H${x - 12}C${x - 26} 214 ${x - 28} 186 ${x - 9} 174Z`,
      colour,
      spray(x - 6, 184, 18, 20, light, 1),
    );
  const fish = [262, 300, 338]
    .map((x) =>
      limbs(
        [
          [
            [x, 128, 8],
            [x, 152, 21],
            [x, 178, 17],
            [x, 196, 6],
          ],
          [
            [x, 194, 6],
            [x - 10, 208, 9],
          ],
          [
            [x, 194, 6],
            [x + 10, 208, 9],
          ],
        ],
        "#a89c8c",
      ),
    )
    .join("");
  const buyers = [
    [44, 1, COAL, CREAM, "bun"],
    [142, 1, RUST, OCHRE, "long"],
    [242, -1, COAL, RED_OCHRE, "short"],
    [352, 1, OCHRE, SOOT, "short"],
    [452, -1, COAL, OCHRE, "bun"],
    [552, -1, RUST, CREAM, "long"],
  ].map(([x, look, skin, robe, hair]) => ({
    body: bulk(
      [
        [
          [x - 30, 424, 62],
          [x - 8 * look, 382, 62],
          [x + 30, 424, 62],
        ],
        [
          [x - 6 * look, 372, 30],
          [x - 4 * look, 346, 26],
        ],
      ],
      robe,
      { light: robe === SOOT ? CLAY : CHALK, shade: HIDE },
    ),
    ...face({ at: [x, 324], size: 0.94, look, skin, light: skin === COAL ? HIDE : STRAW, hair }),
  }));
  return (
    spray(300, 40, 320, 100, "#f0c080", 0.7) +
    pigment(
      patch("M-10 300H610V420H-10Z", CLAY) +
        stall(22, 54, 160, [RED_OCHRE, CREAM], heap(102, OCHRE, CHALK)) +
        stall(
          418,
          54,
          160,
          [SOOT, OCHRE],
          pot(450, RUST, STRAW) + pot(500, CREAM, CHALK) + pot(550, BRIGHT, STRAW),
        ) +
        stall(218, 20, 164, [CREAM, HIDE], fish) +
        buyers.map(({ body }) => body).join("") +
        painted(buyers),
    ) +
    fineLines(
      lined(buyers) +
        [22, 218, 418]
          .map((x) =>
            stroke(
              `M${x + 10} 250 ${x + 30} 264 ${x + 50} 250 ${x + 70} 264 ${x + 90} 250 ${x + 110} 264 ${x + 130} 250 ${x + 150} 264`,
              5,
              OCHRE,
            ),
          )
          .join("") +
        buyers
          .map((unused, k) =>
            dots(
              [-20, -7, 7, 20].map((dx) => [44 + k * 101 + dx, 396]),
              4,
              k === 3 ? OCHRE : BLOOD,
            ),
          )
          .join("") +
        dots(
          [
            [200, 130],
            [200, 170],
            [398, 130],
            [398, 170],
            [12, 180],
            [590, 180],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const tokensAndGrain = () => {
  const grain = Array.from({ length: 62 }, (unused, k) => {
    const y = 176 + Math.sqrt(k / 62) * 214;
    const half = (y - 150) * 0.62;
    return [448 + (((k * 0.618) % 1) * 2 - 1) * half, y, (k * 47) % 180];
  });
  const token = (x, y, colour, light) =>
    shaded(oval(x, y, 23, 21, colour), spray(x - 7, y - 8, 18, 14, light, 1));
  const cone = (x, y, colour) =>
    patch(
      `M${x} ${y - 28}C${x + 12} ${y - 8} ${x + 24} ${y + 8} ${x + 25} ${y + 18} ${x + 10} ${y + 27} ${x - 10} ${y + 27} ${x - 25} ${y + 18} ${x - 24} ${y + 8} ${x - 12} ${y - 8} ${x} ${y - 28}Z`,
      colour,
      spray(x - 8, y + 2, 14, 20, CHALK, 0.9),
    );
  const pair = [
    inPose("standing", {
      at: [420, 80],
      size: 0.42,
      skin: COAL,
      light: HIDE,
      pelt: OCHRE,
      hair: "short",
      arms: [
        [
          [34, -60],
          [70, -66],
        ],
        [
          [36, -50],
          [70, -54],
        ],
      ],
    }),
    inPose("standing", {
      at: [502, 80],
      size: 0.42,
      look: -1,
      skin: COAL,
      light: HIDE,
      pelt: CREAM,
      hair: "bun",
      arms: [
        [
          [34, -60],
          [66, -66],
        ],
        [
          [36, -50],
          [66, -54],
        ],
      ],
    }),
  ];
  return (
    spray(180, 200, 240, 200, "#c2562f", 0.6) +
    hand(570, 46, 0.5, 8, OCHRE) +
    farHerd([["stag", 330, 60, 0.24]], CLAY, 0.6) +
    pigment(
      patch("M-10 384C150 376 440 378 610 386V420H-10Z", SOOT) +
        patch(
          "M22 212C20 104 98 36 186 38 284 42 344 116 340 214 334 316 264 382 178 380 86 376 26 306 22 212Z",
          CREAM,
          spray(120, 110, 130, 100, CHALK, 1) + spray(230, 370, 170, 90, CLAY, 1),
        ) +
        patch(
          "M84 212C70 160 108 130 130 110 170 124 196 92 232 108 246 140 292 158 284 208 294 254 252 274 238 308 200 296 170 324 134 306 122 276 80 262 84 212Z",
          COAL,
          spray(184, 210, 100, 90, EARTH, 0.9),
        ) +
        cone(142, 172, RED_OCHRE) +
        token(204, 152, OCHRE, CHALK) +
        token(248, 200, RUST, STRAW) +
        token(128, 236, BONE, CHALK) +
        cone(224, 258, BRIGHT) +
        token(172, 266, RED_OCHRE, RUST) +
        token(188, 210, STRAW, CHALK) +
        patch(
          "M448 150C486 200 540 300 596 392H300C356 310 410 206 448 150Z",
          BRIGHT,
          spray(420, 230, 70, 90, STRAW, 0.9) + spray(480, 400, 180, 60, HIDE, 1),
        ) +
        painted(pair) +
        shaded(oval(461, 52, 13, 12, CREAM), spray(458, 48, 10, 8, CHALK, 1)),
    ) +
    fineLines(
      lined(pair) +
        grain
          .map(([x, y, turn], k) =>
            placed(
              x,
              y,
              1,
              turn,
              oval(0, 0, 10, 5, k % 3 === 0 ? HIDE : k % 3 === 1 ? CREAM : STRAW),
            ),
          )
          .join("") +
        dots(around(26, 182, 210, 138, 150), 4.4, CLAY) +
        dots(
          [
            [318, 396],
            [280, 392],
            [250, 400],
            [350, 402],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const towerOfGrain = () => {
  const climber = person({
    hip: [470, 236],
    chest: [462, 178],
    head: [446, 134],
    size: 0.72,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    arms: [
      [
        [434, 178],
        [424, 140],
      ],
      [
        [442, 192],
        [430, 164],
      ],
    ],
    legs: [
      [
        [440, 254],
        [456, 292],
        [440, 298],
      ],
      [
        [452, 270],
        [470, 318],
        [452, 322],
      ],
    ],
  });
  return (
    spray(300, 190, 260, 200, "#fbecc0", 0.6) +
    hand(48, 50, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 96, 160, 0.26],
      ["bison", 540, 60, 0.55],
    ]) +
    pigment(
      patch("M-10 380C150 372 440 374 610 382V420H-10Z", EARTH) +
        patch("M196 326H400V382H190Z", COAL) +
        [204, 266, 330, 392]
          .map(
            (x) =>
              patch(
                `M${x - 13} 394L${x - 8} 338H${x + 8}L${x + 13} 394Z`,
                "#8d8073",
                spray(x - 5, 350, 10, 34, CHALK, 1),
              ) + shaded(oval(x, 336, 27, 10, "#a89c8c"), spray(x - 6, 332, 20, 8, CHALK, 1)),
          )
          .join("") +
        patch(
          "M206 130H390C410 190 412 260 400 322H196C184 260 186 190 206 130Z",
          RED_OCHRE,
          spray(250, 190, 60, 110, RUST, 1) + spray(390, 250, 50, 110, SOOT, 0.8),
        ) +
        patch(
          "M156 148C196 90 250 30 298-4 346 30 400 90 440 148 350 166 246 166 156 148Z",
          SOOT,
          spray(260, 70, 80, 70, CLAY, 1),
        ) +
        patch("M264 190H332V240H264Z", COAL) +
        shaded(oval(298, 240, 36, 17, OCHRE), spray(290, 232, 28, 12, CHALK, 1)) +
        limb(
          [
            [182, 322, 20],
            [414, 322, 20],
          ],
          HIDE,
        ) +
        limbs(
          [
            [
              [420, 118, 13],
              [498, 392, 14],
            ],
            [
              [456, 104, 13],
              [540, 388, 14],
            ],
          ],
          CLAY,
        ) +
        strokes(
          Array.from({ length: 8 }, (unused, k) => [428 + k * 9.6, 146 + k * 31, 38, -6]),
          10,
          STRAW,
        ) +
        climber.paint +
        bulk(
          [
            [
              [84, 380, 18],
              [112, 370, 34],
              [144, 376, 22],
              [160, 382, 9],
            ],
            [
              [84, 380, 8],
              [50, 376, 5],
              [24, 386, 4],
            ],
          ],
          COAL,
          { light: HIDE },
        ) +
        oval(136, 360, 7, 7, HIDE),
    ) +
    fineLines(
      climber.lines +
        stroke("M298 6 212 146M298 6 254 152M298 6V154M298 6 342 152M298 6 384 146", 6, OCHRE) +
        stroke("M200 176Q300 190 398 176M194 270Q300 286 404 270", 7, CREAM) +
        stroke(
          "M196 296 214 284 232 300 250 288 268 302 286 290 304 302 322 290 340 302 358 288 376 300 394 286",
          6,
          OCHRE,
        ) +
        dots(
          [
            [298, 262],
            [286, 276],
            [310, 280],
            [220, 354],
            [246, 366],
            [292, 360],
            [350, 366],
          ],
          5,
          STRAW,
        ) +
        oval(150, 372, 3.4, 3, CREAM) +
        grass(6, 392, OCHRE),
    )
  );
};

export const TECHS = {
  Market: { seed: 365, draw: stallsAndCrowd },
  "Grain Receipt": { seed: 366, draw: tokensAndGrain },
  Granary: { seed: 367, draw: towerOfGrain },
};
