import { stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar } from "../workshop_parts.mjs";

const drilledTooth = () => {
  const tooth = (x, y, w, h, up, colour = "#fffaf0") => {
    const tip = y + (up ? -h : h);
    return inked(
      `M${x - w / 2} ${y}C${x - w / 2} ${(y + tip) / 2} ${x - w / 2} ${tip} ${x - w / 4} ${tip}Q${x} ${tip + (up ? 7 : -7)} ${x + w / 4} ${tip}C${x + w / 2} ${tip} ${x + w / 2} ${(y + tip) / 2} ${x + w / 2} ${y}Z`,
      colour,
      "",
      7,
    );
  };
  const xs = [-3, -2, -1, 0, 1, 2, 3];
  const drill = (art) => placed(362, 288, 1, 28, art);
  return (
    spray(290, 210, 310, 220, "#e89050", 0.85) +
    pigment(
      inked(
        "M30 204C80 90 190 30 250 62Q276 76 302 62C370 30 470 90 524 204 470 330 390 392 278 392S90 330 30 204Z",
        "#c8402c",
        spray(190, 80, 130, 40, "#ff9a80", 0.8) + spray(280, 372, 150, 26, "#ff9a80", 0.7),
        12,
      ) +
        inked(
          "M84 206C130 126 210 104 278 108S430 126 472 206C430 300 360 346 278 346S130 300 84 206Z",
          "#3a0c10",
          "",
          8,
        ) +
        inked(
          "M166 322C180 250 240 236 278 256 316 236 376 250 390 322 350 350 206 350 166 322Z",
          "#e86a70",
          stroke("M278 264V320", 6, "#a83440"),
          7,
        ) +
        xs
          .map((k) => tooth(278 + k * 46, 112 + k * k * 5.5, 45, 66 - Math.abs(k) * 5, false))
          .join("") +
        xs
          .map((k) =>
            tooth(
              278 + k * 43,
              346 - k * k * 6,
              42,
              58 - Math.abs(k) * 4,
              true,
              k === 2 ? "#e8c878" : undefined,
            ),
          )
          .join("") +
        oval(364, 276, 13, 12, "#2a120a") +
        drill(
          bar(0, -18, 0, -300, 17, "#d8a04c") +
            inked("M-10-34H10L0 0Z", "#a8b4c0", "", 6) +
            bar(-130, -160, 130, -160, 10, "#8a5028") +
            stroke("M-130-160Q0-110 130-160", 5, "#fbf0d8") +
            inked("M-24-190H24V-170H-24Z", "#8a5028", "", 6),
        ),
    ) +
    pigment(
      drill(
        rimmedLimbs(
          [
            [
              [230, -190, 50],
              [150, -176, 40],
              [112, -160, 34],
            ],
            [
              [112, -172, 14],
              [92, -156, 12],
            ],
            [
              [118, -146, 14],
              [96, -140, 12],
            ],
          ],
          "#a85a30",
        ),
      ),
    )
  );
};

