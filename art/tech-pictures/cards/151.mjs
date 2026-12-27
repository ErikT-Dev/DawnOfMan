import { blaze } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { within, placed, around } from "../shapes.mjs";
import { inked, posed, RUNNING } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { fighter } from "../realm_parts.mjs";

const gabledFront = () => {
  const column = (x) =>
    bar(x, 174, x, 310, 30, "#3a8ab0", 11) +
    stroke(`M${x - 7} 170V312M${x + 6} 170V312`, 5, "#1c4a6a") +
    box(x - 25, 156, 50, 17, "#f8d860", "", 8) +
    box(x - 25, 308, 50, 15, "#f8d860", "", 8);
  const bowl = (x) =>
    [
      [x, 236, 12],
      [x + 9, 212, 16],
      [x - 6, 184, 20],
      [x + 8, 150, 24],
    ]
      .map(([atX, y, r]) => oval(atX, y, r, r, "#7a7068"))
      .join("") +
    bar(x, 300, x, 372, 13, "#c8843c") +
    bar(x - 22, 378, x + 22, 378, 11, "#c8843c") +
    inked(`M${x - 34} 266H${x + 34}Q${x} 326 ${x - 34} 266Z`, "#e8a83c", "", 9) +
    blaze(x, 268, 0.36);
  const dove = (x, y, look) =>
    placed(
      x,
      y,
      1,
      0,
      inked(
        "M-36-14C-16-14-10-2 0 0 0-20 12-34 26-38 24-20 22-6 14 2 26-6 34-4 42 2 30 6 24 16 8 18-10 18-20 4-36-14Z",
        "#ffffff",
        "",
        6,
      ),
      look,
    );
  return (
    spray(300, 220, 260, 220, "#5a2c10", 0.9) +
    pigment(
      box(150, 160, 300, 166, "#2a1410", "", 9) +
        spray(300, 236, 70, 90, "#ffb030", 1) +
        inked(
          "M268 326V262C262 236 278 224 286 222 274 198 286 180 300 180S326 198 314 222C322 224 338 236 332 262V326Z",
          "#f8d040",
          spray(290, 240, 20, 60, "#fffbd0", 1),
          9,
        ) +
        stroke("M270 264 246 226M330 264 354 226", 21, COAL) +
        stroke("M270 264 246 226M330 264 354 226", 12, "#f8d040") +
        [172, 428].map(column).join("") +
        box(126, 130, 348, 27, "#f8f0dc", stroke("M140 144H470", 9, "#c8281a"), 11) +
        inked("M106 130 300 2 494 130Z", "#f8f0dc", spray(260, 90, 90, 50, "#ffffff", 0.9), 14) +
        inked("M172 114 300 30 428 114Z", "#c8281a", "", 7) +
        oval(300, 86, 45, 24, COAL) +
        oval(300, 86, 38, 18, "#ffffff") +
        oval(300, 86, 16, 16, "#2c8ab0") +
        oval(300, 86, 7, 7, COAL) +
        box(134, 324, 332, 24, "#f8f0dc", "", 10) +
        box(108, 348, 384, 26, "#e8dcc0", "", 10) +
        box(82, 374, 436, 30, "#d8c8a4", "", 10) +
        [44, 556].map(bowl).join("") +
        dove(70, 66, 1) +
        dove(536, 56, -1),
    )
  );
};

