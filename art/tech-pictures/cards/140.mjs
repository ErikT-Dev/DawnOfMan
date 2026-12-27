import { aurochs } from "../background.mjs";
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
import { bulk, farHerd, fist, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, line, placed, shape } from "../shapes.mjs";

const armiesOnTheBoard = () => {
  const rows = 5;
  const columns = 7;
  const corner = (column, row) => {
    const y = 128 + row * 36 + row * row * 3.4;
    const half = 178 + (y - 128) * 0.44;
    return [300 - half + (column / columns) * half * 2, y];
  };
  const squares = Array.from({ length: rows * columns }, (unused, k) => {
    const [column, row] = [k % columns, Math.floor(k / columns)];
    const [a, b, c, d] = [
      corner(column, row),
      corner(column + 1, row),
      corner(column + 1, row + 1),
      corner(column, row + 1),
    ];
    return fill(
      `M${a.join(" ")}L${b.join(" ")}L${c.join(" ")}L${d.join(" ")}Z`,
      k % 2 === 0 ? BLOOD : OCHRE,
    );
  }).join("");
  const piece = (column, row, colour, light, trim) => {
    const [x, y] = corner(column + 0.5, row + 0.72);
    const size = 0.62 + row * 0.1;
    return placed(
      x,
      y,
      size,
      0,
      bulk(
        [
          [
            [0, 0, 44],
            [0, -26, 30],
            [0, -52, 25],
          ],
          [
            [0, -68, 33],
            [0, -72, 32],
          ],
        ],
        colour,
        { light, shade: SOOT },
      ) +
        limb(
          [
            [-12, -48, 7],
            [12, -48, 7],
          ],
          trim,
        ) +
        shaded(oval(0, -20, 11, 12, trim)),
    );
  };
  const player = fist({
    at: [330, 84],
    size: 0.84,
    flip: -1,
    turn: -26,
    skin: COAL,
    light: HIDE,
    shade: COAL,
    elbow: [-240, 0],
  });
  const board = `M${corner(0, 0).join(" ")}L${corner(columns, 0).join(" ")}L${corner(columns, rows).join(" ")}L${corner(0, rows).join(" ")}Z`;
  return (
    spray(300, 90, 300, 110, "#f0c080", 0.7) +
    hand(48, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 130, 70, 0.26],
      ["stag", 188, 60, 0.2],
    ]) +
    pigment(
      patch("M84 118H516L596 420H4Z", HIDE) +
        shaded(
          `${fill(board, OCHRE)}${squares}`,
          spray(240, 160, 190, 60, CHALK, 0.4) + spray(320, 400, 260, 50, SOOT, 0.6),
        ) +
        [0, 1, 2, 4, 5, 6].map((column) => piece(column, 0, COAL, HIDE, RUST)).join("") +
        piece(1, 1, COAL, HIDE, RUST) +
        piece(5, 1, COAL, HIDE, RUST) +
        placed(
          330,
          172,
          0.86,
          8,
          bulk(
            [
              [
                [0, 0, 44],
                [0, -26, 30],
                [0, -52, 25],
              ],
              [
                [0, -68, 33],
                [0, -72, 32],
              ],
            ],
            CREAM,
            { light: CHALK, shade: CLAY },
          ),
        ) +
        player.paint +
        piece(2, 3, CREAM, CHALK, RED_OCHRE) +
        [0, 1, 2, 3, 4, 5, 6].map((column) => piece(column, 4, CREAM, CHALK, RED_OCHRE)).join(""),
    ) +
    fineLines(
      player.lines +
        dots(
          [
            [40, 250],
            [28, 300],
            [60, 200],
            [560, 250],
            [572, 300],
            [542, 200],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const landOnAHide = () => {
  const hill = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-46 22C-34-14-16-34 0-36 18-34 34-12 46 22Z",
        colour,
        spray(-10, -24, 30, 26, light, 1),
      ),
    );
  const home = (x, y) =>
    patch(`M${x - 13} ${y}H${x + 13}V${y + 18}H${x - 13}Z`, CREAM) +
    patch(`M${x - 20} ${y + 2}L${x} ${y - 18}L${x + 20} ${y + 2}Z`, RED_OCHRE);
  const wood = (x, y) =>
    [
      [0, 0],
      [18, 6],
      [-16, 8],
      [4, 16],
    ]
      .map(([dx, dy]) =>
        shaded(oval(x + dx, y + dy, 13, 11, COAL), spray(x + dx - 4, y + dy - 5, 9, 7, CLAY, 0.8)),
      )
      .join("");
  const walker = inPose("standing", {
    at: [552, 286],
    size: 0.66,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: BLOOD,
    hair: "short",
    arms: [
      [
        [-24, -44],
        [-40, -10],
      ],
      [
        [38, -70],
        [80, -76],
      ],
    ],
  });
  return (
    spray(280, 200, 320, 200, "#f0dcae", 0.5) +
    hand(560, 48, 0.5, 10, BLOOD) +
    farHerd([["stag", 566, 128, 0.22, -1]]) +
    pigment(
      patch(
        "M30 30C52 14 76 22 90 46 160 66 220 40 262 34 276 14 300 14 312 34 360 40 410 62 456 44 474 20 498 26 504 50 498 84 470 96 462 122 470 180 470 240 460 292 476 318 506 328 506 362 498 390 470 388 452 366 400 344 330 358 280 362 220 362 150 344 96 368 78 392 46 390 40 362 42 330 70 318 80 292 66 240 66 180 82 122 74 96 36 78 30 30Z",
        EARTH,
        spray(200, 100, 200, 90, HIDE, 1) + spray(380, 320, 150, 70, COAL, 0.7),
      ) +
        limb(
          [
            [146, 122, 9],
            [176, 160, 15],
            [160, 206, 19],
            [214, 238, 21],
            [274, 214, 23],
            [322, 246, 27],
            [364, 292, 38],
          ],
          CREAM,
        ) +
        patch(
          "M330 284C366 262 430 268 452 292 450 322 430 340 392 340 350 340 322 318 330 284Z",
          CREAM,
          spray(380, 286, 50, 24, CHALK, 1),
        ) +
        hill(196, 104, 0.94, OCHRE, STRAW) +
        hill(116, 116, 1.06, CLAY, STRAW) +
        hill(264, 116, 0.8, BRIGHT, CHALK) +
        wood(394, 112) +
        wood(430, 146) +
        wood(120, 300) +
        home(228, 296) +
        home(268, 306) +
        home(362, 190) +
        home(120, 226) +
        patch("M372 304C390 316 412 316 428 302 424 326 380 328 372 304Z", RED_OCHRE) +
        limb(
          [
            [400, 304, 5],
            [400, 280, 5],
          ],
          RED_OCHRE,
        ) +
        [
          [58, 52],
          [480, 60],
          [68, 364],
          [478, 360],
        ]
          .map(([x, y]) =>
            shaded(oval(x, y, 21, 17, "#8d8073"), spray(x - 6, y - 7, 18, 13, CHALK, 1)),
          )
          .join("") +
        walker.paint,
    ) +
    fineLines(
      walker.lines +
        aurochs(330, 146, 0.46, STRAW) +
        aurochs(302, 176, 0.38, STRAW) +
        dots(
          [
            [250, 280],
            [270, 262],
            [300, 282],
            [336, 228],
            [346, 214],
            [180, 260],
            [152, 246],
          ],
          4,
          OCHRE,
        ) +
        ripples(
          [
            [346, 298, 1, 5],
            [410, 328, 1, 5],
          ],
          4,
          CLAY,
        ) +
        strokes(
          [
            [522, 392, 20, -2],
            [570, 394, 20, -2],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const skinInTheHoop = () => {
  const scraper = fist({
    at: [218, 262],
    size: 0.86,
    turn: -22,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    elbow: [-240, 50],
  });
  const ties = around(12, 376, 202, 1, 1, 0.13, 0.13 + Math.PI * 2);
  const skin = shape(
    around(24, 376, 202, 1, 1, 0.13, 0.13 + Math.PI * 2).map(([x, y], k) => {
      const reach = k % 2 === 0 ? 150 : 122;
      return [376 + (x - 376) * reach, 202 + (y - 202) * reach];
    }),
  );
  const roll = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [-52, 0, 35],
          [48, 0, 35],
        ],
        colour,
      ) +
        spray(-10, -10, 60, 12, CHALK, 1) +
        shaded(oval(52, 0, 10, 17, HIDE)) +
        limb(
          [
            [-4, -14, 9],
            [-4, 14, 9],
          ],
          BLOOD,
        ),
    );
  return (
    spray(376, 200, 260, 210, "#a4683a", 0.6) +
    hand(46, 48, 0.5, -10, OCHRE) +
    farHerd([["stag", 130, 60, 0.24]], CLAY, 0.6) +
    pigment(
      patch("M-10 386C150 378 440 380 610 388V420H-10Z", SOOT) +
        shaded(
          stroke(`${line([...around(24, 376, 202, 182, 180), [558, 202]])}`, 25, HIDE),
          spray(300, 60, 200, 90, CLAY, 1) + spray(480, 360, 160, 80, SOOT, 0.8),
        ) +
        limbs(
          ties.map(([x, y]) => [
            [376 + (x - 376) * 140, 202 + (y - 202) * 140, 7],
            [376 + (x - 376) * 190, 202 + (y - 202) * 188, 9],
          ]),
          OCHRE,
        ) +
        patch(
          skin,
          CREAM,
          spray(420, 140, 120, 100, CHALK, 1) + spray(320, 300, 100, 60, CLAY, 0.95),
        ) +
        patch(
          "M246 236C290 280 370 286 420 236 414 296 372 326 324 322 282 316 254 284 246 236Z",
          "#8d8073",
          spray(330, 306, 70, 20, CHALK, 1) + spray(270, 250, 40, 20, SOOT, 0.7),
        ) +
        scraper.paint +
        roll(96, 130, -12, BONE) +
        roll(108, 180, 6, CREAM),
    ) +
    fineLines(
      scraper.lines +
        strokes(
          [
            [300, 344, 10, 14],
            [330, 350, 6, 16],
            [360, 346, 0, 18],
            [388, 338, -4, 16],
            [280, 372, 12, 8],
            [320, 382, 12, 4],
          ],
          5,
          STRAW,
        ) +
        strokes(
          [
            [400, 90, 20, 6],
            [440, 120, 18, 10],
            [360, 100, 20, 0],
          ],
          4,
          STRAW,
        ) +
        dots(
          ties.map(([x, y]) => [376 + (x - 376) * 134, 202 + (y - 202) * 132]),
          4.6,
          HIDE,
        ),
    )
  );
};

export const TECHS = {
  Strategies: { seed: 419, draw: armiesOnTheBoard },
  Mapping: { seed: 420, draw: landOnAHide },
  Parchment: { seed: 421, draw: skinInTheHoop },
};
