import { flame } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, puffs, molten, sparks, coals } from "../workshop_parts.mjs";

const poisonFumes = () => {
  const smelter = inPose("standing", {
    at: [478, 246],
    size: 0.92,
    look: -1,
    skin: "#17100c",
    light: "#8a4a2c",
    pelt: "#e8b040",
    hair: "short",
    chest: [30, -70],
    head: [66, -120],
    arms: [
      [
        [60, -20],
        [64, -84],
      ],
      [
        [4, -20],
        [22, 14],
      ],
    ],
  });
  return (
    spray(210, 130, 240, 170, "#2a2408", 0.8) +
    pigment(
      fill("M-10 382H612V420H-10Z", "#2a0c08") +
        puffs(
          [
            [120, 120, 50],
            [180, 70, 56],
            [252, 64, 56],
            [312, 112, 50],
            [292, 164, 44],
            [150, 172, 44],
            [218, 130, 74],
            [216, 200, 38],
            [96, 52, 24],
            [340, 48, 26],
          ],
          "#a8b838",
          "#3a4010",
          9,
        ) +
        spray(180, 80, 90, 50, "#e8f08c", 0.9) +
        fill(
          "M150 122C146 74 184 50 218 50S290 74 286 122C286 142 272 150 262 154V178H174V154C164 150 150 142 150 122Z",
          "#f0f0b8",
        ) +
        oval(190, 120, 20, 22, "#3a4010") +
        oval(246, 120, 20, 22, "#3a4010") +
        fill("M218 136 228 156H208Z", "#3a4010") +
        stroke("M196 162V178M218 162V178M240 162V178", 6, "#3a4010") +
        coals(12, 38, 100, 354, 236, 26, 15) +
        inked(
          "M130 238H306L282 330C264 350 172 350 154 330Z",
          "#8a7060",
          spray(180, 280, 40, 50, "#e8c8a8", 0.8),
          11,
        ) +
        oval(218, 240, 90, 24, COAL) +
        oval(218, 240, 78, 16, "#f8902c") +
        oval(218, 240, 52, 9, "#fff0a8") +
        smelter.paint,
    ) +
    fineLines(
      smelter.lines +
        strokes(
          [
            [384, 122, -16, -4],
            [382, 136, -18, 2],
            [386, 150, -15, 8],
          ],
          6,
          "#f0f0b8",
        ) +
        placed(
          556,
          374,
          1,
          0,
          fill(
            "M-34 0C-24-20 10-20 26-4L42-2 26 4C10 14-20 12-34 0Z",
            "#e8e0d0",
            `stroke="${COAL}" stroke-width="4"`,
          ) + stroke("M-6 8-4-24M6 8 10-22M16-4 24 4M24-4 16 4", 4, COAL),
        ) +
        [
          [36, 366],
          [66, 372],
          [48, 346],
        ]
          .map(([x, y]) => oval(x, y, 20, 15, COAL) + oval(x, y, 16, 11, "#c8d0b0"))
          .join(""),
    )
  );
};

