import { face, painted, lined } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, puffs, sparks, coals } from "../workshop_parts.mjs";

const smokePuffs = () => {
  const puff = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      puffs(
        [
          [-44, 6, 30],
          [-14, -20, 36],
          [26, -14, 34],
          [52, 10, 26],
          [6, 16, 36],
        ],
        "#fbf4e2",
      ) +
        spray(-10, -20, 50, 30, "#ffffff", 0.9) +
        spray(30, 24, 50, 20, "#c89a70", 0.7),
    );
  const looks = { size: 0.72, light: "#c87040" };
  const left = inPose("standing", {
    ...looks,
    at: [190, 262],
    skin: "#3a120a",
    pelt: "#e8b040",
    hair: "long",
    arms: [
      [
        [44, -72],
        [84, -52],
      ],
      [
        [30, -40],
        [80, -30],
      ],
    ],
  });
  const right = inPose("standing", {
    ...looks,
    at: [430, 262],
    look: -1,
    skin: "#3a120a",
    pelt: "#1f7a78",
    hair: "bun",
    arms: [
      [
        [44, -72],
        [84, -52],
      ],
      [
        [30, -40],
        [80, -30],
      ],
    ],
  });
  return (
    spray(310, 130, 200, 190, "#5a2010", 0.8) +
    pigment(
      fill("M-10 330 40 300 90 326 130 340V420H-10Z", "#7a3a20") +
        fill("M60 420C120 350 240 336 320 338 420 338 520 356 570 420Z", "#2e120a") +
        puff(306, 200, 0.6, 0) +
        puff(326, 124, 0.8, -6) +
        puff(300, 30, 1, 4) +
        blaze(310, 356, 0.6) +
        left.paint +
        right.paint +
        inked(
          "M246 226C290 252 330 252 374 226L386 262C330 292 290 292 234 262Z",
          "#c8281a",
          "",
          9,
        ),
    ) +
    fineLines(
      left.lines +
        right.lines +
        stroke("M242 244C290 270 330 270 380 244", 7, "#f8d070") +
        [
          [44, 280, 8],
          [50, 254, 12],
          [40, 222, 16],
        ]
          .map(([x, y, r]) => oval(x, y, r * 1.4, r, "#fbf0d8"))
          .join("") +
        stroke("M260 372 360 378M356 368 268 382", 10, "#8a4a20"),
    )
  );
};

const glowingPipe = () => {
  const plume = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1,
      turn,
      inked("M0 0C-20 30-20 74 0 104 20 74 20 30 0 0Z", colour, "", 7) +
        fill("M-14 66C-10 84-6 94 0 104 6 94 10 84 14 66Z", COAL),
    );
  return (
    spray(150, 110, 210, 170, "#d8842c", 0.75) +
    spray(400, 250, 260, 120, "#8a5a34", 0.6) +
    pigment(
      plume(404, 262, 10, "#fbf4e2") +
        plume(438, 266, -4, "#d83a20") +
        plume(470, 270, -18, "#fbf4e2") +
        rimmed(
          [
            [160, 262, 40],
            [300, 246, 30],
            [440, 254, 27],
            [590, 236, 22],
          ],
          "#c87a48",
          COAL,
          10,
        ) +
        inked(
          "M84 124H206L196 222C200 250 216 256 230 262L222 288C170 300 104 292 98 236Z",
          "#b8402a",
          spray(122, 180, 30, 70, "#f4a080", 0.9),
          11,
        ) +
        oval(145, 124, 68, 24, COAL) +
        oval(145, 122, 57, 17, "#e8501c") +
        oval(145, 120, 38, 10, "#ffe070") +
        [240, 274, 372, 500]
          .map((x) => bar(x, 232, x + 4, 272, 13, x % 4 === 0 ? "#1f8a84" : "#f4d070", 6))
          .join(""),
    ) +
    `<g filter="url(#melt)">${rimmed(
      [
        [140, 100, 10],
        [116, 72, 22],
        [152, 46, 26],
        [212, 50, 30],
        [262, 22, 34],
      ],
      "#f4ead8",
      "#f4ead8",
      0,
    )}</g>` +
    fineLines(
      stroke(
        "M148 104C112 82 128 56 160 58 196 60 190 26 156 24M176 98C220 100 250 82 244 56 240 34 280 24 306 42 330 58 360 44 356 20",
        9,
        "#fbf4e2",
      ) +
        stroke("M104 160H192M106 180H190", 6, "#fbe0a0") +
        sparks(5, 8, 145, 100, 60, 60, "#ffd860", -2.6, -0.6) +
        [
          [70, 350, 20],
          [110, 372, -30],
          [150, 350, 50],
          [196, 376, 10],
          [48, 384, 80],
        ]
          .map(([x, y, turn]) =>
            placed(
              x,
              y,
              0.8,
              turn,
              fill("M-26 0Q0-20 26 0 0 20-26 0Z", "#8aa040") + stroke("M-22 0H22", 3, "#2a3010"),
            ),
          )
          .join(""),
    )
  );
};

