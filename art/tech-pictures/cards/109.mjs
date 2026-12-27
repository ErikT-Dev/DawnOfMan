import { flame } from "../fire_and_stones.mjs";
import { H, stroke, fill, spray, oval, dots, pigment, COAL, CREAM, fineLines } from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmed, inked, posed, STANDING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, box } from "../workshop_parts.mjs";

const headsOnHill = () => {
  const colossus = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      inked(
        "M-70 170C-78 130-72 90-66 60-78 30-76-10-66-40-70-84-60-122-20-130 30-138 62-126 64-88L66-44 60-26 92 38C96 52 86 62 70 60L66 70 82 78 72 90 80 100C84 124 70 138 40 136L46 176Z",
        "#b8a898",
        spray(-30, -60, 60, 120, "#f4e8d8", 0.95) + spray(50, 130, 70, 60, "#4a3a34", 0.8),
        11,
      ) +
        fill("M8-42C24-50 48-50 64-42L61-31C44-32 28-28 18-18Z", "#2a1c18") +
        stroke("M0-50C20-62 48-62 70-50", 9, "#7a6a60") +
        stroke("M44 84 74 80", 9, "#2a1c18") +
        rimmed(
          [
            [-36, -34, 13],
            [-44, 10, 15],
            [-38, 50, 13],
          ],
          "#d8c8b8",
          "#4a3a34",
          7,
        ),
    );
  const hauler = (x, y, colour) =>
    posed({
      at: [x, y],
      size: 0.62,
      ...STANDING,
      chest: [14, -26],
      head: [24, -44],
      arms: [
        [
          [-2, -14],
          [-20, -16],
        ],
        [
          [4, -10],
          [-16, -10],
        ],
      ],
      skin: colour,
      pelt: "#e8b040",
    });
  return (
    spray(330, 120, 320, 150, "#f0a040", 0.85) +
    pigment(
      fill("M-10 336C100 300 200 262 320 250 440 244 540 262 612 286V420H-10Z", "#2a100a") +
        fill("M390 420C450 360 520 340 612 330V420Z", "#17100c") +
        colossus(520, 156, 0.56) +
        colossus(370, 148, 0.82) +
        colossus(156, 182, 1.2) +
        [330, 384, 438].map((x, k) => hauler(x, 362 - k * 4, "#e08a50")).join(""),
    ) +
    fineLines(
      stroke("M250 372C300 354 380 350 470 344", 5, "#f0d8a0") +
        [330, 384, 438].map((x, k) => stroke(`M${x + 4} ${336 - k * 4}l10 4`, 4, CREAM)).join("") +
        stroke("M330 392 560 384M300 406 480 402", 5, "#7a3a1c"),
    )
  );
};

const flameAltar = () => {
  const post = (x, look) =>
    placed(
      x,
      0,
      1,
      0,
      bar(0, 150, 0, 372, 24, "#8a3a1c", 10) +
        rimmed(
          [
            [0, 160, 24],
            [-34, 126, 21],
            [-46, 76, 15],
            [-30, 34, 6],
          ],
          "#f4e4c0",
          COAL,
          9,
        ) +
        bar(-14, 180, 14, 180, 14, "#1f7a78") +
        bar(-14, 210, 14, 210, 14, "#e8b040"),
      look,
    );
  const step = (y, half, height, colour) =>
    box(
      300 - half,
      y,
      half * 2,
      height,
      colour,
      spray(300 - half * 0.5, y + 8, half, 24, "#fff0d0", 0.7),
      10,
    );
  return (
    spray(300, 110, 250, 170, "#d8602c", 0.75) +
    pigment(
      stroke("M-10 392H612", 16, "#5a3420") +
        post(66, -1) +
        post(534, 1) +
        flame(300, 188, 1.35, "#a8301a", "#f0842c", "#ffe89a") +
        inked(
          "M214 168H386C380 204 344 218 300 218S220 204 214 168Z",
          "#17100c",
          spray(260, 180, 40, 16, "#8a5a40", 0.8),
          8,
        ) +
        step(218, 96, 54, "#d8a868") +
        step(270, 150, 56, "#c08850") +
        step(324, 206, 62, "#a86c3c") +
        inked("M112 324C120 296 168 296 176 324Z", "#c8281a", "", 7) +
        inked("M430 324C424 292 470 288 482 324Z", "#e8b040", "", 7),
    ) +
    fineLines(
      stroke(
        "M226 246 244 232 262 246 280 232 298 246 316 232 334 246 352 232 370 246",
        7,
        "#8c2a17",
      ) +
        stroke("M170 300H200V286H220V310H240M430 300H400V286H380V310H360", 6, "#5a2412") +
        dots(
          [
            [130, 356],
            [180, 356],
            [230, 356],
            [300, 356],
            [370, 356],
            [420, 356],
            [470, 356],
          ],
          9,
          "#8c2a17",
        ) +
        dots([[300, 296]], 13, "#8c2a17") +
        stroke("M138 298C136 288 142 282 150 280M456 292C452 280 460 274 468 272", 5, "#3a6a30"),
    )
  );
};

