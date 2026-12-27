import { ground } from "../background.mjs";
import { pointsAlong } from "../crafts.mjs";
import { person } from "../figures.mjs";
import { stroke, fill, spray, oval, hand, dots, pigment, strokes, fineLines } from "../paint.mjs";
import { COAL, SOOT, EARTH, BLOOD, OCHRE, CREAM, CHALK } from "../palette.mjs";
import { patch, grass, farHerd } from "../patches.mjs";
import { limb } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { townsman } from "../trade_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";

const marksInStone = () => {
  const stone =
    "M392 40C416 14 500 8 540 34 562 70 560 180 566 260 570 320 574 370 570 398L364 400C366 340 372 270 376 200 380 130 376 76 392 40Z";
  const carver = person({
    size: 1.08,
    seed: 12,
    skin: "#1c100b",
    light: "#a4522c",
    shade: COAL,
    pelt: OCHRE,
    hair: "long",
    hip: [142, 262],
    chest: [172, 184],
    head: [204, 116],
    legs: [
      [
        [214, 268],
        [206, 350],
        [240, 360],
      ],
      [
        [160, 356],
        [84, 372],
        [54, 360],
      ],
    ],
    arms: [
      [
        [246, 214],
        [312, 198],
      ],
      [
        [104, 142],
        [118, 62],
      ],
    ],
  });
  const strokesIn = (x, y, turns) => turns.map((dx, k) => [x + k * 17, y, dx, 26]);
  const cups = (x, y, count) => Array.from({ length: count }, (unused, k) => [x + k * 17, y]);
  const moons = (x, y, count) =>
    Array.from({ length: count }, (unused, k) => `M${x + k * 30} ${y}q11 20 22 0`).join("");
  return (
    spray(180, 200, 230, 210, "#e8ac70", 0.8) +
    farHerd([
      ["stag", 40, 92, 0.24],
      ["bison", 292, 52, 0.55, -1],
    ]) +
    hand(40, 214, 0.5, -10, BLOOD) +
    pigment(
      ground(394, EARTH) +
        `<g filter="url(#melt)" opacity=".6">${fill(stone, SOOT, `stroke="${SOOT}" stroke-width="18"`)}</g>` +
        patch(
          stone,
          "#e6d6b6",
          spray(420, 60, 90, 120, CHALK, 0.9) +
            spray(560, 260, 60, 220, "#8a6040", 0.85) +
            spray(470, 410, 130, 50, "#8a6040", 0.8),
        ) +
        carver.paint +
        patch(
          "M92 54C94 30 124 20 144 32 158 44 154 68 138 76 116 80 96 74 92 54Z",
          "#8a7a68",
          spray(116, 38, 26, 18, CREAM, 0.9),
        ) +
        limb(
          [
            [300, 204, 13],
            [336, 192, 12],
            [380, 178, 6],
          ],
          CHALK,
        ),
    ) +
    fineLines(
      carver.lines +
        strokes(
          [
            ...strokesIn(414, 52, [2, -2, 3]),
            ...strokesIn(492, 50, [-9, -9]),
            ...strokesIn(406, 164, [1, -2]),
            ...strokesIn(478, 214, [2, -3, 2, -1]),
            ...strokesIn(404, 274, [-9, -8, -10]),
            ...strokesIn(404, 330, [2, -1, 2, 0]),
          ],
          6.5,
          BLOOD,
        ) +
        dots(
          [
            ...cups(414, 108, 4),
            ...cups(414, 236, 3),
            ...cups(480, 290, 4),
            [512, 58],
            [529, 72],
            [490, 334],
            [507, 350],
            [524, 334],
            [541, 350],
          ],
          5.6,
          SOOT,
        ) +
        stroke(moons(488, 104, 2) + moons(456, 168, 3), 6, BLOOD) +
        dots(
          [
            [366, 160],
            [352, 146],
            [372, 138],
            [344, 168],
            [360, 206],
            [346, 222],
            [356, 246],
            [334, 262],
            [350, 284],
          ],
          4,
          CHALK,
        ) +
        stroke("M330 158 316 146M338 144 330 128M326 178 308 172", 3.6, CHALK) +
        fill("M296 394 312 380 326 394ZM336 396 346 384 358 396Z", CHALK) +
        grass(9, 398, EARTH),
    )
  );
};

