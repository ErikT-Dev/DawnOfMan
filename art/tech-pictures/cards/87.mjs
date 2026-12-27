import {
  H,
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  COAL,
  strokes,
  fineLines,
} from "../paint.mjs";
import { rimmed, rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const oddBlock = () => {
  const block = (points, colour, light) => {
    const [x, y] = points[0];
    return inked(
      `M${points.map((point) => point.join(" ")).join("L")}Z`,
      colour,
      spray(x + 40, y + 16, 70, 40, light, 0.7),
      8,
    );
  };
  const greys = [
    ["#a89c8c", "#f0e8d8"],
    ["#8c6a50", "#e0b890"],
    ["#c2a888", "#fff0d8"],
    ["#76706a", "#c8c0b4"],
  ];
  const stones = [
    [
      [-10, 336],
      [92, 330],
      [98, 414],
      [-10, 414],
    ],
    [
      [102, 330],
      [214, 336],
      [206, 414],
      [106, 414],
    ],
    [
      [222, 336],
      [330, 330],
      [334, 414],
      [214, 414],
    ],
    [
      [338, 330],
      [446, 336],
      [440, 414],
      [342, 414],
    ],
    [
      [-10, 256],
      [50, 250],
      [56, 326],
      [-10, 328],
    ],
    [
      [60, 250],
      [168, 256],
      [170, 328],
      [64, 324],
    ],
    [
      [176, 256],
      [276, 252],
      [280, 326],
      [178, 328],
    ],
    [
      [-10, 176],
      [98, 172],
      [104, 246],
      [-10, 248],
    ],
    [
      [106, 172],
      [178, 176],
      [172, 248],
      [110, 244],
    ],
    [
      [-10, 96],
      [52, 92],
      [58, 166],
      [-10, 168],
    ],
  ];
  const mason = inPose("kneeling", {
    at: [476, 252],
    size: 0.98,
    look: -1,
    skin: "#8c2a17",
    pelt: "#17100c",
    hair: "short",
    arms: [
      [
        [52, -80],
        [104, -72],
      ],
      [
        [50, -30],
        [98, -8],
      ],
    ],
  });
  return (
    spray(330, 220, 300, 200, "#fbecc0", 0.6) +
    pigment(
      stones.map((points, k) => block(points, ...greys[(k * 3 + (k > 5 ? 1 : 0)) % 4])).join("") +
        block(
          [
            [262, 160],
            [334, 148],
            [382, 186],
            [372, 252],
            [300, 250],
            [288, 216],
            [250, 210],
          ],
          "#d86a30",
          "#ffc890",
        ) +
        mason.paint +
        rimmedLimbs(
          [
            [
              [500, 360, 12],
              [560, 372, 12],
            ],
            [
              [496, 384, 12],
              [566, 398, 12],
            ],
          ],
          "#76706a",
          COAL,
          6,
        ) +
        rimmed(
          [
            [548, 370, 20],
            [580, 377, 20],
          ],
          "#a4281a",
          COAL,
          6,
        ) +
        inked("M214 118 224 146 214 166 204 146Z", "#17100c", "", 3),
    ) +
    fineLines(
      mason.lines +
        stroke("M214 0V122", 5, "#17100c") +
        stroke("M232 226 246 236M226 200 240 200M252 262 262 250", 6, "#a4281a"),
    )
  );
};

const trowelOfPaste = () => {
  const brick = (x, y, w, h, colour) =>
    inked(
      `M${x} ${y}h${w}v${h}h${-w}Z`,
      colour,
      spray(x + w * 0.3, y + 10, w * 0.6, h * 0.6, "#f0a868", 0.7),
      8,
    );
  return (
    spray(320, 210, 300, 200, "#d88a4c", 0.6) +
    pigment(
      [0, 1, 2, 3].map((k) => brick(-60 + k * 172, 350, 160, 80, "#a4401c")).join("") +
        fill("M-10 336H612V356H-10Z", "#f4ecdc") +
        [0, 1, 2, 3].map((k) => brick(-140 + k * 172, 268, 160, 70, "#b84a20")).join("") +
        [0, 1].map((k) => brick(-54 + k * 172, 172, 160, 66, "#a4401c")).join("") +
        inked(
          "M-10 240H292C330 240 340 232 372 236 420 230 470 252 520 252 560 250 590 256 612 254V278H-10Z",
          "#f8f0dc",
          spray(300, 270, 300, 14, "#b0a490", 0.8),
          7,
        ) +
        inked(
          "M290 246C300 214 350 196 400 206 440 212 456 236 470 250Z",
          "#f8f0dc",
          spray(400, 240, 60, 20, "#b0a490", 0.7),
          6,
        ) +
        inked("M284 246 432 146 496 200Z", "#a8b0b4", spray(390, 180, 60, 40, "#f4f8f8", 0.9), 9) +
        rimmed(
          [
            [466, 170, 13],
            [488, 132, 13],
            [508, 114, 13],
          ],
          "#76706a",
          COAL,
          7,
        ) +
        rimmed(
          [
            [502, 120, 28],
            [566, 62, 32],
          ],
          "#8c4a1c",
          COAL,
          8,
        ) +
        rimmedLimbs(
          [
            [
              [640, -20, 84],
              [592, 28, 66],
            ],
            [
              [556, 40, 24],
              [524, 66, 20],
              [542, 96, 17],
            ],
            [
              [578, 56, 24],
              [548, 88, 20],
              [562, 108, 16],
            ],
            [
              [598, 62, 24],
              [576, 102, 19],
              [584, 118, 15],
            ],
          ],
          "#d8763c",
          COAL,
          8,
        ) +
        inked("M30 96H196L176 150H50Z", "#5a2814", "", 7) +
        oval(113, 96, 88, 18, COAL) +
        oval(113, 94, 80, 13, "#f8f0dc") +
        rimmed(
          [
            [128, 92, 11],
            [178, 20, 10],
          ],
          "#c2905c",
          COAL,
          6,
        ),
    ) +
    fineLines(
      stroke(
        "M60 256C130 250 200 262 270 254M480 262H580M330 236C350 224 380 220 410 224",
        5,
        "#a89c88",
      ) +
        dots(
          [
            [256, 100],
            [286, 70],
            [240, 60],
            [318, 110],
            [280, 130],
            [340, 60],
            [220, 28],
          ],
          5,
          "#f8f0dc",
        ),
    )
  );
};

const bricksToHorizon = () => {
  const rows = [
    [112, 14, 9],
    [136, 20, 9],
    [168, 30, 8],
    [214, 42, 7],
    [278, 58, 6],
    [364, 78, 5],
  ];
  const colours = ["#e8b070", "#d8904c", "#f0c890"];
  const bricks = rows.map(([y, tall, count], row) => {
    const pitch = 660 / count;
    const lean = tall * 0.22;
    return Array.from({ length: count + 1 }, (unused, k) => {
      const x = -30 + (k - (row % 2) * 0.5) * pitch;
      const wide = pitch * 0.8;
      const top = `M${x + lean} ${y - tall * 0.55}H${x + wide - lean}L${x + wide} ${y + tall * 0.1}H${x}Z`;
      const front = `M${x} ${y + tall * 0.1}H${x + wide}V${y + tall * 0.45}H${x}Z`;
      const colour = colours[(k + row) % 3];
      return (
        fill(front, "#8c4420", `stroke="${COAL}" stroke-width="${2 + tall * 0.06}"`) +
        fill(top, colour, `stroke="${COAL}" stroke-width="${2 + tall * 0.06}"`)
      );
    }).join("");
  });
  return (
    spray(300, 60, 340, 120, "#f0b050", 0.85) +
    pigment(
      oval(470, 56, 34, 34, "#f8d070") +
        fill("M-10 96C140 88 420 92 612 98V420H-10Z", "#4a1810") +
        bricks.join(""),
    ) +
    pigment(
      rimmedLimbs(
        [
          [
            [60, 300, 17],
            [216, 286, 17],
          ],
          [
            [78, 388, 19],
            [250, 372, 19],
          ],
          [
            [60, 300, 17],
            [78, 388, 19],
          ],
          [
            [216, 286, 17],
            [250, 372, 19],
          ],
        ],
        "#76481c",
        COAL,
        8,
      ) +
        posed({
          at: [128, 74],
          size: 1.05,
          ...STANDING,
          skin: "#17100c",
          pelt: "#f4e8cc",
          legs: [
            [
              [-8, 18],
              [-10, 38],
            ],
            [
              [12, 16],
              [10, 38],
            ],
          ],
          arms: [
            [
              [16, -20],
              [32, -6],
            ],
            [
              [14, -14],
              [30, 0],
            ],
          ],
        }) +
        inked("M156 66H200V82H156Z", "#e8b070", "", 5),
    ) +
    fineLines(
      oval(440, 350, 15, 12, "#5a2410") +
        dots(
          [
            [418, 334],
            [432, 325],
            [449, 325],
            [463, 334],
          ],
          7,
          "#5a2410",
        ) +
        strokes(
          [
            [286, 340, 26, -7],
            [300, 356, 28, 3],
            [330, 336, 18, 9],
            [520, 260, 18, -6],
            [340, 262, 20, 5],
            [180, 208, 14, -4],
            [548, 346, 24, 8],
          ],
          5,
          "#fbe8b0",
        ),
    )
  );
};

export const TECHS = {
  Masonry: { seed: 256, draw: oddBlock },
  Mortar: { seed: 257, draw: trowelOfPaste },
  Bricks: { seed: 258, draw: bricksToHorizon },
};
