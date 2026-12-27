import { blaze } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { jar, sack, sea } from "../trade_parts.mjs";

const beamOverSea = () => {
  const water = sea(292, "#2c7ab0", "#d8f0f8");
  const tier = (half, y, h, colour) =>
    box(
      190 - half,
      y,
      half * 2,
      h,
      colour,
      spray(190 - half * 0.4, y + h * 0.4, half * 0.6, h * 0.7, "#ffffff", 0.9) +
        stroke(
          `M${190 - half} ${y + h / 3}h${half * 2}M${190 - half} ${y + (h * 2) / 3}h${half * 2}`,
          5,
          "#b89a70",
        ),
      11,
    );
  return (
    pigment(
      fill("M-10-10H612V300H-10Z", "#2a3050") +
        fill("M196 62 620-34V178Z", "#ffe88a") +
        spray(200, 62, 150, 110, "#fff4b0", 1) +
        dots(
          [
            [40, 40],
            [84, 110],
            [30, 180],
            [560, 220],
            [500, 246],
            [330, 226],
            [420, 200],
          ],
          4,
          "#f4ecd8",
        ) +
        water.paint +
        inked(
          "M430 262H566C560 300 540 316 520 318H468C448 314 434 296 430 262Z",
          "#a8541c",
          "",
          9,
        ) +
        bar(500, 258, 500, 150, 8, "#7a4a24", 7) +
        inked("M506 158C560 170 566 226 508 246Z", "#d8301c", "", 8) +
        inked("M492 166C462 180 456 226 490 246Z", "#f4ecd8", "", 8) +
        inked(
          "M-20 412C10 340 60 322 110 320H280C330 326 360 356 384 412Z",
          "#6a5a4e",
          spray(150, 340, 120, 40, "#c8b8a8", 0.9),
          12,
        ) +
        tier(84, 256, 76, "#e8d4ac") +
        tier(62, 182, 74, "#f0e0bc") +
        tier(42, 112, 70, "#f8ecd0") +
        inked("M172 332V300C172 278 208 278 208 300V332Z", "#4a2414", "", 7) +
        [214, 142].map((y) => box(182, y, 16, 24, "#4a2414", "", 5)).join("") +
        box(136, 98, 108, 14, "#c8843c", "", 8) +
        [150, 230].map((x) => bar(x, 94, x, 34, 9, "#e8d4ac", 7)).join("") +
        blaze(190, 96, 0.62) +
        inked("M130 36 190-4 250 36Z", "#c8401c", "", 9),
    ) +
    fineLines(water.lines + stroke("M20 372Q60 352 96 372M300 388Q340 368 380 390", 7, "#ffffff"))
  );
};

const jarFleet = () => {
  const water = sea(300, "#145a6a", "#8ae0e0");
  const ship = (x, y, size, sail, mark) =>
    placed(
      x,
      y,
      size,
      0,
      bar(0, 0, 0, -196, 12, "#8a5028") +
        inked(
          "M-84-184H84C100-136 98-96 82-62H-82C-66-96-66-136-84-184Z",
          sail,
          spray(-10, -130, 60, 50, "#ffffff", 0.35) + mark,
          11,
        ) +
        bar(-92, -186, 92, -186, 10, "#d8a060") +
        [-84, -42, 0, 42, 84]
          .map((atX, k) => jar(atX, -14, 0.44, k % 2 ? "#e8a040" : "#d8642c", "#ffe0a0"))
          .join("") +
        inked(
          "M-150-26C-140 6-120 12-100 10H100C130 10 146-10 156-40L172-34C168 30 130 62 84 66H-84C-130 60-160 30-164-20Z",
          "#a85a24",
          spray(-30, 10, 110, 30, "#f0b060", 0.8) + stroke("M-150 32H150", 8, "#f4e0b0"),
          12,
        ),
    );
  return (
    spray(300, 120, 340, 190, "#ff9a3c", 1) +
    pigment(
      water.paint +
        ship(96, 268, 0.62, "#e8dcc0", stroke("M-86-150H90M-76-112H94", 15, "#2c7ab0")) +
        ship(500, 262, 0.62, "#d8a030", stroke("M-30-122H30M0-152V-92", 15, "#7a1c0c")) +
        ship(
          296,
          318,
          1.12,
          "#7a2a9a",
          oval(6, -122, 30, 30, "#f8d850") + oval(6, -122, 16, 16, "#7a2a9a"),
        ) +
        rimmedLimbs(
          [
            [
              [548, 404, 22],
              [540, 366, 22],
              [562, 346, 20],
              [584, 356, 13],
            ],
          ],
          "#4c9a4c",
        ),
    ) +
    fineLines(
      water.lines +
        oval(562, 344, 4, 4, "#fff") +
        stroke(
          "M178 40q14-16 28 0q14-16 28 0M400 62q12-14 24 0q12-14 24 0M440 24q10-12 20 0q10-12 20 0",
          6,
          "#fff4e0",
        ) +
        stroke("M120 390Q300 410 470 390", 7, "#d8f8f8"),
    )
  );
};

