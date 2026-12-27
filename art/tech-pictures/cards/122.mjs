import { painted, lined } from "../figures.mjs";
import { H, stroke, fill, spray, oval, dots, pigment, COAL, CREAM, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { inked, posed } from "../small_parts.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";
import { townsman, jar, scales } from "../trade_parts.mjs";

const awnings = () => {
  const stall = (x, y, w, colour, goods) => {
    const step = w / 6;
    const cloth = Array.from({ length: 6 }, (unused, k) =>
      inked(
        `M${x + 14 + (k * (w - 28)) / 6} ${y}H${x + 14 + ((k + 1) * (w - 28)) / 6}L${x + (k + 1) * step} ${y + 62}Q${x + (k + 0.5) * step} ${y + 86} ${x + k * step} ${y + 62}Z`,
        k % 2 === 0 ? colour : "#fbf0d8",
        "",
        7,
      ),
    ).join("");
    return (
      bar(x + 14, y + 40, x + 14, 330, 11, "#8a5028") +
      bar(x + w - 14, y + 40, x + w - 14, 330, 11, "#8a5028") +
      fill(`M${x + 14} ${y + 50}H${x + w - 14}V300H${x + 14}Z`, "#3a1a10") +
      cloth +
      goods +
      box(x + 4, 262, w - 8, 66, "#b86a30", stroke(`M${x + 4} 294H${x + w - 4}`, 6, "#6a3414"), 9)
    );
  };
  const heap = (x, y, colour, r = 13) =>
    puffs(
      [
        [x - 24, y, r],
        [x, y, r],
        [x + 24, y, r],
        [x - 12, y - 18, r],
        [x + 12, y - 18, r],
        [x, y - 36, r],
      ],
      colour,
      COAL,
      4,
    );
  const buyers = [
    [60, 0.86, 1, "#2c7a80", "long"],
    [168, 0.8, 1, "#f0b838", "bun"],
    [262, 0.86, -1, "#8a2a50", "short"],
    [372, 0.82, 1, "#fbf0d8", "long"],
    [460, 0.86, -1, "#c8301c", "bun"],
    [552, 0.84, -1, "#4a7a38", "short"],
  ].map(([x, size, look, robe, hair]) =>
    townsman(x, 470, size, look, { robe, hair, skin: "#7a3a1c", light: "#f0a868" }),
  );
  return (
    spray(300, 120, 320, 160, "#fbe4b8", 0.8) +
    pigment(
      stall(8, 66, 186, "#d8301c", heap(66, 244, "#e8902c") + heap(142, 244, "#7ab03c")) +
        stall(
          406,
          66,
          186,
          "#2c7a80",
          jar(454, 222, 0.42, "#d86a34", "#ffc898") +
            jar(500, 222, 0.42, "#f0d8a0", "#ffffff") +
            jar(546, 222, 0.42, "#d86a34", "#ffc898"),
        ) +
        stall(200, 34, 200, "#f0b030", scales(300, 246, 0.72, "#f0d070", 14)) +
        painted(buyers),
    ) +
    fineLines(lined(buyers))
  );
};

const sealedCount = () => {
  const token = (x, y, kind, size = 1) =>
    placed(
      x,
      y,
      size,
      0,
      [
        inked("M0-26 22 18Q0 28-22 18Z", "#c8502c", "", 8),
        oval(0, 0, 25, 25, COAL) + oval(0, 0, 19, 19, "#3a8a90"),
        inked("M-26-12H26V14H-26Z", "#f0b838", "", 8),
      ][kind],
    );
  const pile = [
    [340, 372],
    [384, 372],
    [428, 372],
    [472, 372],
    [516, 372],
    [560, 372],
    [600, 372],
    [362, 340],
    [406, 340],
    [450, 340],
    [494, 340],
    [538, 340],
    [582, 340],
    [390, 308],
    [432, 308],
    [474, 308],
    [516, 308],
    [558, 308],
    [420, 276],
    [462, 276],
    [504, 276],
    [546, 276],
    [446, 244],
    [486, 244],
    [524, 244],
    [470, 212],
    [504, 212],
    [488, 184],
  ];
  return (
    spray(210, 200, 260, 220, "#f0a050", 0.55) +
    pigment(
      fill("M310 404C360 300 440 170 488 156 540 170 590 270 640 404Z", COAL) +
        pile
          .map(([x, y], k) =>
            placed(
              x,
              y,
              1.15,
              (k * 53) % 180,
              inked(
                "M-22 0Q0-19 22 0 0 19-22 0Z",
                ["#f8d060", "#f0b838", "#fbe08c"][k % 3],
                "",
                6,
                "#6a3a10",
              ) + stroke("M-10 0H10", 4, "#8a5414"),
            ),
          )
          .join("") +
        inked(
          "M188 44C292 44 352 120 352 212S284 376 188 376 24 304 24 212 84 44 188 44Z",
          "#f0dcb8",
          spray(120, 110, 100, 80, "#ffffff", 0.9) + spray(270, 310, 100, 80, "#8a5a34", 0.6),
          13,
        ) +
        inked(
          "M104 172 132 134 178 144 214 116 262 140 288 188 272 240 288 280 236 306 190 294 142 312 108 274 116 226Z",
          "#4a2414",
          "",
          9,
        ) +
        token(160, 196, 0) +
        token(222, 178, 1) +
        token(246, 232, 2) +
        token(158, 256, 1) +
        token(212, 264, 0),
    ) +
    fineLines(
      [
        [88, 104],
        [150, 76],
        [220, 74],
        [290, 104],
      ]
        .map(([x, y], k) =>
          placed(
            x,
            y,
            1,
            k * 22 - 34,
            [
              stroke("M-14 8Q0-22 14 8", 6, "#a85a28"),
              stroke("M0-14V14M-14 0H14M-9-9 9 9M9-9-9 9", 5, "#a85a28"),
              stroke("M-20-6-10 6 0-6 10 6 20-6", 6, "#a85a28"),
              stroke("M-12-10 12 10M-12 10 12-10", 6, "#a85a28"),
            ][k],
          ),
        )
        .join("") + stroke("M60 250Q66 300 104 336M316 250Q306 310 262 344", 5, "#a87a50"),
    )
  );
};

const raisedGranary = () => {
  const climber = posed({
    at: [448, 262],
    size: 1.5,
    look: -1,
    chest: [8, -28],
    head: [14, -48],
    arms: [
      [
        [20, -44],
        [26, -62],
      ],
      [
        [20, -26],
        [30, -38],
      ],
    ],
    legs: [
      [
        [18, 6],
        [16, 28],
      ],
      [
        [2, 20],
        [12, 42],
      ],
    ],
    skin: "#8a3c1c",
    pelt: "#d8301c",
  });
  return (
    spray(280, 210, 320, 220, "#5a3018", 0.75) +
    pigment(
      fill("M-10 384C140 372 460 374 612 384V420H-10Z", "#5a3418") +
        [156, 238, 320, 402]
          .map(
            (x) =>
              inked(`M${x - 13} 392 ${x - 9} 340H${x + 9}L${x + 13} 392Z`, "#a8a4a0", "", 9) +
              inked(`M${x - 32} 340Q${x} 306 ${x + 32} 340Z`, "#c8c4bc", "", 9),
          )
          .join("") +
        box(120, 296, 318, 22, "#a86a34", "", 9) +
        inked(
          "M142 296C126 240 130 180 146 146H412C428 180 432 240 416 296Z",
          "#fbf0d8",
          spray(350, 220, 80, 100, "#c89868", 0.6) +
            stroke(
              "M130 262 158 238 186 262 214 238 242 262 270 238 298 262 326 238 354 262 382 238 410 262 438 238",
              12,
              "#c8381c",
            ),
          11,
        ) +
        inked("M248 226V168H312V226Z", "#3a1a10", "", 9) +
        fill("M250 224C262 196 298 196 310 224Z", "#f8c840") +
        inked(
          "M88 156C160 110 240 60 278 10 316 60 396 110 470 156 380 182 180 182 88 156Z",
          "#e0a83c",
          spray(220, 90, 80, 50, "#fff0b0", 0.8),
          12,
        ) +
        stroke(
          "M278 24 160 152M278 24 220 164M278 24V168M278 24 336 164M278 24 398 152",
          6,
          "#8a5414",
        ) +
        bar(398, 392, 480, 116, 11, "#f0d090", 7) +
        bar(446, 398, 528, 122, 11, "#f0d090", 7) +
        [0.08, 0.24, 0.4, 0.56, 0.72, 0.88]
          .map((t) =>
            bar(398 + 82 * t, 392 - 276 * t, 446 + 82 * t, 398 - 276 * t, 8, "#f0d090", 6),
          )
          .join("") +
        placed(44, 0, 1, 0, climber) +
        inked("M40 378C44 350 86 344 104 366L118 374 104 382H44Z", "#6a6468", "", 8) +
        stroke("M42 376Q14 380 10 352", 7, COAL),
    ) +
    fineLines(
      oval(100, 368, 3, 3, CREAM) +
        oval(82, 352, 7, 7, "#d8a0a0") +
        dots(
          [
            [230, 360],
            [250, 372],
            [284, 366],
          ],
          5,
          "#f8d060",
        ),
    )
  );
};

export const TECHS = {
  Market: { seed: 365, draw: awnings },
  "Grain Receipt": { seed: 366, draw: sealedCount },
  Granary: { seed: 367, draw: raisedGranary },
};
