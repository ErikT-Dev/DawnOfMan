import { ground } from "../background.mjs";
import { painted, lined, openHand } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, CREAM, fineLines } from "../paint.mjs";
import { limb, placed, around } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const LAUGH = (x, y, s) =>
  oval(x, y, 7 * s, 9 * s, "#2a0806") + oval(x, y - 4 * s, 5 * s, 2.4 * s, CREAM);

const potOnTheNose = () => {
  const man = inPose("standing", {
    at: [168, 286],
    size: 0.84,
    skin: "#7a2414",
    light: "#e08a50",
    pelt: "#f4e8cc",
    hair: "bun",
    chest: [4, -80],
    head: [8, -146],
    turn: -62,
    arms: [
      [
        [-52, -84],
        [-96, -118],
      ],
      [
        [54, -72],
        [104, -92],
      ],
    ],
    legs: [
      [
        [-26, 62],
        [-34, 128],
        [-10, 136],
      ],
      [
        [30, 56],
        [26, 126],
        [54, 134],
      ],
    ],
  });
  const child = (x, y, look, skin, pelt) =>
    inPose("sitting", {
      at: [x, y],
      size: 0.66,
      look,
      skin,
      light: "#f0a468",
      pelt,
      hair: "short",
      arms: [
        [
          [40, -70],
          [66, -112],
        ],
        [
          [36, -36],
          [70, -62],
        ],
      ],
    });
  const children = [
    child(544, 200, -1, "#8c2a17", "#1f6a70"),
    child(522, 344, -1, "#7a2414", "#c2401c"),
  ];
  const dog = [
    [
      [-38, 0, 34],
      [0, -10, 36],
      [34, 0, 34],
    ],
    [
      [38, 2, 26],
      [58, 24, 26],
    ],
    [
      [58, 26, 24],
      [84, 30, 12],
    ],
    [
      [-34, -6, 15],
      [-44, -44, 9],
    ],
    [
      [-18, -10, 15],
      [-14, -50, 9],
    ],
    [
      [20, -8, 14],
      [14, -48, 9],
    ],
    [
      [36, -6, 14],
      [44, -44, 9],
    ],
    [
      [-48, 4, 12],
      [-72, 24, 6],
    ],
    [
      [50, 34, 12],
      [40, 52, 8],
    ],
  ];
  return (
    spray(210, 160, 260, 180, "#fbecc0", 0.75) +
    pigment(
      man.paint +
        placed(
          201,
          133,
          1.08,
          5,
          inked(
            "M-22 0C-56-16-62-54-30-72L-34-88H34L30-72C62-54 56-16 22 0Z",
            "#c2401c",
            spray(-20, -46, 26, 30, "#f0a050", 0.8),
            7,
          ) + stroke("M-44-40-30-52-16-40 0-52 16-40 30-52 44-40", 6, "#f4e8cc"),
        ) +
        painted(children) +
        placed(372, 330, 0.95, 0, rimmedLimbs(dog, "#f4e8cc", COAL, 9)) +
        ground(400, "#5a2814"),
    ) +
    fineLines(
      man.lines +
        lined(children) +
        LAUGH(544 - 28, 200 - 71, 0.8) +
        LAUGH(522 - 28, 344 - 71, 0.8) +
        dots([[431, 352]], 4, COAL) +
        oval(456, 361, 6, 5, COAL) +
        stroke(
          "M318 252C340 236 372 232 396 244M424 262 436 276M282 74C296 86 298 108 286 122M122 74C108 86 108 106 118 120M470 110 456 96M464 130 446 126M452 252 438 240M446 270 428 268",
          5,
          "#7a2414",
        ),
    )
  );
};