const joiningStreams = () => {
  const ladle = (look, metal, core) =>
    placed(
      300,
      0,
      1,
      0,
      bar(-300, 40, -196, 66, 20, "#8a5a30") +
        inked(
          "M-216 34C-220 92-196 124-160 122-122 118-104 92-98 62Z",
          "#7a7470",
          spray(-180, 80, 40, 30, "#d8d0c8", 0.8),
          11,
        ) +
        limb(
          [
            [-200, 48, 12],
            [-108, 66, 15],
          ],
          metal,
        ) +
        limb(
          [
            [-196, 48, 5],
            [-112, 66, 6],
          ],
          core,
        ),
      look,
    );
  const pour = (look, colours) =>
    placed(
      300,
      0,
      1,
      0,
      molten(
        [
          [-106, 66, 24],
          [-74, 82, 27],
          [-40, 140, 28],
          [-10, 214, 30],
          [0, 260, 34],
        ],
        ...colours,
      ),
      look,
    );
  return (
    spray(300, 230, 260, 210, "#c8641c", 0.9) +
    pigment(
      pour(1, ["#8a1c0c", "#e8501c", "#ffb060"]) +
        pour(-1, ["#5a6a78", "#c0d4e0", "#ffffff"]) +
        molten(
          [
            [300, 226, 46],
            [300, 280, 48],
            [300, 330, 60],
          ],
          "#a84c0c",
          "#f8b830",
          "#fffbd8",
        ) +
        ladle(1, "#e8501c", "#ffb060") +
        ladle(-1, "#c0d4e0", "#ffffff") +
        inked("M130 318H470L436 396H164Z", "#5a4a42", spray(220, 350, 70, 40, "#b8a090", 0.7), 12) +
        oval(300, 322, 150, 25, COAL) +
        oval(300, 322, 138, 18, "#f8b830") +
        oval(300, 322, 90, 10, "#fffbd8"),
    ) +
    fineLines(
      sparks(21, 34, 300, 250, 220, 130, "#ffd860", -Math.PI, 0) +
        stroke("M184 356 200 340 216 356 232 340M368 356 384 340 400 356 416 340", 6, "#e8c8a0"),
    )
  );
};

const furnaceShaft = () => {
  const worker = inPose("standing", {
    at: [500, 236],
    size: 0.86,
    look: -1,
    skin: "#3a160e",
    light: "#b06838",
    pelt: "#1f7a78",
    hair: "short",
    legs: [
      [
        [22, 50],
        [50, 96],
        [76, 100],
      ],
      [
        [10, 66],
        [6, 146],
        [30, 154],
      ],
    ],
    arms: [
      [
        [40, -50],
        [58, -90],
      ],
      [
        [-30, -40],
        [-8, -8],
      ],
    ],
  });
  return (
    spray(230, 70, 160, 120, "#e8602c", 0.9) +
    spray(230, 330, 260, 120, "#7a2c10", 0.8) +
    pigment(
      fill("M-10 372H612V420H-10Z", "#5a2c14") +
        flame(236, 92, 0.86, "#a8301a", "#f0842c", "#ffe89a") +
        inked(
          "M176 74H296C300 170 330 280 362 386H110C142 280 172 170 176 74Z",
          "#c87a48",
          spray(196, 180, 50, 170, "#f8d0a0", 0.9) + spray(320, 320, 60, 120, "#5a2410", 0.8),
          13,
        ) +
        oval(236, 76, 62, 15, COAL) +
        oval(236, 78, 48, 8, "#f8a02c") +
        fill("M176 388C172 316 196 282 236 280S300 316 296 388Z", COAL) +
        flame(236, 388, 0.8, "#c8401c", "#f8962c", "#fff0a8") +
        molten([
          [206, 378, 20],
          [150, 386, 24],
          [84, 384, 30],
          [48, 392, 22],
        ]) +
        bar(330, 358, 392, 364, 15, "#8a7a70") +
        inked(
          "M384 384C376 344 410 326 452 334 480 340 486 366 480 386Z",
          "#a4401c",
          spray(420, 344, 30, 14, "#f0a070", 0.8),
          9,
        ) +
        worker.paint,
    ) +
    fineLines(
      worker.lines +
        stroke(
          "M186 140Q236 152 288 140M172 210Q236 226 302 210M154 270 172 274M304 276 326 270",
          6,
          "#7a3418",
        ) +
        stroke("M400 350 408 382M430 340 434 382M458 344 458 382", 5, COAL) +
        sparks(8, 12, 236, 40, 110, 60, "#f8d060", -3, -0.2) +
        [
          [30, 352, 18],
          [62, 344, 14],
          [20, 330, 11],
        ]
          .map(([x, y, r]) => oval(x, y, r + 3, r, COAL) + oval(x, y, r - 1, r - 4, "#5a5050"))
          .join(""),
    )
  );
};

export const TECHS = {
  "Arsenic Bronze": { seed: 331, draw: poisonFumes },
  "Metal Fusion": { seed: 332, draw: joiningStreams },
  Smelting: { seed: 333, draw: furnaceShaft },
};
