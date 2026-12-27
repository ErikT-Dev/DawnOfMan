import { ground, stagAt, bison, villager } from "../background.mjs";
import { painted, lined } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  chance,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { line, limb, limbs, placed, around } from "../shapes.mjs";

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
      "#a42c18",
    ),
    spray(290, 150, 110, 50, "#e07850", 0.9) + spray(340, 280, 110, 40, "#4a0e06", 0.8),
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
  const outline = stroke(
    "M122 254 200 226M126 284 214 254M92 252C92 238 110 236 122 250M100 284C98 304 124 308 128 288",
    5,
    "#5a2f1a",
  );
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
    reaching([330, -50], [318, 48], [312, 130], "#b8502a", 0.95) +
    reaching([580, -20], [476, 92], [400, 160], "#5a2a18") +
    reaching([640, 280], [510, 246], [420, 224], "#c8743e") +
    reaching([540, 440], [436, 346], [370, 270], COAL) +
    reaching([290, 460], [292, 362], [296, 270], "#7a2e1a", 0.95) +
    reaching([50, 440], [150, 352], [230, 268], "#b8502a", 0.9);
  return (
    spray(310, 210, 250, 170, "#c9862e", 0.75) +
    `<g opacity=".7">${fineLines(bison(66, 186, 0.52, "#9a5a3a", "#2a1a12") + stagAt(560, 170, 0.18, "#9a5a3a", -1))}</g>` +
    pigment(bone + meat + hands) +
    fineLines(
      outline +
        stroke(
          "M240 190Q270 170 300 178M262 216Q300 196 346 206M300 248Q340 238 372 218M344 168Q370 174 384 192",
          5,
          "#f0b48a",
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
          "#a42c18",
        ),
    )
  );
};

const openFig = () => {
  const roll = chance(19);
  const SKIN = "#7a2e3a";
  const figShape =
    "M0-128C14-118 18-96 32-76 70-40 104 6 96 56 86 104 44 124 0 124-44 124-86 104-96 56-104 6-70-40-32-76-18-96-14-118 0-128Z";
  const whole = (x, y, size, turn) => ({
    paint: placed(
      x,
      y,
      size,
      turn,
      shaded(
        fill(figShape, SKIN),
        spray(-40, 10, 50, 80, "#d8785a", 0.95) + spray(60, 80, 60, 70, "#2a0c10", 0.9),
      ) +
        limb(
          [
            [0, -120, 15],
            [8, -152, 11],
          ],
          "#c98a2e",
        ),
    ),
    lines: placed(
      x,
      y,
      size,
      turn,
      stroke(
        "M-8-104C-40-50-62 20-44 104M4-104C6-40 4 40 4 112M14-100C46-46 66 20 50 100",
        4.5,
        "#e8a878",
      ) + stroke("M-14 118 0 110 14 118", 5, "#2a0c10"),
    ),
  });
  const wholes = [whole(486, 128, 0.72, 24), whole(500, 306, 0.66, -18)];
  const seeds = Array.from({ length: 58 }, () => {
    const angle = roll() * Math.PI * 2;
    const reach = 0.34 + Math.sqrt(roll()) * 0.62;
    return [58 * reach * Math.cos(angle), 34 + 56 * reach * Math.sin(angle)];
  });
  const half = placed(
    218,
    218,
    1.42,
    -8,
    shaded(fill(figShape, SKIN), spray(-60, 40, 60, 90, "#c8604a", 0.7)) +
      `<g transform="translate(0 4) scale(.88)">${fill(figShape, "#f3e3bc")}</g>` +
      shaded(oval(0, 34, 66, 64, "#c23c2a"), spray(0, 34, 40, 38, "#5a1010", 0.9)) +
      fill("M0-40C10-26 14-10 0 2-14-10-10-26 0-40Z", "#d87a4a"),
  );
  const wasp = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      oval(-9, -12, 6, 13, CREAM, 'transform="rotate(-24 -9 -12)"') +
        oval(9, -12, 6, 13, CREAM, 'transform="rotate(24 9 -12)"') +
        oval(0, 6, 8, 15, "#e0a848") +
        stroke("M-7 0H7M-7 8H7M-5 15H5", 3.6, COAL) +
        oval(0, -13, 6, 6, COAL),
    );
  const bat = fill(
    "M352 52C340 32 316 26 296 40 304 44 306 52 304 60 314 56 322 60 324 68 334 62 344 64 350 74L356 86 362 74C368 64 378 62 388 68 390 60 398 56 408 60 406 52 408 44 416 40 396 26 372 32 360 52L360 40 356 46 352 40Z",
    "#17100c",
  );
  return (
    spray(230, 220, 270, 220, "#c9862e", 0.75) +
    spray(480, 210, 170, 190, "#a4602c", 0.6) +
    `<g opacity=".6">${fineLines(bison(66, 50, 0.56, "#c07a44", "#2a1710") + stagAt(560, 44, 0.18, "#c9a67a", -1))}</g>` +
    hand(44, 330, 0.56, -10, "#c2562f") +
    pigment(
      placed(402, 392, 0.9, 76, fill("M0 0C-34-14-44-62 0-96 44-62 34-14 0 0Z", "#c98a2e")) +
        placed(70, 150, 0.9, -40, fill("M0 0C-34-14-44-62 0-96 44-62 34-14 0 0Z", "#c98a2e")) +
        painted(wholes) +
        half +
        bat,
    ) +
    fineLines(
      lined(wholes) +
        placed(
          218,
          218,
          1.42,
          -8,
          seeds.map(([x, y]) => oval(x, y, 3.6, 2.8, "#f0c860")).join("") +
            stroke("M0 6V20M0 20-8 34M0 20 8 34", 3, "#f3e3bc") +
            strokes(
              around(28, 0, 34, 60, 58).map(([x, y]) => [x, y, x * 0.14, (y - 34) * 0.14]),
              3,
              "#e8a070",
            ),
        ) +
        wasp(374, 196, 40) +
        wasp(388, 292, -30) +
        wasp(80, 240, 70) +
        stroke("M402 392 486 414M70 150 14 82", 4, "#4a2010"),
    )
  );
};

export const TECHS = {
  "Social Image": { seed: 45, draw: featheredProfile },
  "Sharing Food": { seed: 46, draw: sharedHaunch },
  "Fruit Eating": { seed: 47, draw: openFig },
};
