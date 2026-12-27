import { pointsAlong } from "../crafts.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const bigLetters = () => {
  const signs = [
    [120, 92, "M44-42-40 0 44 42M10-46V46"],
    [240, 92, "M-26 46V-44C40-50 40 4-24 0"],
    [360, 92, "M-30-42H32L-26 46"],
    [480, 92, "M-34-40-17 40 0-10 17 40 34-40"],
    [120, 216, "M-36 0a36 36 0 1 0 72 0a36 36 0 1 0-72 0ZM0 0V1"],
    [240, 216, "M-36-38 36 38M36-38-36 38"],
    [360, 216, "M14-44C-34-44-34 0 2 0 40 0 36 46-20 44"],
    [120, 334, "M-28-40V40M28-40V40M-28 0H28"],
    [240, 334, "M0 44V-42M-38-20 0-44 38-20"],
  ];
  const carved = (width, colour, shift) =>
    signs.map(([x, y, d]) => placed(x + shift, y + shift, 1, 0, stroke(d, width, colour))).join("");
  const child = townsman(436, 398, 0.98, -1, {
    robe: "#e8a02c",
    trim: "#d8301c",
    hair: "bun",
    arms: [
      [
        [34, -146],
        [70, -178],
      ],
    ],
  });
  return (
    spray(300, 200, 310, 210, "#ffd8a8", 0.4) +
    pigment(
      inked(
        "M44 420V44Q48 14 90 12H510Q552 14 556 44V420Z",
        "#3c5c70",
        spray(220, 120, 240, 150, "#90b8c8", 0.6),
        12,
      ) +
        carved(22, "#14242e", 4) +
        carved(14, "#fbf0d0", 0) +
        fill("M-10 392H612V420H-10Z", "#6a3018") +
        child.paint,
    ) +
    fineLines(child.lines)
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
  Alphabet: { seed: 392, draw: bigLetters },
  Mathematics: { seed: 393, draw: pebbleSquares },
  Library: { seed: 394, draw: scrollShelves },
};
