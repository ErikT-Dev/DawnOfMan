import { rope } from "../crafts.mjs";
import { face } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, box } from "../workshop_parts.mjs";

const ditches = () => {
  const field = (x, y, w, h, turn, green, dark) =>
    placed(
      x,
      y,
      1,
      turn,
      box(
        -w / 2,
        -h / 2,
        w,
        h,
        green,
        stroke(
          Array.from(
            { length: 12 },
            (unused, k) => `M${-w / 2 + 12 + k * 24} ${-h / 2}V${h / 2}`,
          ).join(""),
          7,
          dark,
        ),
        7,
      ),
    );
  const channels = [
    [
      [300, 420, 58],
      [300, 300, 48],
      [300, 180, 34],
      [300, -10, 26],
    ],
    [
      [300, 314, 34],
      [210, 262, 26],
      [110, 240, 22],
      [-20, 236, 18],
    ],
    [
      [300, 314, 34],
      [390, 262, 26],
      [490, 240, 22],
      [620, 236, 18],
    ],
    [
      [300, 186, 28],
      [220, 130, 22],
      [140, 116, 18],
      [-20, 112, 15],
    ],
    [
      [300, 186, 28],
      [380, 130, 22],
      [460, 116, 18],
      [620, 112, 15],
    ],
    [
      [186, 256, 20],
      [160, 320, 17],
      [150, 420, 14],
    ],
    [
      [414, 256, 20],
      [440, 320, 17],
      [450, 420, 14],
    ],
  ];
  return (
    pigment(
      fill("M-10-10H610V420H-10Z", "#8a5a34") +
        field(120, 40, 268, 96, 0, "#7aa83c", "#4a7a24") +
        field(470, 40, 268, 96, 0, "#c8a838", "#8a7020") +
        field(100, 178, 280, 86, 0, "#d0b040", "#8a7020") +
        field(500, 178, 280, 86, 0, "#7aa83c", "#4a7a24") +
        field(58, 334, 150, 140, 0, "#7aa83c", "#4a7a24") +
        field(218, 352, 92, 110, 0, "#c8a838", "#8a7020") +
        field(382, 352, 92, 110, 0, "#7aa83c", "#4a7a24") +
        field(542, 334, 150, 140, 0, "#d0b040", "#8a7020") +
        rimmedLimbs(channels, "#2c8cb0", "#2a160c", 13) +
        box(252, 330, 96, 30, "#d89a50", "", 9) +
        bar(262, 376, 262, 306, 13, "#a86a30") +
        bar(338, 376, 338, 306, 13, "#a86a30") +
        rimmed(
          [
            [494, 262, 7],
            [496, 300, 6],
          ],
          "#2a160c",
          COAL,
          2,
        ) +
        rimmedLimbs(
          [
            [
              [470, 262, 30],
              [500, 250, 34],
              [524, 240, 22],
            ],
            [
              [524, 238, 14],
              [540, 206, 12],
              [524, 178, 12],
              [528, 158, 16],
            ],
          ],
          "#f4f0e4",
          COAL,
          8,
        ) +
        bar(538, 156, 566, 162, 6, "#e8902c", 5),
    ) +
    fineLines(
      stroke(
        "M292 396Q300 386 308 396M290 280Q300 270 310 280M294 230Q300 222 306 230M296 140V110M298 70V40M230 268 200 256M160 240 120 234M80 232H40M370 268 400 256M440 240 474 234M556 230H590M250 146 220 128M160 114H120M80 108H40M350 146 380 128M440 114H480M520 108H560M158 340V372M442 340V372",
        5,
        "#c0ecf4",
      ) + oval(530, 156, 2.5, 2.5, COAL),
    )
  );
};

