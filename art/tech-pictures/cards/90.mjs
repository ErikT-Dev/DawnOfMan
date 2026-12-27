import { ear } from "../field_parts.mjs";
import { face, painted, lined } from "../figures.mjs";
import { fur } from "../fur.mjs";
import { stroke, fill, spray, hand, dots, pigment, fineLines } from "../paint.mjs";
import { COAL, SOOT, HIDE, BLOOD, RUST, BRIGHT, OCHRE, STRAW, CREAM, CHALK } from "../palette.mjs";
import { patch, bulk, softly, grass, farHerd, bandsOn } from "../patches.mjs";
import { line, limb, limbs, within, placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";

const patchworkFields = () => {
  const plots = [
    {
      area: "M10 150C60 140 110 142 150 146L132 204C90 206 40 208 8 212Z",
      colour: OCHRE,
      rows: SOOT,
    },
    {
      area: "M168 146C220 138 270 140 300 142L302 200C250 204 200 204 150 204Z",
      colour: "#2a120c",
      rows: STRAW,
    },
    {
      area: "M318 142C370 140 410 142 440 148L464 204C410 200 360 204 320 200Z",
      colour: CREAM,
      rows: BLOOD,
    },
    {
      area: "M458 150C510 146 560 150 592 158L592 212C550 206 510 208 482 206Z",
      colour: OCHRE,
      rows: SOOT,
    },
    { area: "M8 226C60 220 110 220 160 222L132 282 8 286Z", colour: BRIGHT, rows: HIDE },
    { area: "M178 220C250 214 330 218 400 218L408 280 152 282Z", colour: STRAW, rows: HIDE },
    { area: "M418 218C480 216 540 220 592 226L592 288 426 282Z", colour: BRIGHT, rows: HIDE },
  ];
  const furrows = (area, rows, k) =>
    within(
      fill(area, COAL),
      stroke(
        Array.from(
          { length: 26 },
          (unused, at) =>
            `M${at * 26 - 40 + (k % 2) * 9} ${k % 2 === 0 ? 136 : 296}l${k % 2 === 0 ? 34 : 14} ${k % 2 === 0 ? 156 : -170}`,
        ).join(""),
        3.6,
        rows,
      ),
    );
  const bent = [
    [
      [-12, -88, 40],
      [28, -118, 40],
      [66, -106, 38],
    ],
    [
      [-12, -86, 34],
      [-24, -44, 24],
      [-20, 0, 16],
      [4, 4, 10],
    ],
    [
      [68, -106, 20],
      [86, -98, 20],
    ],
  ];
  const farLimbs = [
    [
      [-8, -86, 32],
      [16, -46, 22],
      [14, 0, 15],
      [38, 4, 10],
    ],
    [
      [62, -98, 20],
      [66, -58, 15],
      [92, -34, 11],
    ],
  ];
  const nearArm = [
    [
      [70, -98, 21],
      [92, -64, 16],
      [106, -26, 12],
    ],
  ];
  const worker = (x, y, size, pelt) => {
    const head = face({
      at: [100, -92],
      size: 0.62,
      turn: 24,
      skin: "#24120b",
      light: "#8a4526",
      hair: "bun",
    });
    const cloth = limb(
      [
        [-16, -76, 46],
        [6, -102, 48],
      ],
      pelt,
    );
    return {
      paint: placed(
        x,
        y,
        size,
        0,
        stroke("M58-84 128 2", 7, "#6a2e16") +
          fill("M118-8 136 4 126 22 106 12Z", CREAM) +
          limbs(farLimbs, "#4a2010") +
          softly(bent, "#f0cf8a", 10) +
          bulk(bent, "#1c100b", { light: "#6a3018", shade: COAL }) +
          cloth +
          head.paint +
          limbs(nearArm, "#1c100b"),
      ),
      lines: placed(
        x,
        y,
        size,
        0,
        head.lines +
          within(cloth, fur(6, 26, -46, -130, 80, 80, -3, 11, 2.4, [SOOT, HIDE])) +
          bandsOn(
            [
              [34, -117, 1.4, 14],
              [44, -115, 1.5, 14],
              [54, -111, 1.6, 14],
              [-23, -28, 0.1, 8],
              [-22, -18, 0.1, 8],
              [96, -52, 0.5, 6],
            ],
            4,
          ),
      ),
    };
  };
  const row = [
    worker(70, 380, 1.12, CREAM),
    worker(256, 384, 1.12, RUST),
    worker(442, 380, 1.12, CREAM),
  ];
  return (
    spray(300, 90, 260, 110, "#e09a50", 0.8) +
    farHerd(
      [
        ["bison", 66, 100, 0.55],
        ["stag", 548, 92, 0.24, -1],
        ["stag", 500, 100, 0.18, -1],
      ],
      "#d89a5a",
      0.6,
    ) +
    hand(70, 40, 0.48, -8, OCHRE) +
    pigment(
      patch(
        "M232 130C232 84 262 56 300 56S368 84 368 130Z",
        CHALK,
        spray(300, 132, 80, 44, OCHRE, 0.9),
      ) +
        stroke(
          "M222 98 196 84M240 62 222 38M276 42 268 16M322 42 330 14M358 62 378 38M378 98 404 84",
          7,
          STRAW,
        ) +
        plots
          .map(({ area, colour }) => patch(area, colour, spray(300, 130, 330, 60, CREAM, 0.3)))
          .join("") +
        patch(
          "M8 304C120 292 420 296 594 302L594 398 8 400Z",
          OCHRE,
          spray(300, 300, 330, 40, STRAW, 0.9) + spray(300, 410, 330, 50, HIDE, 0.8),
        ),
    ) +
    fineLines(
      plots.map(({ area, rows }, k) => furrows(area, rows, k)).join("") +
        grass(12, 330, HIDE) +
        grass(17, 352, SOOT) +
        grass(23, 396, SOOT),
    ) +
    pigment(painted(row)) +
    fineLines(
      lined(row) +
        dots(
          Array.from({ length: 13 }, (unused, k) => [210 + k * 30, 388 + (k % 2) * 8]),
          3.4,
          CREAM,
        ),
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
