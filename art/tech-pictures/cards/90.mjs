import { painted, lined } from "../figures.mjs";
import { H, stroke, fill, spray, oval, dots, pigment, CREAM, fineLines } from "../paint.mjs";
import { line, limb, within, placed } from "../shapes.mjs";
import { inked, posed } from "../small_parts.mjs";
import { ear } from "../field_parts.mjs";

const patchworkFields = () => {
  const field = (points, colour, rows, rowColour) => {
    const outline = `M${points.map((point) => point.join(" ")).join("L")}Z`;
    return inked(
      outline,
      colour,
      within(fill(outline, "#000"), stroke(rows, 6, rowColour)),
      9,
      "#2a100a",
    );
  };
  const slanted = (from, to, step, lean, top, bottom) =>
    Array.from(
      { length: Math.ceil((to - from) / step) },
      (unused, k) => `M${from + k * step} ${top}L${from + k * step + lean} ${bottom}`,
    ).join("");
  const level = (left, right, from, to, step) =>
    Array.from(
      { length: Math.ceil((to - from) / step) },
      (unused, k) => `M${left} ${from + k * step}H${right}`,
    ).join("");
  const worker = (x, y, skin, pelt) =>
    posed({
      at: [x, y],
      size: 1.25,
      skin,
      pelt,
      chest: [26, -16],
      head: [46, -12],
      legs: [
        [
          [-4, 18],
          [-8, 40],
        ],
        [
          [8, 18],
          [8, 40],
        ],
      ],
      arms: [
        [
          [34, 4],
          [42, 24],
        ],
      ],
    }) +
    limb(
      [
        [x + 66, y - 6, 7],
        [x + 48, y + 44, 7],
      ],
      "#f4e8cc",
    );
  return (
    spray(300, 90, 330, 130, "#f0a040", 0.9) +
    pigment(
      oval(300, 104, 66, 66, "#f8d060") +
        stroke("M300 8V26M236 24 246 42M364 24 354 42M190 66 208 76M410 66 392 76", 10, "#f8d060") +
        field(
          [
            [-20, 130],
            [150, 112],
            [130, 210],
            [-20, 226],
          ],
          "#8c9a2c",
          slanted(-20, 170, 24, -16, 100, 240),
          "#4e6a1c",
        ) +
        field(
          [
            [150, 112],
            [330, 106],
            [340, 200],
            [130, 210],
          ],
          "#f0b838",
          level(120, 350, 122, 210, 16),
          "#b87420",
        ) +
        field(
          [
            [330, 106],
            [480, 110],
            [520, 192],
            [340, 200],
          ],
          "#a4562c",
          slanted(320, 520, 22, 26, 100, 210),
          "#5a2410",
        ) +
        field(
          [
            [480, 110],
            [620, 124],
            [620, 186],
            [520, 192],
          ],
          "#c8b048",
          level(470, 620, 126, 200, 15),
          "#7a8a24",
        ) +
        field(
          [
            [-20, 240],
            [214, 222],
            [180, 420],
            [-20, 420],
          ],
          "#f0c860",
          level(-20, 220, 252, 420, 24),
          "#c2802c",
        ) +
        field(
          [
            [232, 220],
            [612, 204],
            [620, 420],
            [200, 420],
          ],
          "#6e8a2c",
          slanted(200, 640, 36, -30, 196, 420),
          "#a8b848",
        ) +
        stroke(
          "M-10 233C60 230 140 224 222 215S420 200 612 196M222 215C210 290 200 350 190 420",
          13,
          "#3a9a98",
        ) +
        worker(300, 300, "#17100c", "#f4e8cc") +
        worker(406, 290, "#c2401c", "#17100c") +
        worker(512, 280, "#17100c", "#f0c040"),
    ) +
    fineLines(
      dots(
        [
          [40, 280],
          [90, 310],
          [50, 350],
          [130, 280],
          [120, 350],
          [80, 390],
        ],
        7,
        "#8c4a1c",
      ) + stroke("M60 230 80 228M300 210 320 209M480 201 500 200", 5, "#d8f0e8"),
    )
  );
};