const chasedByABird = () => {
  const hunter = inPose("running", {
    at: [212, 250],
    size: 1.08,
    look: -1,
    skin: COAL,
    light: "#8a4a2a",
    pelt: "#e8b040",
    hair: "long",
    turn: -6,
    arms: [
      [
        [64, -104],
        [92, -158],
      ],
      [
        [-34, -92],
        [-52, -146],
      ],
    ],
  });
  const mocker = (x, y, look, skin, pelt) =>
    inPose("sitting", {
      at: [x, y],
      size: 0.62,
      look,
      skin,
      light: "#f8c890",
      pelt,
      hair: "bun",
      chest: [24, -64],
      head: [54, -108],
      turn: 20,
      arms: [
        [
          [40, -24],
          [30, -6],
        ],
        [
          [34, -26],
          [44, -2],
        ],
      ],
    });
  const mockers = [
    mocker(410, 338, 1, "#e8a060", "#17100c"),
    mocker(566, 338, -1, "#e8a060", "#f4e8cc"),
  ];
  const bird =
    "M-34 2C-20-22 8-26 20-14 24-28 44-28 46-14L62-8 46-3C42 18 12 28-10 18L-46 24-34 10-52 4Z";
  return (
    spray(260, 180, 320, 200, "#e08a50", 0.55) +
    pigment(
      hunter.paint +
        placed(
          398,
          116,
          1,
          6,
          inked(bird, "#f8c840", spray(0, 10, 30, 14, "#fff0c0", 0.8), 6),
          -1,
        ) +
        painted(mockers) +
        limb(
          [
            [30, 392, 8],
            [250, 376, 8],
          ],
          "#e8b050",
        ) +
        fill("M30 380-14 396 32 402Z", "#f4e8cc") +
        ground(404, "#f0dcb0"),
    ) +
    fineLines(
      hunter.lines +
        lined(mockers) +
        dots([[364, 104]], 5, COAL) +
        stroke(
          "M388 128C402 146 424 142 434 122M326 92 304 82M322 118H296M330 142 310 154M470 100 500 92M474 122H508M468 142 498 152",
          6,
          "#f8e0b0",
        ) +
        LAUGH(410 + 42, 338 - 50, 0.7) +
        LAUGH(566 - 42, 338 - 50, 0.7) +
        [
          [64, 60],
          [40, 96],
          [186, 44],
        ]
          .map(([x, y]) =>
            fill(
              `M${x} ${y - 16}C${x + 14} ${y + 8} ${x - 14} ${y + 8} ${x} ${y - 16}Z`,
              "#a8dcd8",
            ),
          )
          .join("") +
        stroke("M462 226 456 208M486 222V202M510 226 518 208", 6, "#f8c840"),
    )
  );
};

const tossedChild = () => {
  const child = inPose("front", {
    at: [300, 200],
    size: 1,
    skin: "#6a2414",
    light: "#c86a34",
    pelt: "#c2401c",
    hair: "short",
    arms: [
      [
        [-52, -98],
        [-96, -134],
      ],
      [
        [52, -98],
        [96, -134],
      ],
    ],
    legs: [
      [
        [-54, 22],
        [-92, 66],
        [-112, 70],
      ],
      [
        [54, 22],
        [92, 66],
        [112, 70],
      ],
    ],
  });
  const hands = [
    openHand({ at: [140, 384], size: 1.05, turn: 16, flip: -1, skin: "#a4461e", light: "#e8925c" }),
    openHand({ at: [460, 384], size: 1.05, turn: -16, skin: "#a4461e", light: "#e8925c" }),
  ];
  const star = ([x, y, r]) =>
    fill(
      `M${around(10, x, y, 1, 1, -Math.PI / 2, Math.PI * 1.5)
        .map((unused, k) => {
          const angle = -Math.PI / 2 + (k * Math.PI) / 5;
          const reach = k % 2 ? r * 0.45 : r;
          return `${x + Math.cos(angle) * reach} ${y + Math.sin(angle) * reach}`;
        })
        .join("L")}Z`,
      "#f8d878",
    );
  return (
    spray(300, 140, 290, 210, "#f0a840", 0.85) +
    spray(300, 130, 150, 120, "#fff0c0", 0.7) +
    pigment(
      oval(300, 176, 186, 172, "#f0b840") +
        spray(300, 160, 180, 160, "#fff0b0", 0.8) +
        painted(hands) +
        child.paint +
        [
          [70, 70, 24],
          [534, 70, 24],
          [40, 160, 17],
          [562, 160, 17],
          [120, 28, 15],
          [484, 28, 15],
        ]
          .map(star)
          .join(""),
    ) +
    fineLines(
      lined(hands) +
        child.lines +
        fill("M287 64C295 69 305 69 313 64 311 82 289 82 287 64Z", "#e0482c") +
        stroke("M262 312 256 336M300 306V338M338 312 344 336", 7, "#a4281a"),
    )
  );
};

export const TECHS = {
  Amusement: { seed: 214, draw: potOnTheNose },
  "Sense of Humor": { seed: 215, draw: chasedByABird },
  Joy: { seed: 216, draw: tossedChild },
};
