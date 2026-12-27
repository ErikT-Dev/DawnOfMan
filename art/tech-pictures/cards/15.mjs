import { bison, ground, stagAt, villager } from "../background.mjs";
import { face, lined, painted } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  chance,
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import {
  BLOOD,
  CLAY,
  COAL,
  CREAM,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { grass, patch } from "../patches.mjs";
import { around, limb, limbs, line, placed } from "../shapes.mjs";

const featheredProfile = () => {
  const SKIN = "#21120c";
  const PLUMES = [
    [150, -66, 150, CREAM],
    [166, -38, 170, "#d87a34"],
    [186, -14, 176, CREAM],
    [208, 10, 164, "#d87a34"],
  ];
  const plumes = PLUMES.map(([x, turn, long, colour]) => {
    const spine = [
      [0, 0],
      [-4, -long * 0.5],
      [16, -long],
    ];
    return {
      paint: placed(
        x,
        168,
        1,
        turn,
        limb(
          [
            [0, 0, 11],
            [-6, -long * 0.32, 25],
            [-2, -long * 0.72, 38],
            [18, -long, 12],
          ],
          colour,
        ),
      ),
      lines: placed(
        x,
        168,
        1,
        turn,
        stroke(line(spine), 4, "#5a1f10") +
          strokes(
            [0.36, 0.48, 0.6, 0.72, 0.84].flatMap((part) => [
              [-4, -long * part, -13, -13],
              [-2, -long * part, 15, -12],
            ]),
            3,
            "#5a1f10",
          ),
      ),
    };
  });
  const face = fill(
    "M96 420C104 360 92 330 90 280 84 210 110 146 170 130 230 116 288 134 302 178L306 208 338 244 312 254C314 262 312 268 304 272 312 276 312 286 302 290 304 308 298 322 278 326 256 330 238 326 226 330 220 352 230 380 262 420Z",
    SKIN,
  );
  const hair = fill(
    "M304 176C284 116 186 104 128 146 84 180 76 250 74 310 70 350 58 390 44 420L118 420C134 390 132 340 128 296 142 282 146 256 140 236 146 204 170 184 210 178 250 172 284 182 304 176Z",
    "#d8a04c",
  );
  return (
    spray(210, 180, 280, 230, "#c9742e", 0.6) +
    `<g opacity=".8">${fineLines(
      villager(
        438,
        330,
        1.3,
        "#c8944e",
        "#efe3c8",
        -1,
        stroke("M-7-30-13-16-9-4M9-30 24-36 38-42", 5, "#c8944e"),
      ) +
        villager(
          502,
          334,
          1.12,
          "#a4683a",
          "#e0a848",
          -1,
          stroke("M-7-30-13-16-9-4M9-30 24-36 38-44", 5, "#a4683a"),
        ) +
        villager(560, 338, 1.24, "#c8944e", "#17100c", -1),
    )}</g>` +
    hand(470, 80, 0.62, 8, "#e0a848") +
    hand(552, 150, 0.56, 14, "#e0a848") +
    pigment(
      painted(plumes) +
        shaded(
          face,
          spray(256, 220, 80, 90, "#a4562c", 0.85) + spray(170, 380, 60, 50, "#6a3018", 0.7),
        ) +
        hair +
        shaded(oval(134, 172, 50, 42, "#d8a04c"), spray(150, 196, 50, 26, "#7a4a1c", 0.8)) +
        ground(398, "#3a1008"),
    ) +
    fineLines(
      lined(plumes) +
        stroke("M98 196Q140 218 176 186", 9, BLOOD) +
        fill("M250 214C262 204 280 204 290 214 280 222 262 222 250 214Z", CREAM) +
        `<circle cx="276" cy="213" r="6" fill="${COAL}"/>` +
        stroke("M240 200Q264 186 294 200", 6, CREAM) +
        stroke("M282 274 304 273", 5, "#e08a60") +
        stroke("M194 232 252 246M190 250 246 264M188 268 238 280", 7, CREAM) +
        dots(
          [
            [262, 262],
            [258, 278],
            [252, 294],
          ],
          5,
          CREAM,
        ) +
        oval(150, 262, 9, 15, "#c8843a") +
        `<circle cx="150" cy="290" r="13" fill="${CREAM}"/><circle cx="150" cy="290" r="5" fill="${BLOOD}"/>` +
        [0, 1, 2, 3, 4, 5]
          .map((k) =>
            placed(
              132 + k * 23,
              352 + Math.sin((k * Math.PI) / 5) * 26,
              0.8,
              0,
              fill("M0-14C12-10 12 8 0 16-12 8-12-10 0-14Z", CREAM) + stroke("M0-8V10", 3, BLOOD),
            ),
          )
          .join("") +
        strokes(tufts(5, 44, 66, 200, 48, 190, -5, 24), 3.4, "#6a3a18") +
        fill("M380 392 392 376 404 392ZM440 394 450 382 460 394Z", CREAM) +
        dots(
          around(10, 0, 0, 0, 0).map((unused, k) => [410 + k * 16, 230 + (k % 2) * 10]),
          4,
          CREAM,
        ),
    )
  );
};

const sharedHaunch = () => {
  const meat = shaded(
    fill(
      "M206 176C240 120 330 104 392 144 436 178 436 240 392 270 340 304 250 296 216 256 196 232 194 200 206 176Z",
      BLOOD,
    ),
    spray(290, 150, 110, 50, "#b8502c", 0.9) + spray(340, 280, 110, 40, "#4a0e06", 0.8),
  );
  const bone =
    limb(
      [
        [224, 224, 34],
        [160, 250, 24],
        [118, 268, 24],
      ],
      "#f6ecd4",
    ) +
    oval(106, 258, 17, 16, "#f6ecd4") +
    oval(114, 284, 17, 16, "#f6ecd4");
  const reaching = (from, wrist, tip, colour, size = 1) => {
    const angle = Math.atan2(tip[1] - wrist[1], tip[0] - wrist[0]);
    const ahead = (turn, reach) => [
      wrist[0] + Math.cos(angle + turn) * reach * size,
      wrist[1] + Math.sin(angle + turn) * reach * size,
    ];
    const finger = (turn, reach, width) => [
      [...ahead(turn * 0.8, 20), width * size],
      [...ahead(turn, reach * 0.7), width * 0.95 * size],
      [...ahead(turn * 0.86, reach), width * 0.7 * size],
    ];
    return limbs(
      [
        [
          [...from, 66 * size],
          [...wrist, 42 * size],
        ],
        [
          [...wrist, 44 * size],
          [...ahead(0, 26), 52 * size],
        ],
        finger(-0.5, 74, 18),
        finger(-0.16, 84, 18),
        finger(0.18, 82, 18),
        finger(0.52, 70, 17),
        finger(1.25, 48, 18),
      ],
      colour,
    );
  };
  const hands =
    reaching([60, -30], [160, 96], [230, 160], COAL) +
    reaching([330, -50], [318, 48], [312, 130], HIDE, 0.95) +
    reaching([580, -20], [476, 92], [400, 160], "#5a2a18") +
    reaching([640, 280], [510, 246], [420, 224], CLAY) +
    reaching([540, 440], [436, 346], [370, 270], COAL) +
    reaching([290, 460], [292, 362], [296, 270], "#7a2e1a", 0.95) +
    reaching([50, 440], [150, 352], [230, 268], HIDE, 0.9);
  return (
    spray(310, 210, 250, 170, "#b8743e", 0.6) +
    `<g opacity=".7">${fineLines(bison(66, 186, 0.52, "#9a5a3a", "#2a1a12") + stagAt(560, 170, 0.18, "#9a5a3a", -1))}</g>` +
    pigment(bone + meat + hands) +
    fineLines(
      stroke(
        "M240 190Q270 170 300 178M262 216Q300 196 346 206M300 248Q340 238 372 218M344 168Q370 174 384 192",
        5,
        "#d8a07c",
      ) +
        stroke(
          "M92-6 62 22M108 14 78 42M124 34 94 62M534 8 562 34M518 26 546 52M588 236 580 288M566 230 558 282M512 408 542 378M498 392 526 362M90 424 62 394M106 408 78 378M268 412 316 412M268 396 316 396",
          5.5,
          CREAM,
        ) +
        stroke("M296 0 344 0M296 14 342 14", 5.5, CREAM) +
        dots(
          [
            [212, 312],
            [226, 326],
            [204, 334],
            [398, 306],
            [412, 292],
            [246, 116],
            [398, 116],
            [180, 178],
          ],
          6,
          BLOOD,
        ),
    )
  );
};

const openFig = () => {
  const roll = chance(19);
  const figShape =
    "M0-128C14-118 18-96 32-76 70-40 104 6 96 56 86 104 44 124 0 124-44 124-86 104-96 56-104 6-70-40-32-76-18-96-14-118 0-128Z";
  const whole = (x, y, size, turn, colour, light) => ({
    paint: placed(x, y, size, turn, patch(figShape, colour, spray(-30, 0, 60, 90, light, 0.8))),
    lines: placed(
      x,
      y,
      size,
      turn,
      stroke("M-10-96C-42-46-62 20-42 100M4-98C6-40 4 40 4 108M16-92C46-42 64 20 48 98", 6, CLAY),
    ),
  });
  const wholes = [
    whole(424, 176, 0.72, 8, BLOOD, RUST),
    whole(536, 206, 0.76, -10, SOOT, "#7c3a1c"),
  ];
  const seeds = Array.from({ length: 64 }, () => {
    const angle = roll() * Math.PI * 2;
    const reach = 0.36 + Math.sqrt(roll()) * 0.6;
    return [58 * reach * Math.cos(angle), 34 + 54 * reach * Math.sin(angle), 4.6, 3.4];
  });
  const openHalf = (art) => placed(204, 226, 1.36, -10, art);
  const leaf = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      fill(
        "M0 0C-16-20-52-14-60-40-40-44-30-46-26-54-44-72-46-100-26-116-14-104-10-94-6-84-4-108 2-128 14-138 24-122 22-104 18-86 30-96 44-98 58-90 54-70 38-56 24-50 34-44 48-40 56-26 42-8 16-16 0 0Z",
        colour,
      ) + stroke("M0 0 6-100M4-44-30-32M5-52 34-32M6-66-22-88M6-68 36-76", 4, CREAM),
    );
  const wasp = (x, y, turn) =>
    placed(
      x,
      y,
      1.1,
      turn,
      oval(-10, -8, 6, 14, CREAM, 'transform="rotate(-34 -10 -8)"') +
        oval(10, -8, 6, 14, CREAM, 'transform="rotate(34 10 -8)"') +
        oval(0, 6, 8, 16, OCHRE) +
        stroke("M-6 2H6M-6 11H6", 4, COAL) +
        oval(0, -13, 6, 6, COAL),
    );
  const eater = (x, look) =>
    villager(x, 362, 1.15, CLAY, CREAM, look, stroke("M-7-30-13-16-9-4M9-30 20-44 26-62", 5, CLAY));
  return (
    spray(220, 220, 260, 220, "#b8743e", 0.7) +
    spray(480, 190, 170, 170, "#a4602c", 0.55) +
    hand(46, 350, 0.56, -10, RUST) +
    `<g opacity=".85">${fineLines(eater(424, 1) + eater(486, -1) + eater(556, -1))}</g>` +
    pigment(
      limbs(
        [
          [
            [620, 24, 30],
            [500, 48, 24],
            [380, 40, 16],
            [270, 26, 9],
          ],
          [
            [430, 44, 10],
            [426, 92, 9],
          ],
          [
            [528, 40, 10],
            [526, 118, 9],
          ],
        ],
        COAL,
      ) +
        leaf(330, 40, 0.86, 150, CLAY) +
        leaf(592, 60, 0.72, 196, RUST) +
        painted(wholes) +
        openHalf(
          patch(figShape, BLOOD, spray(60, 90, 80, 60, COAL, 0.8)) +
            placed(-3, 0, 0.83, 0, patch(figShape, CREAM, spray(0, 110, 90, 40, CLAY, 0.6))) +
            patch(
              "M0-40C30-30 62 0 64 40 62 78 30 96 0 96-32 96-62 78-64 40-60 0-28-30 0-40Z",
              RED_OCHRE,
              spray(0, 36, 40, 44, SOOT, 0.9),
            ),
        ),
    ) +
    fineLines(
      lined(wholes) +
        openHalf(
          seeds.map((seed) => oval(...seed, STRAW)).join("") +
            strokes(
              around(26, 0, 32, 60, 62).map(([x, y]) => [x, y, x * 0.15, (y - 32) * 0.15]),
              4,
              RUST,
            ),
        ) +
        wasp(50, 74, 60) +
        wasp(356, 300, -30) +
        grass(6, 398, STRAW) +
        dots(
          Array.from({ length: 9 }, (unused, k) => [66 + k * 15, 26 + (k % 2) * 9]),
          3.4,
          RUST,
        ),
    )
  );
};

export const TECHS = {
  "Social Image": { seed: 45, draw: featheredProfile },
  "Sharing Food": { seed: 46, draw: sharedHaunch },
  "Fruit Eating": { seed: 47, draw: openFig },
};