const smokeHut = () => {
  const splitFish = (x, y) => ({
    paint:
      bar(x, 60, x, y - 104, 5, "#f4e0b0", 5) +
      placed(
        x,
        y,
        1,
        0,
        inked("M-34 10-54 44-26 40ZM34-16 52 14 30 16Z", "#a84a1c", "", 8) +
          inked(
            "M-8-66C-20-84-40-100-44-122-24-116-10-108 0-104 10-108 24-116 44-122 40-100 20-84 8-66 36-44 44-4 38 34 32 74 16 100 2 112-16 100-34 74-38 34-44-4-36-44-8-66Z",
            "#f08a3c",
            spray(-18, -10, 26, 60, "#ffd8a0", 0.9),
            9,
          ) +
          fill("M-38 42Q0 66 38 42C32 76 16 100 2 110-16 100-32 76-38 42Z", "#a83c18"),
      ),
    lines: placed(
      x,
      y,
      1,
      0,
      stroke(
        "M-24-14Q-12-2 0-14 12-2 24-14M-28 10Q-14 22 0 10 14 22 28 10M-14-38Q0-24 14-38M-38 42Q0 66 38 42",
        5,
        "#7a2410",
      ) +
        stroke("M-20-104-6-84M20-104 6-84", 5, "#7a2410") +
        oval(12, 72, 9, 9, "#fbf0d8") +
        oval(12, 73, 5, 5, COAL) +
        stroke("M-10 96 4 94", 4, COAL),
    ),
  });
  const hung = [splitFish(190, 184), splitFish(300, 192), splitFish(410, 184)];
  const boy = face({
    at: [560, 222],
    size: 0.98,
    look: -1,
    skin: "#a4481f",
    light: "#e89058",
    hair: "short",
  });
  return (
    pigment(
      fill("M-10 384H612V420H-10Z", "#6a3c1c") +
        inked(
          "M300-14 548 116V392H52V116Z",
          "#24100a",
          spray(300, 350, 230, 130, "#c8541c", 0.85),
          12,
        ) +
        bar(76, 62, 524, 62, 15, "#a4602c") +
        rimmed(
          [
            [40, 128, 30],
            [300, -4, 30],
            [560, 128, 30],
          ],
          "#c88a44",
          COAL,
          10,
        ) +
        bar(60, 130, 60, 394, 30, "#a4602c") +
        bar(540, 130, 540, 394, 30, "#a4602c") +
        painted(hung) +
        coals(9, 46, 150, 352, 300, 34, 13) +
        rimmed(
          [
            [600, 400, 70],
            [596, 290, 56],
          ],
          "#c8281a",
          COAL,
          8,
        ) +
        boy.paint +
        bar(590, 290, 536, 268, 17, "#a4481f"),
    ) +
    `<g opacity=".7" filter="url(#melt)">${stroke("M140 340C100 280 170 230 130 160S130 90 110 80M246 340C220 290 270 240 240 170M356 340C330 290 390 240 354 160M470 340C430 290 500 220 464 150", 17, "#e8dccb")}</g>` +
    fineLines(lined(hung) + boy.lines)
  );
};

export const TECHS = {
  "Smoke Signals": { seed: 316, draw: smokePuffs },
  Pipe: { seed: 317, draw: glowingPipe },
  "Smoking Food": { seed: 318, draw: smokeHut },
};