const pulledArrow = () => {
  const warrior = inPose("sitting", {
    at: [470, 268],
    size: 1.12,
    look: -1,
    skin: "#a8502c",
    light: "#f0a070",
    pelt: "#2c6a80",
    hair: "short",
    legs: [
      [
        [84, -4],
        [92, 88],
        [116, 96],
      ],
      [
        [100, -20],
        [110, 86],
        [140, 96],
      ],
    ],
    arms: [
      [
        [-34, -40],
        [-46, 20],
      ],
      [
        [-36, -34],
        [-52, 30],
      ],
    ],
  });
  const healer = inPose("kneeling", {
    at: [92, 304],
    size: 1.06,
    look: 1,
    skin: "#5a2814",
    light: "#c87a48",
    pelt: "#e8a02c",
    hair: "bun",
    arms: [
      [
        [60, -38],
        [142, -88],
      ],
      [
        [66, -18],
        [164, -76],
      ],
    ],
  });
  return (
    spray(300, 210, 310, 200, "#fff4dc", 0.8) +
    pigment(
      fill("M-10 374H612V420H-10Z", "#a8845c") +
        inked("M410 306H570V382H410Z", "#8a7a68", spray(470, 320, 60, 24, "#e0d4c0", 0.8), 9) +
        warrior.paint,
    ) +
    fineLines(warrior.lines) +
    pigment(
      bar(196, 196, 366, 254, 11, "#f0b848", 9) +
        inked("M168 158 212 180 230 204 214 212 170 206 186 192Z", "#d8301c", "", 7) +
        oval(376, 258, 19, 15, "#c8141c") +
        limbs(
          [
            [
              [372, 262, 14],
              [362, 290, 12],
              [366, 322, 8],
            ],
            [
              [386, 266, 12],
              [388, 292, 10],
              [386, 306, 7],
            ],
          ],
          "#c8141c",
        ) +
        healer.paint,
    ) +
    fineLines(healer.lines) +
    pigment(
      inked(
        "M222 366C220 338 300 338 298 366 296 392 224 392 222 366Z",
        "#d87a3c",
        oval(260, 352, 28, 8, "#5ab0c0"),
        8,
      ) +
        inked(
          "M318 386 316 356H352V386Z",
          "#fbf4e4",
          stroke("M318 366H352M318 376H352", 4, "#b0a088"),
          7,
        ) +
        strokes(
          [
            [378, 84, -30, -18],
            [380, 112, -36, 0],
            [390, 58, -20, -28],
          ],
          9,
          "#c8301c",
        ),
    )
  );
};

const holedSkull = () => {
  const wisp = (points, size) =>
    limb(points, "#8ad0d8") +
    placed(
      points[points.length - 1][0],
      points[points.length - 1][1],
      size,
      0,
      oval(0, 0, 25, 27, "#c8f0f0") +
        oval(-8, -4, 5, 7, "#1c4a58") +
        oval(9, -4, 5, 7, "#1c4a58") +
        oval(1, 12, 5, 7, "#1c4a58"),
    );
  return (
    spray(300, 190, 290, 210, "#f0a060", 0.7) +
    pigment(
      inked(
        "M168 190C150 80 220 26 312 26S474 80 456 190C452 226 436 236 430 258 426 280 404 288 386 290L382 366C360 392 264 392 242 366L238 290C220 288 198 280 194 258 188 236 172 226 168 190Z",
        "#fbf0d4",
        spray(300, 90, 130, 70, "#ffffff", 0.9),
        12,
      ) +
        oval(246, 212, 40, 37, "#2a120c") +
        oval(378, 212, 40, 37, "#2a120c") +
        fill("M312 238 290 280H334Z", "#2a120c") +
        stroke(
          "M250 330H374M266 308V354M289 306V358M312 306V360M335 306V358M358 308V354",
          7,
          "#5a3420",
        ) +
        oval(384, 110, 41, 36, "#c08a50") +
        oval(384, 110, 31, 27, "#240c08") +
        stroke("M196 130 214 118 230 128 248 114", 5, "#a87a4c") +
        wisp(
          [
            [386, 108, 14],
            [420, 60, 24],
            [470, 76, 30],
            [516, 50, 38],
          ],
          1.1,
        ) +
        wisp(
          [
            [380, 106, 12],
            [390, 50, 18],
            [420, 28, 22],
          ],
          0.7,
        ) +
        oval(96, 318, 39, 35, COAL) +
        oval(96, 318, 33, 29, "#fbf0d4") +
        stroke("M78 310 94 318 110 308", 5, "#a87a4c") +
        placed(
          524,
          300,
          1.1,
          16,
          inked(
            "M-18-10C-24-60-10-100 0-116 10-100 24-60 18-10Z",
            "#4a5460",
            spray(-6, -60, 10, 40, "#c0d0e0", 0.8),
            8,
          ) +
            bar(0, 0, 0, 76, 24, "#d89448") +
            stroke("M-12 8H12M-12 20H12M-12 32H12", 5, "#5a2c14"),
        ),
    )
  );
};

export const TECHS = {
  Dentistry: { seed: 398, draw: drilledTooth },
  "Trauma Healing": { seed: 399, draw: pulledArrow },
  Trepanning: { seed: 400, draw: holedSkull },
};
