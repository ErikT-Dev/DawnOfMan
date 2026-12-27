import { ground, stagAt, bison } from "../background.mjs";
import { person, openHand } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  COAL,
  CREAM,
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs } from "../shapes.mjs";

const elderAndYouth = () => {
  const elder = person({
    size: 1.3,
    skin: "#4a1e12",
    light: "#a4562c",
    mark: CREAM,
    pelt: "#8c2f18",
    hairColour: CREAM,
    hip: [168, 288],
    chest: [176, 182],
    head: [206, 116],
    arms: [
      [
        [236, 230],
        [274, 186],
      ],
      [
        [226, 252],
        [306, 236],
      ],
    ],
    legs: [
      [
        [262, 290],
        [256, 376],
        [290, 384],
      ],
      [
        [244, 300],
        [232, 380],
        [268, 388],
      ],
    ],
    skirt: 0.8,
  });
  const youth = person({
    size: 1.12,
    look: -1,
    skin: "#a4401e",
    light: "#e08a50",
    pelt: COAL,
    hair: "short",
    hip: [470, 326],
    chest: [454, 238],
    head: [424, 184],
    turn: 8,
    arms: [
      [
        [406, 276],
        [380, 226],
      ],
      [
        [416, 290],
        [376, 246],
      ],
    ],
    legs: [
      [
        [396, 344],
        [480, 380],
        [520, 382],
      ],
      [
        [406, 356],
        [500, 384],
        [540, 386],
      ],
    ],
    skirt: 0.7,
  });
  const staff =
    limb(
      [
        [288, 392, 11],
        [280, 230, 13],
        [274, 70, 14],
        [252, 44, 13],
        [234, 62, 9],
      ],
      COAL,
    ) + strokes([[268, 96, 14, -2]], 9, BLOOD);
  return (
    spray(200, 180, 230, 210, "#f0d8a0", 0.7) +
    `<g opacity=".7">${fineLines(stagAt(400, 60, 0.24, "#8a5426") + stagAt(460, 68, 0.18, "#8a5426") + bison(540, 60, 0.5, "#8a5426", "#4a2414", -1))}</g>` +
    hand(50, 80, 0.6, -10, "#93301b") +
    hand(556, 176, 0.56, 12, "#93301b") +
    pigment(
      ground(396, "#5a2a18") +
        fill(
          "M96 322 226 322 222 342 212 342 220 394 200 394 190 342 134 342 122 394 102 394 112 342 98 342Z",
          "#17100c",
        ) +
        elder.paint +
        fill(
          "M206 140C222 142 240 140 240 146 238 176 226 200 214 214 198 200 190 170 194 146Z",
          CREAM,
        ) +
        staff +
        limb(
          [
            [258, 196, 17],
            [276, 186, 19],
            [290, 190, 13],
          ],
          "#4a1e12",
        ) +
        youth.paint +
        fill("M306 352 384 352C382 376 366 388 344 388 324 388 308 376 306 352Z", "#17100c") +
        oval(345, 352, 39, 8, "#d87a34"),
    ) +
    fineLines(
      elder.lines +
        youth.lines +
        stroke("M206 152 210 196M218 150 218 192M228 150 226 178", 3, "#8a6a4c") +
        stroke("M316 366 326 374 336 366 346 374 356 366 366 374 374 366", 4, CREAM) +
        stroke("M336 338C330 326 342 320 336 306M354 338C348 326 360 320 354 306", 4, CREAM) +
        strokes(tufts(9, 50, 10, 394, 580, 12, 1, -14), 2.8, "#4a2a14"),
    )
  );
};