const yokeAndBuckets = () => {
  const bearer = inPose("front", {
    at: [300, 232],
    size: 1,
    skin: "#6a2c16",
    light: "#e08848",
    hair: "short",
    pelt: "#fbf0d4",
    mark: "#fbe8c0",
    arms: [
      [
        [-74, -58],
        [-104, -112],
      ],
      [
        [74, -58],
        [104, -112],
      ],
    ],
  });
  const bucket = (look) =>
    placed(
      300 + 196 * look,
      188,
      1,
      22,
      inked("M-46-32H46L34 44H-34Z", "#d89a48", spray(-20, 0, 20, 40, "#ffe8b0", 0.7), 10) +
        oval(0, -32, 46, 13, COAL) +
        oval(0, -31, 37, 8, "#3aa0c4") +
        stroke("M-42-8H42M-38 20H38", 6, "#7a4418"),
      look,
    );
  const shoot = (x) =>
    placed(
      x,
      384,
      1,
      0,
      stroke("M0 6V-34", 13, COAL) +
        stroke("M0 6V-34", 7, "#8ad050") +
        inked(
          "M0-24C-8-44-26-46-38-38-30-22-14-18 0-24ZM0-30C8-50 26-52 38-44 30-28 14-24 0-30Z",
          "#8ad050",
          "",
          7,
        ),
    );
  const pour = (look) =>
    rimmed(
      [
        [300 + 236 * look, 176, 20],
        [300 + 262 * look, 220, 24],
        [300 + 262 * look, 362, 34],
      ],
      "#3aa0c4",
      "#12384c",
      8,
    );
  return (
    spray(300, 180, 320, 220, "#fbe0b0", 0.8) +
    pigment(
      fill("M-10 372C140 360 460 360 612 372V420H-10Z", "#4a2412") +
        pour(-1) +
        pour(1) +
        bearer.paint +
        [-1, 1]
          .map((look) =>
            stroke(
              `M${300 + 196 * look} 112L${300 + 160 * look} 162M${300 + 196 * look} 112L${300 + 232 * look} 166`,
              8,
              "#2a120a",
            ),
          )
          .join("") +
        rimmed(
          [
            [92, 116, 15],
            [200, 100, 20],
            [300, 124, 22],
            [400, 100, 20],
            [508, 116, 15],
          ],
          "#e8b060",
          COAL,
          9,
        ) +
        rimmed(
          [
            [190, 104, 20],
            [206, 116, 18],
          ],
          "#6a2c16",
          COAL,
          5,
        ) +
        rimmed(
          [
            [410, 104, 20],
            [394, 116, 18],
          ],
          "#6a2c16",
          COAL,
          5,
        ) +
        bucket(-1) +
        bucket(1) +
        [36, 110, 184, 416, 490, 564].map(shoot).join(""),
    ) +
    fineLines(
      bearer.lines +
        stroke("M34 240V300M44 320V350M566 240V300M556 320V350", 5, "#c8f0f8") +
        dots(
          [
            [74, 340],
            [90, 316],
            [12, 320],
            [526, 340],
            [510, 316],
            [588, 320],
          ],
          6,
          "#3aa0c4",
        ),
    )
  );
};

const deepWell = () => {
  const ring = (count, rx, ry, w, h, colour, light, from) =>
    around(count, 300, 232, rx, ry, from, from + Math.PI * 2)
      .map(([x, y]) =>
        placed(
          x,
          y,
          1,
          (Math.atan2((y - 232) / ry, (x - 300) / rx) * 180) / Math.PI + 90,
          inked(
            `M${-w} ${-h}Q0 ${-h - 9} ${w} ${-h}L${w - 6} ${h}Q0 ${h - 5} ${-w + 6} ${h}Z`,
            colour,
            spray(-w * 0.3, -h * 0.4, w, h, light, 0.8),
            8,
          ),
        ),
      )
      .join("");
  const peering = (x, y, turn, skin, colour, hair) =>
    placed(
      x,
      y,
      1,
      turn,
      inked("M-66-30C-56-74 56-74 66-30L52 24H-52Z", colour, "", 9) +
        placed(
          0,
          6,
          1.05,
          0,
          face({ at: [0, 0], size: 1, isFront: true, skin, light: "#f8b880", hair }).paint,
        ),
    );
  const peeringLines = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      placed(
        0,
        6,
        1.05,
        0,
        face({ at: [0, 0], size: 1, isFront: true, skin: COAL, light: COAL }).lines,
      ),
    );
  return (
    pigment(
      oval(300, 232, 206, 160, "#120a08") +
        ring(18, 194, 146, 33, 24, "#c8b89c", "#fffaf0", 0.1) +
        ring(14, 142, 104, 29, 18, "#7a6a5a", "#c8b498", 0.3) +
        oval(300, 236, 112, 78, "#0c0808") +
        oval(300, 244, 92, 60, "#1c7894") +
        spray(270, 230, 60, 40, "#a8ecf8", 0.95) +
        peering(116, 66, -34, "#a8582c", "#d8a03c", "short") +
        peering(484, 66, 34, "#8a4020", "#c8381c", "long") +
        rope(
          [
            [300, -10],
            [304, 90],
            [300, 188],
          ],
          13,
          "#f0d090",
          "#7a4a1c",
        ).paint +
        stroke("M268 212C268 176 332 176 332 212", 14, COAL) +
        stroke("M268 212C268 176 332 176 332 212", 7, "#d8dce0") +
        inked("M258 210H342L330 282H270Z", "#c87a34", spray(284, 240, 20, 40, "#ffd898", 0.8), 10) +
        oval(300, 211, 40, 10, "#6ad0e8"),
    ) +
    fineLines(
      rope(
        [
          [300, -10],
          [304, 90],
          [300, 188],
        ],
        13,
        "#f0d090",
        "#7a4a1c",
      ).lines +
        peeringLines(116, 66, -34) +
        peeringLines(484, 66, 34) +
        stroke("M264 232H336M268 260H332", 5, "#5a2e10") +
        stroke(
          "M224 238Q236 228 248 238M352 262Q362 254 374 262M360 232Q368 226 376 232",
          5,
          "#e0fafc",
        ),
    )
  );
};

export const TECHS = {
  Irrigation: { seed: 359, draw: ditches },
  Watering: { seed: 360, draw: yokeAndBuckets },
  "Water Well": { seed: 361, draw: deepWell },
};