const ribbonPool = () => {
  const ribbons = ["#c8281a", "#f4c84c", "#fbf4e2", "#e8702c", "#3aa098"];
  const post = (x, y, size, k) =>
    placed(
      x,
      y,
      size,
      0,
      bar(0, 0, 0, 180, 12, "#a4602c", 7) +
        [-26, -9, 9, 26]
          .map((dx, n) =>
            rimmed(
              [
                [dx * 0.4, 4, 9],
                [dx, 40, 11],
                [dx * 0.8, 74 + (n % 2) * 14, 9],
              ],
              ribbons[(k + n) % 5],
              COAL,
              5,
            ),
          )
          .join(""),
    );
  const back = around(5, 300, 150, 230, 74, Math.PI, Math.PI * 2 + 0.62);
  const visitor = inPose("standing", {
    at: [520, 270],
    size: 0.72,
    look: -1,
    skin: "#c2562f",
    light: "#f0a060",
    pelt: "#fbf4e2",
    hair: "long",
    arms: [
      [
        [36, -36],
        [62, -70],
      ],
      [
        [26, -30],
        [56, -74],
      ],
    ],
  });
  const glow = (x, y) =>
    spray(x, y, 46, 46, "#ffd060", 0.95) +
    inked(`M${x - 17} ${y}H${x + 17}L${x + 9} ${y + 15}H${x - 9}Z`, "#c87a3c", "", 5) +
    oval(x, y - 8, 6, 12, "#fff0a0");
  return (
    spray(280, 230, 330, 170, "#3a8a8a", 0.55) +
    pigment(
      back.map(([x, y], k) => post(x, y - 60, 0.92, k)).join("") +
        oval(270, 276, 236, 104, COAL) +
        oval(270, 276, 226, 95, "#b89878") +
        oval(270, 278, 198, 78, COAL) +
        oval(270, 280, 192, 73, "#1f8a94") +
        spray(230, 260, 150, 40, "#8ff0e8", 0.7) +
        rimmed(
          [
            [142, 292, 7],
            [180, 318, 16],
            [222, 286, 20],
            [264, 262, 21],
            [300, 290, 21],
            [338, 308, 20],
            [372, 276, 19],
            [364, 246, 20],
            [340, 236, 24],
            [318, 240, 16],
          ],
          "#fbf8ee",
          COAL,
          8,
        ) +
        visitor.paint,
    ) +
    fineLines(
      visitor.lines +
        dots([[334, 232]], 4, COAL) +
        stroke("M312 242 296 246M298 246 290 240M298 246 290 252", 4, "#e8301c") +
        [
          [70, 316],
          [140, 362],
          [270, 380],
          [400, 362],
          [88, 214],
        ]
          .map(([x, y]) => glow(x, y - 6))
          .join("") +
        stroke("M120 262Q160 250 200 254M390 322Q420 312 436 296", 5, "#c8f4f0"),
    )
  );
};

export const TECHS = {
  Monuments: { seed: 322, draw: headsOnHill },
  Altar: { seed: 323, draw: flameAltar },
  "Sacred Place": { seed: 324, draw: ribbonPool },
};