const seaOfWheat = () => {
  const stalk = (x, y, size, turn, colour, bristle) => {
    const angle = (turn * Math.PI) / 180;
    const grain = ear(x, y, size, turn, colour, { rows: 6, bristle, rim: "#2a140a" });
    const stem = line([
      [x, y],
      [x - Math.sin(angle) * 40, y + Math.cos(angle) * 20 + 20],
      [x - 60 * size, y + 150],
      [x - 66 * size, y + 330],
    ]);
    return { paint: stroke(stem, 9 * size, colour) + grain.paint, lines: grain.lines };
  };
  const rows = [
    { y: 208, size: 0.7, colour: "#8c5a20", count: 7, shift: -30, bristle: 0 },
    { y: 286, size: 0.95, colour: "#c88a30", count: 5, shift: -70, bristle: 0 },
    { y: 392, size: 1.3, colour: "#f4c448", count: 4, shift: -60, bristle: 64 },
  ];
  const layers = rows.map(({ y, size, colour, count, shift, bristle }, row) =>
    Array.from({ length: count }, (unused, k) =>
      stalk(
        shift + (k * 620) / (count - 0.5),
        y + Math.sin(k * 1.9 + row) * 14,
        size,
        48 + Math.sin(k * 2.3) * 8,
        colour,
        bristle,
      ),
    ),
  );
  return (
    spray(300, 330, 340, 200, "#8c5a1c", 0.8) +
    pigment(
      fill(
        "M92 10C46 22 32 76 72 104 98 120 130 112 142 90 110 98 78 76 78 50 78 32 84 18 92 10Z",
        "#f8eccc",
      ),
    ) +
    layers.map((layer) => pigment(painted(layer)) + fineLines(lined(layer))).join("") +
    pigment(
      inked(
        "M452 408C440 370 470 344 508 346 524 330 552 334 556 352L574 358 556 366C556 400 530 414 500 414Z",
        "#8c4a24",
        spray(490, 380, 40, 30, "#e0a868", 0.8),
        7,
      ),
    ) +
    fineLines(
      dots([[542, 352]], 5, CREAM) +
        stroke(
          "M536 340C540 326 552 324 558 330M470 372 486 380M484 362 500 372M476 392 494 396",
          5,
          CREAM,
        ),
    )
  );
};

const thinToFat = () => {
  const thin = ear(118, 268, 0.72, 0, "#c2a03c", { rows: 5, bristle: 50, fat: 0.62, step: 24 });
  const middle = ear(286, 292, 0.95, 0, "#e0a030", { rows: 6, bristle: 60, fat: 0.95 });
  const fat = ear(480, 316, 1.06, 0, "#f8cc40", { rows: 6, bristle: 50, fat: 1.7, step: 38 });
  const pouch = (x, size) =>
    placed(
      x,
      366,
      size,
      0,
      inked(
        "M-14-32H14L10-20C36-10 40 26 20 34H-20C-40 26-36-10-10-20Z",
        "#8c4a24",
        spray(-10, 4, 20, 24, "#e0a060", 0.7),
        6,
      ) + stroke("M-12-20H12", 6, "#f4e8cc"),
    );
  return (
    spray(440, 200, 220, 220, "#5a2410", 0.6) +
    pigment(
      stroke("M118 264V396M286 288V396", 9, "#8c8a34") +
        stroke("M480 312V396", 15, "#8c8a34") +
        thin.paint +
        middle.paint +
        fat.paint +
        stroke("M-10 396H612", 14, "#4a1c0e") +
        pouch(52, 0.8) +
        pouch(202, 1) +
        pouch(380, 1.25) +
        inked("M152 206H206V188L236 218 206 248V230H152Z", "#f4e8cc", "", 6) +
        inked("M340 206H380V188L410 218 380 248V230H340Z", "#f4e8cc", "", 6),
    ) +
    fineLines(
      thin.lines +
        middle.lines +
        fat.lines +
        dots(
          [
            [46, 372],
            [58, 372],
          ],
          4,
          "#f8cc40",
        ) +
        dots(
          [
            [194, 372],
            [210, 372],
            [202, 384],
          ],
          5,
          "#f8cc40",
        ) +
        dots(
          [
            [366, 372],
            [384, 370],
            [398, 376],
            [374, 388],
            [390, 390],
          ],
          6.5,
          "#f8cc40",
        ),
    )
  );
};

export const TECHS = {
  Farming: { seed: 265, draw: patchworkFields },
  "Domestic Wheat": { seed: 266, draw: seaOfWheat },
  "Plant Breeding": { seed: 267, draw: thinToFat },
};