const treadmillCrane = () => {
  const hub = [420, 270];
  const walker = posed({
    at: [424, 314],
    size: 1.12,
    look: -1,
    skin: "#7a3414",
    pelt: "#d8301c",
    ...RUNNING,
    arms: [
      [
        [18, -26],
        [28, -38],
      ],
      [
        [-10, -14],
        [-2, -4],
      ],
    ],
  });
  const builder = fighter(60, 398, 0.72, 1, {
    tunic: "#2c8ab0",
    arms: [
      [
        [36, -160],
        [52, -200],
      ],
      [
        [40, -140],
        [66, -170],
      ],
    ],
  });
  const wood = "#c8803c";
  return (
    spray(330, 220, 300, 200, "#fff8e0", 0.8) +
    pigment(
      box(
        98,
        316,
        180,
        86,
        "#d8ccb4",
        stroke(
          "M98 358H278M160 316V358M222 316V358M130 358V402M190 358V402M250 358V402",
          6,
          "#7a6a54",
        ),
        10,
      ) +
        bar(330, 400, 440, 130, 21, wood, 10) +
        bar(560, 400, 440, 130, 21, wood, 10) +
        bar(440, 270, 176, 32, 25, wood, 10) +
        stroke("M428 262 500 92 184 40", 7, COAL) +
        bar(440, 200, 500, 92, 13, wood) +
        stroke(`M${hub[0] - 96} ${hub[1]}a96 96 0 1 1 192 0a96 96 0 1 1-192 0`, 33, COAL) +
        stroke(`M${hub[0] - 96} ${hub[1]}a96 96 0 1 1 192 0a96 96 0 1 1-192 0`, 20, "#e8a858") +
        strokes(
          around(20, ...hub, 86, 86).map(([x, y]) => [
            x,
            y,
            (x - hub[0]) * 0.23,
            (y - hub[1]) * 0.23,
          ]),
          6,
          "#6a3414",
        ) +
        around(6, ...hub, 80, 80, 0.5, 6.78)
          .map(([x, y]) => bar(...hub, x, y, 8, "#a8642c", 6))
          .join("") +
        walker +
        bar(330, 402, 570, 402, 19, wood, 10) +
        oval(176, 34, 25, 25, COAL) +
        oval(176, 34, 18, 18, "#e8b84c") +
        oval(176, 34, 6, 6, COAL) +
        stroke("M158 34V150", 13, COAL) +
        stroke("M158 34V150", 6, "#f8e8b8") +
        stroke("M158 146 108 186M158 146 208 186", 13, COAL) +
        stroke("M158 146 108 186M158 146 208 186", 6, "#f8e8b8") +
        box(98, 186, 120, 74, "#a8b4bc", spray(140, 206, 50, 30, "#ffffff", 0.9), 12) +
        builder.paint,
    ) +
    fineLines(builder.lines)
  );
};

const halfDome = () => {
  const ribs = [-150, -100, -50, 0, 50, 100, 150];
  const outline = "M132 222C136 96 214 40 300 34V222Z";
  const mason = (x, y, look, tunic) =>
    fighter(x, y, 0.44, look, {
      tunic,
      arms: [
        [
          [30, -150],
          [56, -170],
        ],
      ],
    });
  const masons = [mason(516, 246, -1, "#d8a030"), mason(62, 398, 1, "#5a8a34")];
  const arches = [164, 232, 300, 368, 436];
  return (
    spray(300, 160, 320, 210, "#ffd090", 0.9) +
    pigment(
      inked("M136 224C140 100 216 38 300 34 384 38 460 100 464 224Z", "#3a1c14", "", 11) +
        ribs
          .slice(3)
          .map(
            (dx) =>
              stroke(`M${300 + dx} 222Q${300 + dx * 0.98} 90 300 38`, 17, COAL) +
              stroke(`M${300 + dx} 222Q${300 + dx * 0.98} 90 300 38`, 9, "#e8a858"),
          )
          .join("") +
        stroke("M300 96Q360 94 404 98M300 158Q380 156 446 160", 8, "#e8a858") +
        inked(outline, "#2c9ab0", spray(210, 120, 60, 70, "#c8f8f8", 0.9), 12) +
        within(
          fill(outline, COAL),
          stroke(
            "M100 72H300M100 104H300M100 136H300M100 168H300M100 200H300M180 34V72M240 34V72M200 72V104M260 72V104M170 104V136M230 104V136M200 136V168M260 136V168M170 168V200M230 168V200M200 200V224M260 200V224",
            5,
            "#145a6a",
          ),
        ) +
        box(112, 222, 376, 24, "#f8ecd0", "", 11) +
        box(128, 246, 344, 112, "#ecd4a4", spray(230, 280, 120, 50, "#fffbe8", 0.9), 11) +
        arches
          .map((x) =>
            inked(
              `M${x - 20} 356V300C${x - 20} 270 ${x + 20} 270 ${x + 20} 300V356Z`,
              "#5a2414",
              "",
              8,
            ),
          )
          .join("") +
        box(96, 358, 408, 40, "#d8b888", stroke("M96 378H504", 5, "#8a5c34"), 11) +
        [490, 548].map((x) => bar(x, 396, x, 96, 9, "#c8843c", 7)).join("") +
        [96, 176, 250, 330].map((y) => bar(478, y, 562, y, 9, "#c8843c", 7)).join("") +
        bar(486, 330, 550, 252, 6, "#c8843c", 6) +
        bar(400, 86, 478, 96, 9, "#c8843c", 7) +
        masons.map(({ paint }) => paint).join(""),
    ) +
    fineLines(masons.map(({ lines }) => lines).join(""))
  );
};

export const TECHS = {
  Temple: { seed: 450, draw: gabledFront },
  Engineering: { seed: 451, draw: treadmillCrane },
  Architecture: { seed: 452, draw: halfDome },
};