const pebbleSquares = () => {
  const unit = 33;
  const at = (x, y) => [232 + x * unit, 260 + y * unit];
  const square = (corner, along, down, count, colour, pebble) => {
    const point = (a, b) =>
      at(corner[0] + along[0] * a + down[0] * b, corner[1] + along[1] * a + down[1] * b);
    const corners = [point(0, 0), point(count, 0), point(count, count), point(0, count)];
    const pebbles = Array.from({ length: count * count }, (unused, k) =>
      point((k % count) + 0.5, Math.floor(k / count) + 0.5),
    );
    return (
      inked(`M${corners.map((spot) => spot.join(" ")).join("L")}Z`, colour, "", 9) +
      pebbles.map(([x, y]) => oval(x, y, 12.5, 11.5, COAL) + oval(x, y, 9.5, 8.5, pebble)).join("")
    );
  };
  const knots = pointsAlong([
    [30, 60],
    [70, 130],
    [36, 200],
    [84, 262],
    [40, 340],
    [96, 384],
  ]);
  return (
    spray(310, 210, 300, 210, "#fffaf0", 0.7) +
    pigment(
      square([0, 0], [-1, 0], [0, -1], 3, "#d8401c", "#fff4e0") +
        square([0, 0], [1, 0], [0, 1], 4, "#1c7a90", "#fff4e0") +
        square([0, -3], [0.8, 0.6], [0.6, -0.8], 5, "#f0b430", "#fff4e0") +
        inked(
          `M${[at(0, 0), at(4, 0), at(0, -3)].map((spot) => spot.join(" ")).join("L")}Z`,
          "#2a1a3c",
          "",
          10,
        ) +
        stroke(`M${at(0, -0.6).join(" ")}h${unit * 0.6}v${unit * 0.6}`, 6, "#fff4e0") +
        limb(
          knots.map(([x, y]) => [x, y, 9]),
          "#8a5028",
        ) +
        dots(
          knots.filter((unused, k) => k % 5 === 2),
          9,
          "#5a2c14",
        ) +
        bar(524, 214, 478, 366, 13, "#8a5028") +
        bar(524, 214, 574, 366, 13, "#8a5028") +
        oval(524, 210, 17, 17, COAL) +
        oval(524, 210, 11, 11, "#f0b430") +
        stroke("M496 312Q526 326 556 312", 8, COAL),
    )
  );
};

const scrollShelves = () => {
  const scroll = (x, y, r, tag) =>
    oval(x, y, r + 5, r + 5, COAL) +
    oval(x, y, r, r, "#f8e8c0") +
    oval(x, y, r * 0.66, r * 0.66, "#b07838") +
    oval(x, y, r * 0.46, r * 0.46, "#f8e8c0") +
    oval(x, y, r * 0.2, r * 0.2, tag);
  const bay = (x, y, k) =>
    box(x, y, 126, 116, "#24120c", "", 5) +
    [
      [34, 84],
      [92, 84],
      [63, 35],
    ]
      .slice(0, k % 5 === 3 ? 2 : 3)
      .map(([dx, dy], j) =>
        scroll(x + dx, y + dy, 24, ["#d8301c", "#2c8a90", "#5a2c14"][(j + k) % 3]),
      )
      .join("");
  const reader = townsman(478, 404, 1.12, -1, {
    robe: "#2c8a90",
    trim: "#f0b838",
    skin: "#c87a48",
    hair: "short",
    arms: [
      [
        [36, -100],
        [66, -118],
      ],
      [
        [30, -92],
        [62, -96],
      ],
    ],
  });
  return (
    spray(300, 190, 320, 220, "#f0a040", 0.8) +
    pigment(
      box(12, 8, 576, 392, "#8a4a20", spray(260, 120, 260, 140, "#e8a058", 0.7), 12) +
        [0, 1, 2]
          .flatMap((row) =>
            [0, 1, 2, 3].map((column) => bay(27 + column * 140, 18 + row * 128, row * 4 + column)),
          )
          .join("") +
        bar(150, 404, 186, 6, 13, "#e8b868") +
        bar(214, 404, 250, 6, 13, "#e8b868") +
        [0, 1, 2, 3, 4, 5]
          .map((k) => bar(156 + k * 5.6, 350 - k * 62, 220 + k * 5.6, 350 - k * 62, 11, "#e8b868"))
          .join("") +
        reader.paint +
        inked(
          "M362 236C376 228 392 244 408 236L412 306C396 314 380 298 366 306Z",
          "#fff4d8",
          stroke("M374 252H398M374 266H400M376 280H400", 4, "#8a5a2c"),
          8,
        ),
    ) +
    fineLines(reader.lines)
  );
};

export const TECHS = {
  Alphabet: { seed: 392, draw: marksInStone },
  Mathematics: { seed: 393, draw: pebbleSquares },
  Library: { seed: 394, draw: scrollShelves },
};