const windingRiver = () => {
  const course = [
    [-30, 60, 66],
    [90, 84, 74],
    [170, 164, 82],
    [300, 178, 88],
    [360, 262, 96],
    [480, 312, 108],
    [630, 390, 124],
  ];
  const raft = (x, y, size, turn, cargo) =>
    placed(
      x,
      y,
      size,
      turn,
      [0, 1, 2, 3].map((k) => bar(-50, -8 + k * 12, 50, -8 + k * 12, 9, "#c8843c", 5)).join("") +
        cargo +
        posed({
          at: [-34, -30],
          size: 1,
          skin: "#6a2e18",
          pelt: "#f4ecd8",
          ...STANDING,
          arms: [
            [
              [12, -30],
              [22, -18],
            ],
            [
              [14, -22],
              [22, -6],
            ],
          ],
        }) +
        bar(-14, -80, -4, 34, 5, "#8a5028", 4),
    );
  const town = (x, y, roofs) =>
    roofs
      .map(([dx, dy, size, roof]) =>
        placed(
          x + dx,
          y + dy,
          size,
          0,
          box(-26, -20, 52, 40, "#f8ecd0", "", 8) +
            inked("M-38-18 0-56 38-18Z", roof, "", 8) +
            box(-7, 0, 14, 20, "#5a2c14", "", 3),
        ),
      )
      .join("");
  const reeds = (x, y) =>
    [-18, -6, 6, 18]
      .map(
        (dx, k) =>
          stroke(
            `M${x + dx} ${y}Q${x + dx - 4} ${y - 30} ${x + dx + 4} ${y - 54 - (k % 2) * 12}`,
            7,
            "#3a7a2c",
          ) + oval(x + dx + 4, y - 58 - (k % 2) * 12, 5, 11, "#6a3414"),
      )
      .join("");
  return (
    pigment(
      fill("M-10-10H612V420H-10Z", "#8ab04c") +
        spray(440, 100, 260, 140, "#e8e08a", 0.9) +
        spray(120, 330, 260, 140, "#e8d07a", 0.9) +
        limb(
          course.map(([x, y, width]) => [x, y, width + 34]),
          "#e8c880",
        ) +
        limb(
          course.map(([x, y, width]) => [x, y, width + 10]),
          COAL,
        ) +
        limb(course, "#2c8ac8") +
        town(376, 84, [
          [-60, 8, 0.9, "#c8401c"],
          [62, 6, 0.9, "#c8401c"],
          [0, 0, 1.2, "#d8641c"],
        ]) +
        town(116, 320, [
          [-64, 6, 0.95, "#7a3a9a"],
          [66, 10, 0.95, "#7a3a9a"],
          [0, 6, 1.25, "#9a4ab0"],
        ]) +
        town(536, 214, [
          [-24, 0, 0.9, "#2c6a9a"],
          [34, 6, 0.9, "#2c6a9a"],
        ]) +
        reeds(26, 220) +
        reeds(300, 396) +
        reeds(566, 96) +
        raft(116, 112, 0.84, 34, jar(20, -20, 0.36, "#d8642c", "#ffe0a0")) +
        raft(318, 206, 0.96, 30, box(4, -40, 34, 32, "#e8b84c", "", 6)) +
        raft(494, 330, 1.12, 22, sack(20, -20, 0.5, "#f4e4c0", "#ffffff")),
    ) +
    fineLines(
      stroke(
        "M20 62q16 8 30 6M196 176q18-6 34 0M250 160q14 4 26 0M396 290q14 10 28 12M400 250q8 14 18 18M560 372q14 10 26 14M184 196q12 8 24 6",
        6,
        "#d8f4ff",
      ),
    )
  );
};

export const TECHS = {
  Lighthouse: { seed: 447, draw: beamOverSea },
  "Sea Trade": { seed: 448, draw: jarFleet },
  "River Routes": { seed: 449, draw: windingRiver },
};
