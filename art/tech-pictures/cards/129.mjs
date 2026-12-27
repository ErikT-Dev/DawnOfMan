import { ground } from "../background.mjs";
import { face, painted, lined } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import { stroke, fill, spray, oval, hand, dots, pigment, strokes, fineLines } from "../paint.mjs";
import { COAL, SOOT, BLOOD, RUST, OCHRE, STRAW, CREAM, CHALK } from "../palette.mjs";
import { patch, bulk, softly, grass, farHerd } from "../patches.mjs";
import { helmet, fighter, battlements, spearAt } from "../realm_parts.mjs";
import { limb, limbs, within, placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";

const cityOnHill = () => {
  const home = (x, y, w, h, roof) =>
    box(x, y, w, h, "#fbf0d8", fill(`M${x + w / 2 - 6} ${y + 12}h12v18h-12Z`, COAL), 8) +
    inked(`M${x - 8} ${y}L${x + w / 2} ${y - 32}L${x + w + 8} ${y}Z`, roof, "", 8);
  const tower = (x, y, h) =>
    battlements(x, y, 62, h, 3, "#e8a850", "#fff0c0", "#a86428") +
    fill(`M${x + 24} ${y + 66}v-14q7-12 14 0v14Z`, COAL);
  const field = (d, colour) => inked(d, colour, "", 7);
  return (
    spray(300, 130, 300, 170, "#fff6dc", 0.8) +
    pigment(
      inked(
        "M-20 420C20 330 90 262 170 240H430C510 262 580 330 620 420Z",
        "#6a9a3c",
        spray(240, 290, 200, 60, "#d0e080", 0.7),
        10,
      ) +
        field("M-20 420C-6 372 20 350 40 330L160 352 130 420Z", "#f0c040") +
        field("M160 352 300 358 300 420H130Z", "#a8c850") +
        field("M300 358 452 350 480 420H300Z", "#f0c040") +
        field("M452 350 560 328 620 420H480Z", "#a8c850") +
        bar(300, 96, 300, 10, 8, "#8a5028", 6) +
        inked("M304 10 380 22 352 36 380 52 304 58Z", "#d8301c", "", 7) +
        home(176, 122, 56, 60, "#c8401c") +
        home(376, 118, 56, 60, "#2c7a9a") +
        home(238, 96, 54, 70, "#2c7a9a") +
        home(312, 92, 60, 70, "#c8401c") +
        battlements(130, 156, 340, 104, 10, "#f0bc6a", "#fff4d0", "#b87434") +
        tower(98, 96, 172) +
        tower(440, 96, 172) +
        tower(210, 128, 136) +
        tower(328, 128, 136) +
        inked(
          "M274 262V214Q300 176 326 214V262Z",
          "#4a2410",
          stroke("M287 190V262M313 190V262M274 226H326", 5, "#d8a04c"),
          9,
        ),
    )
  );
};

const longFront = () => {
  const column = (x) =>
    inked(
      `M${x - 15} 140H${x + 15}L${x + 18} 292H${x - 18}Z`,
      "#fbf0d8",
      stroke(`M${x - 5} 146V290M${x + 6} 146V290`, 4, "#c8a878"),
      8,
    ) +
    inked(`M${x - 30} 118H${x + 30}L${x + 16} 144H${x - 16}Z`, "#2c8aa0", "", 8) +
    box(x - 26, 286, 52, 16, "#f0b838", "", 7);
  const guard = (x, look) =>
    fighter(x, 392, 0.62, look, {
      tunic: "#2c8aa0",
      trim: "#f0b838",
      skin: "#e0a060",
      hair: "short",
      cap: helmet("#f0b838", "#fbf0d8"),
      held: spearAt(48, 0, 48, -240),
      arms: [
        [
          [26, -108],
          [48, -118],
        ],
      ],
    });
  const guards = [guard(46, 1), guard(554, -1)];
  return (
    spray(300, 200, 330, 190, "#f0a860", 0.55) +
    pigment(
      box(34, 116, 532, 190, "#4a1c28", "", 10) +
        inked(
          "M250 306V188Q300 134 350 188V306Z",
          "#f8c050",
          spray(300, 250, 50, 60, "#fff4c0", 0.9),
          9,
        ) +
        [70, 146, 222, 378, 454, 530].map(column).join("") +
        box(14, 82, 572, 38, "#f0b838", stroke("M14 101H586", 12, "#d8401c"), 10) +
        inked(
          "M120 82 300 14 480 82Z",
          "#fbf0d8",
          oval(300, 58, 22, 20, "#f0b838") +
            stroke("M262 60Q222 36 184 64M338 60Q378 36 416 64", 9, "#2c8aa0"),
          10,
        ) +
        [0, 1, 2, 3]
          .map((k) => box(196 - k * 32, 302 + k * 24, 208 + k * 64, 25, "#f8e4c0", "", 8))
          .join("") +
        inked(
          "M272 302H328L352 400H248Z",
          "#d8301c",
          stroke("M284 302 264 400M316 302 336 400", 5, "#f0b838"),
          7,
        ) +
        painted(guards),
    ) +
    fineLines(lined(guards))
  );
};

const lionThrone = () => {
  const lion = [
    [
      [286, 268, 88],
      [214, 258, 92],
      [166, 244, 88],
    ],
    [
      [160, 236, 80],
      [130, 214, 66],
    ],
    [
      [134, 212, 62],
      [104, 222, 44],
      [86, 232, 32],
    ],
    [
      [176, 280, 46],
      [164, 330, 32],
      [160, 372, 26],
      [136, 384, 20],
    ],
    [
      [222, 286, 46],
      [222, 334, 30],
      [222, 374, 24],
      [200, 384, 19],
    ],
  ];
  const side = (flip) => ({
    paint: placed(
      flip === 1 ? 0 : 600,
      0,
      1,
      0,
      softly(lion, "#1c100b", 12) +
        limb(
          [
            [200, 288, 40],
            [198, 340, 26],
            [192, 380, 20],
          ],
          "#7a4a20",
        ) +
        bulk(lion, OCHRE, {
          light: STRAW,
          shade: "#8a4a1e",
          more: spray(170, 220, 44, 70, "#8a3a18", 0.95),
        }) +
        fill("M132 184C128 168 138 158 150 166 158 172 156 186 148 192Z", "#8a3a18"),
      flip,
    ),
    lines: placed(
      flip === 1 ? 0 : 600,
      0,
      1,
      0,
      strokes(tufts(3, 44, 140, 186, 56, 96, 9, 16), 3.4, "#5e2410") +
        strokes(tufts(8, 20, 144, 190, 50, 90, 8, 15), 3, STRAW) +
        strokes(tufts(12, 9, 200, 232, 14, 46, 9, 3), 2.4, "#8a4a1e") +
        oval(112, 210, 6, 4.4, CREAM) +
        dots([[110, 211]], 3, COAL) +
        fill("M70 224C76 218 86 220 88 226L78 234Z", COAL) +
        stroke("M76 238C86 246 98 246 106 240", 3.4, SOOT) +
        stroke("M92 236 74 246M96 240 80 252", 2, CREAM) +
        stroke("M130 380 130 388M140 380 140 390M196 380 196 388M206 380 206 390", 3, SOOT),
      flip,
    ),
  });
  const lions = [side(1), side(-1)];
  const cloak =
    "M262 150C282 140 318 140 338 150 368 168 380 220 392 280 400 320 404 352 398 372L360 362 330 378 300 364 268 378 240 362 202 372C196 350 200 320 208 280 220 220 232 168 262 150Z";
  const head = face({
    at: [300, 106],
    size: 1.22,
    isFront: true,
    skin: "#a4482a",
    light: "#e08a50",
    hair: "long",
  });
  const spike = (x, toX, toY) =>
    limb(
      [
        [x, 72, 15],
        [(x + toX) / 2, (72 + toY) / 2 + 4, 11],
        [toX, toY, 5],
      ],
      CHALK,
    );
  const bower = (x, look, skin, pelt) =>
    placed(
      x,
      384,
      0.95,
      0,
      limbs(
        [
          [
            [-22, -20, 30],
            [6, -34, 30],
            [26, -20, 24],
          ],
          [
            [-22, -16, 24],
            [4, 0, 16],
            [-30, 6, 12],
          ],
          [
            [22, -20, 13],
            [42, -8, 10],
            [58, 4, 8],
          ],
        ],
        skin,
      ) +
        `<circle cx="42" cy="-20" r="12" fill="${skin}"/>` +
        fill("M50-30C40-40 24-34 26-20 26-12 34-10 38-14 42-20 48-24 50-30Z", COAL) +
        limb(
          [
            [-24, -20, 32],
            [-8, -30, 32],
          ],
          pelt,
        ),
      look,
    );
  return (
    spray(300, 170, 250, 220, "#d8944a", 0.8) +
    farHerd(
      [
        ["bison", 76, 66, 0.62],
        ["bison", 520, 66, 0.62, -1],
        ["stag", 150, 92, 0.2],
        ["stag", 452, 92, 0.2, -1],
      ],
      "#b87a4a",
      0.6,
    ) +
    hand(40, 146, 0.46, -10, RUST) +
    hand(562, 146, 0.46, 10, RUST) +
    pigment(
      ground(394, "#8a6238") +
        painted(lions) +
        `<g filter="url(#melt)" opacity=".8">${fill(cloak, SOOT, 'stroke="#3a1c12" stroke-width="14"')}</g>` +
        patch(
          cloak,
          CREAM,
          spray(300, 380, 120, 70, "#a4744a", 0.8) + spray(300, 250, 34, 130, "#a4744a", 0.7),
        ) +
        patch(
          "M276 166 324 166 334 366 300 358 266 368Z",
          BLOOD,
          spray(300, 200, 30, 80, RUST, 0.8),
        ) +
        head.paint +
        [
          [262, 236, 26],
          [280, 268, 14],
          [300, 300, 4],
          [320, 332, 14],
          [338, 364, 26],
        ]
          .map((ray) => spike(...ray))
          .join("") +
        limb(
          [
            [256, 80, 18],
            [300, 66, 20],
            [344, 80, 18],
          ],
          OCHRE,
        ) +
        bower(58, 1, "#c2562f", CREAM) +
        bower(542, -1, "#c2562f", STRAW),
    ) +
    fineLines(
      lined(lions) +
        head.lines +
        within(
          fill(cloak, COAL),
          strokes(
            tufts(21, 34, 212, 170, 180, 190, 0, 15).filter(([x]) => x < 262 || x > 338),
            5,
            SOOT,
          ),
        ) +
        dots(
          [
            [272, 158],
            [280, 168],
            [291, 174],
            [303, 175],
            [314, 172],
            [323, 165],
            [330, 156],
          ],
          5,
          CHALK,
        ) +
        dots(
          [
            [272, 76],
            [290, 70],
            [310, 70],
            [328, 76],
          ],
          4,
          BLOOD,
        ) +
        stroke(
          "M284 204 300 214 316 204M282 236 300 246 318 236M280 268 300 278 320 268M278 300 300 310 322 300",
          4,
          OCHRE,
        ) +
        grass(5, 400, "#c9a26a"),
    )
  );
};

export const TECHS = {
  "City State": { seed: 386, draw: cityOnHill },
  Palace: { seed: 387, draw: longFront },
  Monarchy: { seed: 388, draw: lionThrone },
};