const equalChain = () => {
  const spots = [54, 152, 250, 348, 446, 544];
  const tones = ["#17100c", "#efe3c8"];
  const figure = (x, k) => {
    const skin = tones[k % 2];
    return (
      limbs(
        [
          [
            [x - 14, 268, 27],
            [x - 18, 316, 24],
            [x - 17, 354, 16],
            [x - 28, 360, 12],
          ],
          [
            [x + 14, 268, 27],
            [x + 18, 316, 24],
            [x + 17, 354, 16],
            [x + 28, 360, 12],
          ],
          [
            [x, 150, 20],
            [x, 180, 46],
            [x, 230, 40],
            [x, 264, 46],
          ],
        ],
        skin,
      ) +
      oval(x, 126, 21, 25, skin) +
      limbs(
        [
          [
            [x - 22, 176, 21],
            [x - 40, 212, 17],
            [x - 49, 242, 15],
          ],
          [
            [x + 22, 176, 21],
            [x + 40, 212, 17],
            [x + 49, 242, 15],
          ],
        ],
        skin,
      )
    );
  };
  const kilt = (x, k) =>
    fill(
      `M${x - 26} 244H${x + 26}L${x + 33} 300 ${x + 16} 292 ${x} 304 ${x - 16} 292 ${x - 33} 300Z`,
      k % 2 === 0 ? "#d8963a" : "#7a2414",
    );
  const cap = (x) =>
    fill(
      `M${x - 24} 130C${x - 30} 88 ${x + 30} 88 ${x + 24} 130 ${x + 12} 112 ${x - 12} 112 ${x - 24} 130Z`,
      "#5a1a0e",
    );
  return (
    spray(300, 230, 330, 170, "#e8b478", 0.75) +
    pigment(
      stroke("M10 62C160 54 420 68 590 58M10 386C160 380 420 392 590 384", 11, "#6a1c10") +
        spots.map(figure).join("") +
        spots.map(kilt).join("") +
        spots.map(cap).join(""),
    ) +
    fineLines(
      dots(
        Array.from({ length: 20 }, (unused, k) => [20 + k * 29.5, 34 + (k % 2) * 3]),
        6,
        CREAM,
      ) +
        spots
          .map((x, k) => {
            const mark = tones[(k + 1) % 2];
            return (
              dots(
                [
                  [x - 8, 124],
                  [x + 8, 124],
                ],
                3.2,
                mark,
              ) +
              stroke(`M${x - 6} 138H${x + 6}`, 3, mark) +
              stroke(
                `M${x - 15} 186 ${x} 198 ${x + 15} 186M${x - 14} 204 ${x} 216 ${x + 14} 204`,
                4.5,
                mark,
              ) +
              stroke(`M${x - 24} 318H${x - 12}M${x + 12} 318H${x + 24}`, 4, mark)
            );
          })
          .join("") +
        spots
          .slice(1)
          .map((x) => oval(x - 49, 244, 9, 9, BLOOD))
          .join(""),
    )
  );
};

const stayedClub = () => {
  const attacker = person({
    size: 1.24,
    skin: "#b8482a",
    light: "#e08a50",
    pelt: COAL,
    hair: "short",
    hip: [96, 276],
    chest: [112, 176],
    head: [142, 114],
    arms: [
      [
        [72, 118],
        [92, 48],
      ],
      [
        [66, 128],
        [104, 56],
      ],
    ],
    legs: [
      [
        [156, 316],
        [138, 380],
        [176, 388],
      ],
      [
        [62, 336],
        [28, 382],
        [62, 390],
      ],
    ],
  });
  const victim = person({
    size: 1.14,
    look: -1,
    skin: "#e0a848",
    light: "#f4d890",
    pelt: "#6a2414",
    mark: "#5a1f10",
    hip: [512, 330],
    chest: [482, 254],
    head: [446, 204],
    turn: -8,
    arms: [
      [
        [410, 300],
        [394, 262],
      ],
      [
        [424, 312],
        [386, 300],
      ],
    ],
    legs: [
      [
        [430, 330],
        [452, 384],
        [416, 390],
      ],
      [
        [446, 338],
        [480, 386],
        [440, 392],
      ],
    ],
  });
  const palm = openHand({
    at: [292, 214],
    size: 1.18,
    turn: 0,
    skin: CREAM,
    light: "#fffaf0",
    mark: BLOOD,
    flip: -1,
  });
  const club = limb(
    [
      [88, 70, 18],
      [132, 42, 26],
      [190, 30, 44],
      [226, 30, 50],
    ],
    "#d8a04c",
  );
  return (
    spray(450, 190, 260, 260, "#e8c07a", 0.75) +
    spray(110, 200, 200, 230, "#1a0f0a", 0.8) +
    `<g opacity=".7">${fineLines(bison(526, 60, 0.55, "#6a3018", "#2a140c", -1))}</g>` +
    hand(408, 80, 0.56, 8, "#93301b") +
    pigment(ground(398, "#2a1a12") + club + attacker.paint + palm.paint + victim.paint) +
    fineLines(
      attacker.lines +
        victim.lines +
        palm.lines +
        dots(
          [
            [196, 24],
            [212, 40],
            [226, 20],
            [180, 38],
          ],
          5,
          COAL,
        ) +
        stroke("M268 160Q292 176 320 158M266 140Q290 150 322 136", 4.5, "#8a5a3a") +
        stroke("M240 92 226 82M248 60 238 48M350 66 360 54M362 100 378 92", 6, CREAM) +
        strokes(tufts(9, 40, 10, 394, 580, 12, 1, -14), 2.8, "#a87a4a"),
    )
  );
};

export const TECHS = {
  "Elder Consult": { seed: 61, draw: elderAndYouth },
  Egalitarianism: { seed: 62, draw: equalChain },
  Morality: { seed: 63, draw: stayedClub },
};
