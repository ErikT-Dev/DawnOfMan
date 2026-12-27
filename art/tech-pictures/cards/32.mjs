import { ground, stagAt } from "../background.mjs";
import { lined, painted, person } from "../figures.mjs";
import { fill, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import { COAL, CREAM } from "../palette.mjs";
import { fist } from "../patches.mjs";
import { limb, placed } from "../shapes.mjs";

const threeFighters = () => {
  const fighter = (x, size, skin, light, mark, pelt, hair) =>
    person({
      size,
      look: -1,
      skin,
      light,
      mark,
      pelt,
      hair,
      hip: [x, 252],
      chest: [x - 8, 158],
      head: [x - 26, 100],
      arms: [
        [
          [x - 60, 186],
          [x - 96, 150],
        ],
        [
          [x + 28, 206],
          [x - 22, 232],
        ],
      ],
      legs: [
        [
          [x - 66, 296],
          [x - 74, 376],
          [x - 108, 384],
        ],
        [
          [x + 34, 316],
          [x + 62, 376],
          [x + 30, 390],
        ],
      ],
      skirt: 0.55,
    });
  const xs = [150, 330, 510];
  const men = [
    fighter(150, 1.2, COAL, "#5a3424", CREAM, "#a4391e", "bun"),
    fighter(330, 1.2, "#7a1c10", "#c8502a", CREAM, "#d8a04c", "bun"),
    fighter(510, 1.2, COAL, "#5a3424", CREAM, "#a4391e", "bun"),
  ];
  const shield = (x, colour, sign) =>
    placed(
      x - 104,
      214,
      1,
      0,
      fill("M0-84C34-66 40-30 38 0 40 34 30 66 0 88-30 66-40 34-38 0-40-30-34-66 0-84Z", colour) +
        stroke(sign, 9, colour === CREAM ? "#8c2a17" : CREAM),
    );
  const spear = (x) =>
    limb(
      [
        [x - 34, 372, 10],
        [x - 46, 200, 11],
        [x - 58, 44, 10],
      ],
      "#4a1e10",
    ) + placed(x - 60, 34, 1, -4, fill("M0-36C16-12 14 6 0 22-14 6-16-12 0-36Z", CREAM));
  return (
    spray(300, 210, 320, 210, "#f4cc98", 0.8) +
    pigment(
      ground(396, "#4a1a0e") +
        xs.map(spear).join("") +
        painted(men) +
        shield(150, CREAM, "M-22-34 0-14 22-34M-24 0 0 20 24 0M-18 34 0 52 18 34") +
        shield(330, "#17100c", "M0-54V54M-24-26H24M-26 4H26M-20 34H20") +
        shield(510, CREAM, "M-20-30 20 30M20-30-20 30M0-52V-40M0 40V54"),
    ) +
    fineLines(
      lined(men) +
        xs
          .map((x) =>
            stroke(
              `M${x - 56} 78 ${x - 46} 92M${x - 8} 126 ${x - 2} 140M${x - 20} 44 ${x - 32} 22M${x - 8} 42V18M${x + 4} 46 ${x + 16} 24`,
              6,
              "#a4391e",
            ),
          )
          .join(""),
    )
  );
};

const knottedClub = () => {
  const wood = "#6a2c14";
  const club = limb(
    [
      [600, 420, 34],
      [500, 336, 34],
      [390, 248, 44],
      [270, 160, 74],
      [176, 96, 112],
      [128, 66, 104],
    ],
    wood,
  );
  const knots = [
    [92, 34, 25],
    [164, 24, 26],
    [66, 90, 24],
    [120, 136, 26],
    [216, 54, 25],
    [178, 162, 24],
    [268, 98, 22],
    [244, 192, 21],
  ];
  const holding = fist({
    at: [446, 292],
    size: 1.22,
    turn: -50,
    flip: -1,
    skin: "#c8602e",
    light: "#f0a870",
    mark: CREAM,
    elbow: [-230, 20],
  });
  const curl = (x, y, turn, size = 1) =>
    placed(x, y, size, turn, stroke("M-26 8C-20-18 16-22 22 0 24 16 4 20 0 8", 8, "#a4562c"));
  return (
    spray(260, 180, 300, 220, "#d8a878", 0.75) +
    `<g opacity=".7">${fineLines(stagAt(520, 60, 0.26, "#8a5a40", -1) + stagAt(456, 72, 0.2, "#8a5a40", -1))}</g>` +
    hand(560, 150, 0.56, 10, "#a4391e") +
    pigment(
      shaded(
        club + knots.map(([x, y, r]) => oval(x, y, r, r * 0.92, wood)).join(""),
        spray(130, 40, 110, 60, "#c8783c", 0.8) + spray(220, 190, 130, 50, "#200c06", 0.9),
      ) +
        holding.paint +
        shaded(
          oval(122, 304, 62, 54, "#3a2a22") + fill("M92 334H154L148 382H100Z", "#3a2a22"),
          spray(100, 280, 40, 36, "#9a8674", 0.9),
        ) +
        ground(396, "#4a2a1c") +
        curl(300, 330, 10) +
        curl(250, 376, -30, 0.8) +
        curl(356, 372, 60, 0.9),
    ) +
    fineLines(
      holding.lines +
        knots
          .map(
            ([x, y, r]) =>
              `<circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="none" stroke="#e8b880" stroke-width="4"/>`,
          )
          .join("") +
        stroke(
          "M330 190 372 222M300 192 350 232M150 70C176 82 200 100 222 120M130 92C152 104 170 120 190 134M346 180 384 210",
          4,
          "#e8b880",
        ) +
        oval(102, 312, 15, 14, CREAM) +
        oval(146, 312, 15, 14, CREAM) +
        fill("M124 326 132 340H116Z", CREAM) +
        stroke("M110 358V380M122 358V382M134 358V380", 4, CREAM) +
        stroke("M124 252 134 272 120 284 138 298M134 272 152 268M120 284 104 278", 5, CREAM) +
        stroke("M196 236 184 256M216 252 212 276M66 232 78 250M42 262 58 272", 6.5, "#a4391e"),
    )
  );
};

const crossedArms = () => {
  const at = (turn, art) => placed(300, 206, 1, turn, art);
  const tie = (y, half) =>
    strokes(
      [0, 11, 22, 33].map((step) => [-half, y + step + 4, half * 2, -8]),
      5.5,
      "#5a1f10",
    );
  const wood = "#b8602e";
  const spear =
    limb(
      [
        [0, 262, 17],
        [0, -160, 17],
      ],
      wood,
    ) + fill("M0-250C28-204 30-176 0-140-30-176-28-204 0-250Z", CREAM);
  const axe =
    limb(
      [
        [0, 206, 24],
        [0, -150, 21],
      ],
      "#8c3a1e",
    ) +
    fill(
      "M-62-176C-30-164 30-166 76-196 96-160 96-128 76-94 30-120-30-122-62-116-72-136-72-156-62-176Z",
      "#a89c8c",
    );
  const dagger =
    limb(
      [
        [0, 200, 40],
        [0, 176, 26],
        [0, 96, 28],
      ],
      "#e0a848",
    ) +
    fill("M-38 82H38V100H-38Z", "#8c3a1e") +
    fill("M-24 84C-26-20-18-110 0-196 18-110 26-20 24 84Z", CREAM);
  const stick = limb(
    [
      [-46, 196, 22],
      [-6, 110, 27],
      [10, 0, 31],
      [-4, -110, 34],
      [-60, -186, 27],
    ],
    "#e0a848",
  );
  return (
    spray(300, 206, 300, 220, "#c9742e", 0.85) +
    hand(52, 206, 0.5, -10, "#c2562f") +
    hand(548, 206, 0.5, 10, "#c2562f") +
    pigment(
      at(90, "") +
        at(-68, stick) +
        at(68, spear) +
        at(-26, shaded(axe, spray(30, -160, 60, 30, "#f0e8dc", 0.8))) +
        at(24, shaded(dagger, spray(14, 0, 14, 160, "#a87a4a", 0.7))) +
        oval(300, 206, 34, 32, "#6a1c10"),
    ) +
    fineLines(
      at(68, tie(-150, 13) + stroke("M0-232V-160M-14-190-2-200M14-190 2-200", 3.4, "#7a5a40")) +
        at(
          -26,
          stroke("M-18-172 16-116M16-172-18-116M-18-144H18", 6, "#5a1f10") +
            stroke("M-14 150H14M-14 164H14M-14 178H14", 5.5, CREAM),
        ) +
        at(
          24,
          stroke("M0-176V74", 3.6, "#7a5a40") +
            stroke("M-14 116 14 128M-14 134 14 146M-14 152 14 164", 5, "#6a1c10"),
        ) +
        at(
          -68,
          stroke("M-8 60 24 54M-6 74 24 68M-2-60 26-56M-6-76 24-72M-4-90 20-88", 5.5, "#6a1c10"),
        ) +
        stroke("M272 186 328 226M328 186 272 226M300 176V236M266 206H334", 6, "#e8b04c") +
        [
          [80, 110],
          [110, 330],
          [520, 116],
          [488, 336],
          [300, 24],
          [56, 290],
          [546, 290],
        ]
          .map(([x, y], k) =>
            placed(x, y, 0.62, k * 50, fill("M-30 4C-14-13 14-15 32-3 14 0-4 11-30 4Z", CREAM)),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  Warriors: { seed: 94, draw: threeFighters },
  Club: { seed: 95, draw: knottedClub },
  Weapons: { seed: 96, draw: crossedArms },
};
