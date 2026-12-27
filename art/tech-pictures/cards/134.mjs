import { face } from "../figures.mjs";
import { stroke, fill, spray, oval, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const priestWalk = () => {
  const priest = (x, y, size, more) =>
    townsman(x, y, size, 1, {
      robe: "#fffaf0",
      trim: "#7a3a9a",
      skin: "#a85a30",
      light: "#ffffff",
      hair: "short",
      hairColour: "#a85a30",
      cap:
        stroke("M30-206C14-228-32-226-32-190-32-172-24-160-12-156", 12, COAL) +
        fill("M32-202C16-228-32-226-32-190-32-172-24-158-12-154L6-166 12-196Z", "#a85a30") +
        spray(-8, -210, 20, 13, "#ffd0a0", 0.8),
      ...more,
    });
  const bearing = {
    arms: [
      [
        [30, -120],
        [16, -152],
      ],
    ],
  };
  const chimes = {
    arms: [
      [
        [34, -116],
        [68, -132],
      ],
    ],
  };
  const row = [
    priest(66, 392, 1.16, bearing),
    priest(196, 392, 1.16, {}),
    priest(338, 392, 1.16, bearing),
    priest(478, 392, 1.16, chimes),
  ];
  return (
    spray(300, 210, 320, 200, "#8a5a24", 0.75) +
    pigment(
      fill("M-10 384H612V420H-10Z", "#6a4420") +
        inked(
          "M136 208V96H268V208Z",
          "#d8301c",
          fill("M176 208V148Q202 116 228 148V208Z", "#2a0c10"),
          10,
        ) +
        oval(202, 178, 15, 19, "#ffd040") +
        inked("M116 98 202 28 288 98Z", "#ffd040", spray(190, 70, 40, 20, "#fffbd0", 0.9), 10),
    ) +
    row.map(({ paint, lines }) => pigment(paint) + fineLines(lines)).join("") +
    pigment(
      bar(26, 216, 424, 216, 13, "#8a4a20") +
        stroke("M556 232V196Q572 176 588 196V232", 9, "#5a2c14") +
        bar(550, 242, 594, 242, 8, "#5a2c14", 5) +
        [554, 572, 590]
          .map((x) =>
            inked(
              `M${x - 3} 250C${x - 10} 254 ${x - 9} 270 ${x - 12} 278H${x + 12}C${x + 9} 270 ${x + 10} 254 ${x + 3} 250Z`,
              "#f0b838",
              "",
              6,
            ),
          )
          .join(""),
    )
  );
};

const smokingBurner = () => {
  const smoke = (points) =>
    limb(
      points.map(([x, y, width]) => [x, y, width + 12]),
      "#6a4a8a",
    ) + limb(points, "#d8c0f0");
  const chain = (toX) =>
    Array.from({ length: 9 }, (unused, k) => {
      const part = k / 8;
      return (
        oval(300 + toX * part, 34 + 186 * part, 8, 11, COAL) +
        oval(300 + toX * part, 34 + 186 * part, 5, 8, "#f0b838")
      );
    }).join("");
  const bowed = face({
    at: [524, 300],
    size: 1.7,
    look: -1,
    turn: -28,
    skin: "#a85a30",
    light: "#f0b070",
    hair: "bun",
  });
  return (
    spray(300, 220, 300, 220, "#e89040", 0.7) +
    pigment(
      smoke([
        [262, 236, 14],
        [180, 210, 30],
        [214, 140, 34],
        [120, 120, 38],
        [150, 40, 40],
        [70, 10, 44],
      ]) +
        smoke([
          [338, 236, 14],
          [420, 204, 28],
          [384, 134, 32],
          [474, 108, 36],
          [440, 40, 38],
          [520, 6, 42],
        ]) +
        chain(-74) +
        chain(74) +
        chain(0) +
        oval(300, 24, 17, 15, COAL) +
        oval(300, 24, 9, 7, "#f0b838") +
        inked(
          "M214 258C214 196 262 176 300 176S386 196 386 258Z",
          "#e8a42c",
          spray(270, 210, 40, 30, "#fff4b0", 0.9),
          11,
        ) +
        [
          [252, 228],
          [284, 208],
          [316, 208],
          [348, 228],
          [300, 236],
        ]
          .map(([x, y]) => oval(x, y, 10, 10, "#2a0c08") + oval(x, y, 5, 5, "#ff6a1c"))
          .join("") +
        inked("M202 256H398L394 278H206Z", "#fbd060", "", 9) +
        inked(
          "M212 278H388C384 340 344 360 330 364L346 392H254L270 364C256 360 216 340 212 278Z",
          "#d88c20",
          spray(266, 310, 50, 40, "#ffe890", 0.8) +
            stroke("M226 306Q300 330 374 306", 8, "#8a3c14"),
          11,
        ) +
        [
          [56, 372],
          [92, 380],
          [126, 370],
          [78, 350],
          [108, 346],
        ]
          .map(([x, y]) =>
            inked(
              `M${x} ${y - 22}C${x + 8} ${y - 6} ${x + 17} ${y + 2} ${x} ${y + 15}C${x - 17} ${y + 2} ${x - 8} ${y - 6} ${x} ${y - 22}Z`,
              "#f89a2c",
              "",
              6,
            ),
          )
          .join("") +
        inked("M470 420C480 366 520 350 612 350V420Z", "#2c8a90", "", 9) +
        bowed.paint,
    ) +
    fineLines(bowed.lines)
  );
};

const sweptTemple = () => {
  const column = (x) =>
    inked(
      `M${x - 24} 26H${x + 24}V262H${x - 24}Z`,
      "#f8e8c8",
      stroke(`M${x - 8} 32V258M${x + 8} 32V258`, 5, "#c8a070"),
      9,
    ) +
    box(x - 36, 10, 72, 24, "#2c8a90", "", 8) +
    box(x - 34, 246, 68, 22, "#2c8a90", "", 8);
  const sweeper = townsman(196, 372, 1.28, 1, {
    robe: "#d8301c",
    trim: "#fbe0a0",
    skin: "#7a3a20",
    hair: "bun",
    arms: [
      [
        [28, -92],
        [62, -88],
      ],
      [
        [22, -110],
        [54, -122],
      ],
    ],
  });
  const shadow = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      fill(
        "M-46 40C-60 0-40-46 0-48 34-50 44-24 40 0L74 6 48 18 66 40 34 32 22 50 4 34-14 52-24 34Z",
        "#1c1424",
      ) +
        oval(8, -16, 8, 9, "#ffe070") +
        oval(28, -14, 7, 8, "#ffe070") +
        oval(10, -15, 3, 4, COAL) +
        oval(30, -13, 3, 4, COAL) +
        oval(20, 6, 8, 6, "#ffe070"),
    );
  return (
    spray(300, 160, 310, 180, "#ffe0b0", 0.7) +
    pigment(
      [56, 330, 544].map(column).join("") +
        inked(
          "M-14 266H614V420H-14Z",
          "#3c9aa8",
          stroke(
            "M-14 312H614M-14 364H614M60 266 20 420M180 266 160 420M300 266V420M420 266 440 420M540 266 580 420",
            6,
            "#14505c",
          ),
          9,
        ) +
        sweeper.paint,
    ) +
    fineLines(sweeper.lines) +
    pigment(
      bar(246, 176, 352, 332, 12, "#8a5028") +
        rimmedLimbs(
          [-34, -18, -2, 14, 30, 46].map((k) => [
            [346, 322, 10],
            [366 + k * 0.5, 346, 13],
            [388 + k * 1.3, 388 - Math.abs(k) * 0.3 - k * 0.5, 9],
          ]),
          "#5a9a34",
        ) +
        shadow(478, 326, 1) +
        shadow(560, 232, 0.72) +
        shadow(566, 368, 0.62) +
        [
          [396, 290],
          [424, 262],
          [412, 330],
          [446, 236],
          [390, 246],
          [452, 284],
        ]
          .map(([x, y]) =>
            inked(
              `M${x} ${y - 14}C${x + 6} ${y - 4} ${x + 11} ${y + 1} ${x} ${y + 10}C${x - 11} ${y + 1} ${x - 6} ${y - 4} ${x} ${y - 14}Z`,
              "#d0f4ff",
              "",
              4,
            ),
          )
          .join(""),
    ) +
    pigment(
      oval(273, 216, 13, 13, COAL) +
        oval(273, 216, 9, 9, "#7a3a20") +
        oval(292, 252, 13, 13, COAL) +
        oval(292, 252, 9, 9, "#7a3a20"),
    )
  );
};

export const TECHS = {
  Priesthood: { seed: 401, draw: priestWalk },
  Incense: { seed: 402, draw: smokingBurner },
  "Cleansing Space": { seed: 403, draw: sweptTemple },
};
