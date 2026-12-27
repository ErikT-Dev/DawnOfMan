import { bison, stagAt, villager } from "../background.mjs";
import { person } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import { dots, fill, fineLines, hand, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import { COAL, CREAM } from "../palette.mjs";
import { fist } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const leafSpear = () => {
  const shaftEnd = [420, 132];
  const point =
    "M0 34C-14 20-34-20-37-62-36-120-16-172 0-206 18-172 38-120 37-62 34-20 14 20 0 34Z";
  const scars = [
    "M0-206-14-150 0-128 0-206Z",
    "M-36-70-6-92-2-52-34-40Z",
    "M-30-116-4-124-6-96-36-78Z",
    "M-32-32-2-46 0-8-20 8Z",
    "M36-88 6-104 6-70 37-54Z",
    "M36-46 6-64 4-24 28-10Z",
  ];
  const hunter = (x, y, size, colour) =>
    villager(
      x,
      y,
      size,
      colour,
      "#8c2f18",
      1,
      stroke("M-7-30-13-16-4-18M9-30 20-36 28-30", 5, colour),
    ) + stroke(`M${x - 24 * size} ${y - 10 * size}L${x + 56 * size} ${y - 44 * size}`, 4, COAL);
  return (
    spray(300, 210, 330, 190, "#d8a06a", 0.75) +
    `<g opacity=".8">${fineLines(hunter(330, 350, 1.15, "#6a2c18") + hunter(420, 356, 1.05, "#6a2c18") + hunter(504, 350, 1.15, "#6a2c18") + bison(130, 84, 0.85, "#8a5a40", "#3a1f14") + stagAt(236, 72, 0.24, "#8a5a40"))}</g>` +
    hand(556, 250, 0.6, 10, "#a4391e") +
    pigment(
      limb(
        [
          [-20, 392, 26],
          [140, 296, 25],
          [290, 208, 25],
          [...shaftEnd, 24],
        ],
        "#8c2f18",
      ) +
        placed(438, 120, 0.98, 58, fill(point, COAL)) +
        placed(438, 120, 0.98, 58, fill("M-17 66-19 18-30-2 0-22 30-2 19 18 17 66Z", "#d8963a")) +
        limbs(
          [
            [
              [340, 192, 11],
              [330, 228, 14],
              [350, 262, 5],
            ],
            [
              [366, 178, 11],
              [374, 214, 14],
              [398, 240, 5],
            ],
          ],
          "#d8963a",
        ),
    ) +
    fineLines(
      placed(
        438,
        120,
        0.98,
        58,
        scars.map((scar, k) => fill(scar, ["#5a4a40", "#7a6656", "#46382f"][k % 3])).join("") +
          stroke(
            "M0-200V-30M-36-70-6-92M36-88 6-104M-32-32-2-46M36-46 6-64M-30-116-4-124",
            3.4,
            "#d8c8b0",
          ) +
          strokes(
            [
              [-28, 4, 56, -9],
              [-20, 20, 40, -8],
              [-20, 34, 40, -8],
              [-19, 48, 38, -8],
              [-18, 62, 36, -8],
            ],
            5,
            "#4a1a0e",
          ),
      ) +
        strokes(
          [
            [60, 334, 14, 22],
            [76, 324, 14, 22],
            [92, 314, 14, 22],
            [210, 246, 14, 22],
            [226, 236, 14, 22],
          ],
          6,
          CREAM,
        ) +
        strokes(tufts(9, 50, 250, 384, 330, 12, 1, -13), 2.8, "#4a2a1c"),
    )
  );
};

const grindingPoint = () => {
  const held = fist({
    at: [176, 142],
    size: 1.05,
    turn: 24,
    skin: "#c2562f",
    light: "#f0a870",
    elbow: [-250, -20],
  });
  const pressing = fist({
    at: [352, 238],
    size: 0.98,
    turn: 24,
    flip: -1,
    skin: "#c2562f",
    light: "#f0a870",
    elbow: [-230, -230],
  });
  const bonePoint = limb(
    [
      [84, 84, 34],
      [230, 168, 36],
      [380, 254, 27],
      [476, 310, 5],
    ],
    CREAM,
  );
  const slab = "M70 408 96 318C170 282 290 268 420 268 500 270 548 296 556 330L574 408Z";
  const finished = (x, k) =>
    placed(
      x,
      84,
      0.92,
      (k % 2) * 8 - 4,
      fill("M0-62C14-30 18 10 8 44L-8 44C-18 10-14-30 0-62Z", k % 2 === 0 ? "#efe3c8" : "#d8a04c"),
    );
  return (
    spray(330, 260, 330, 200, "#c98a4e", 0.75) +
    hand(60, 330, 0.52, -10, "#c2562f") +
    pigment(
      shaded(
        fill(slab, "#a89680"),
        spray(330, 290, 260, 50, "#efe3c8", 0.8) + spray(320, 420, 320, 60, "#2a1a12", 0.9),
      ) +
        stroke("M212 360 500 330M196 386 520 358", 13, "#3a2a20") +
        stroke("M236 334 486 304", 15, "#2a1a12") +
        bonePoint +
        held.paint +
        pressing.paint,
    ) +
    fineLines(
      [350, 398, 446, 494].map(finished).join("") +
        held.lines +
        pressing.lines +
        stroke("M240 162 252 186M262 174 274 198", 5, "#8c2a17") +
        dots(
          tufts(12, 60, 446, 246, 110, 70, 0, 0).map(([x, y]) => [x, y]),
          2.8,
          "#f4e4c0",
        ) +
        dots(
          tufts(5, 40, 430, 300, 120, 26, 0, 0).map(([x, y]) => [x, y]),
          3.4,
          "#f4e4c0",
        ),
    )
  );
};

const toolFan = () => {
  const maker = person({
    size: 0.98,
    isFront: true,
    skin: "#8c2f18",
    light: "#d8784a",
    pelt: "#2a140c",
    hair: "bun",
    hip: [300, 184],
    chest: [300, 106],
    head: [300, 56],
    arms: [
      [
        [246, 144],
        [282, 164],
      ],
      [
        [354, 144],
        [318, 160],
      ],
    ],
    legs: [
      [
        [222, 192],
        [310, 216],
        [336, 214],
      ],
      [
        [378, 192],
        [290, 218],
        [264, 216],
      ],
    ],
    skirt: 0.6,
  });
  const dark = "#2a120a";
  const axe =
    fill("M0 46C-30 40-30 0-14-30-6-48 6-48 14-30 30 0 30 40 0 46Z", dark) +
    stroke("M0-34-6 0 8 34M-20 10-6 0 18-6", 3, "#c9a67a");
  const spearhead =
    fill("M0 60-9 20C-22-4-14-34 0-62 14-34 22-4 9 20Z", "#8c2a17") +
    stroke("M0-50V20", 3.4, "#f0c890");
  const barbedHead =
    limb(
      [
        [0, 62, 15],
        [0, 0, 17],
        [0, -66, 5],
      ],
      "#6a2412",
    ) + stroke("M2-44 22-22M2-18 24 4M2 8 22 30", 9, "#6a2412");
  const hatchet =
    limb(
      [
        [0, 64, 14],
        [0, -40, 14],
      ],
      "#6a3018",
    ) +
    fill("M-10-52C14-62 40-50 44-28 24-16 4-18-10-20Z", dark) +
    stroke("M-9-46 10-24M10-46-9-24", 4, CREAM);
  const scraper =
    limb(
      [
        [0, 62, 17],
        [0, 6, 17],
      ],
      dark,
    ) +
    fill("M-26 8C-32-30-14-46 0-46 16-46 32-30 26 8Z", "#8c2a17") +
    stroke("M-18-20-10-6M0-32V-8M18-20 10-6", 3, "#f0c890");
  const needle = limb(
    [
      [0, 64, 22],
      [0, 20, 16],
      [0, -66, 5],
    ],
    dark,
  );
  const knife =
    limb(
      [
        [0, 62, 20],
        [0, 10, 20],
      ],
      "#6a3018",
    ) + fill("M-12 8C-18-30-4-56 12-66 16-40 16-10 12 8Z", dark);
  const tools = [hatchet, spearhead, barbedHead, scraper, axe, spearhead, needle, scraper, knife];
  const fan = tools.map((tool, k) => {
    const angle = Math.PI * (0.03 + (0.94 * k) / (tools.length - 1));
    return placed(
      300 + Math.cos(angle) * 208,
      200 + Math.sin(angle) * 122,
      1.36 - Math.sin(angle) * 0.18,
      180 - Math.cos(angle) * 90,
      tool,
    );
  });
  return (
    spray(300, 230, 310, 200, "#f0d8a0", 0.8) +
    `<g opacity=".7">${fineLines(stagAt(90, 70, 0.24, "#8a5426") + stagAt(150, 80, 0.18, "#8a5426") + villager(500, 130, 1.3, "#6a2c18", CREAM, -1))}</g>` +
    hand(562, 64, 0.56, 10, "#93301b") +
    pigment(fan.join("") + maker.paint + stone(300, 166, 22, 17, "#17100c", "#7a6656")) +
    fineLines(
      maker.lines +
        strokes(
          [
            [256, 122, -14, -12],
            [344, 122, 14, -12],
            [366, 150, 16, -6],
            [234, 150, -16, -6],
          ],
          5,
          CREAM,
        ),
    )
  );
};

export const TECHS = {
  Spear: { seed: 64, draw: leafSpear },
  Sharpening: { seed: 65, draw: grindingPoint },
  "Making Tools": { seed: 66, draw: toolFan },
};
