import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import {
  BLOOD,
  BONE,
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, farHerd, grass, patch } from "../patches.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const tumblingHatchets = () => {
  const plume = (x, turn, colour) =>
    placed(x, 146, 1, turn, fill("M0-6C-18 14-16 48 0 78 14 48 16 14 0-6Z", colour));
  const hatchet = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      plume(-2, 26, CHALK) +
        plume(4, -18, RED_OCHRE) +
        limb(
          [
            [0, 152, 22],
            [4, 40, 20],
            [0, -84, 24],
          ],
          BRIGHT,
        ) +
        patch(
          "M-34-84C0-88 36-96 76-122 104-74 104-20 72 26 38-6 0-22-34-26Z",
          "#a89a88",
          spray(92, -50, 44, 90, CHALK, 0.98) + spray(-24, -50, 50, 50, SOOT, 0.7),
        ) +
        limbs(
          [
            [
              [-18, -90, 10],
              [22, -18, 10],
            ],
            [
              [-18, -20, 10],
              [22, -92, 10],
            ],
          ],
          RED_OCHRE,
        ),
    );
  return (
    spray(280, 200, 300, 200, "#b8864e", 0.6) +
    hand(48, 56, 0.56, -10, OCHRE) +
    farHerd(
      [
        ["bison", 96, 356, 0.5],
        ["bison", 176, 372, 0.4],
      ],
      CLAY,
      0.5,
    ) +
    pigment(
      grass(5, 402, SOOT) +
        patch(
          "M506 40C530 28 570 30 592 42L598 420H500Z",
          HIDE,
          spray(520, 200, 30, 220, CLAY, 0.8) + spray(600, 220, 40, 240, COAL, 0.8),
        ) +
        oval(548, 128, 40, 46, CHALK) +
        oval(548, 128, 26, 30, BLOOD) +
        oval(548, 128, 11, 13, CHALK) +
        `<g opacity=".8">${hatchet(92, 236, 0.5, -96) + hatchet(172, 92, 0.58, -38)}</g>` +
        hatchet(334, 196, 1.12, 38),
    ) +
    fineLines(
      stroke(
        "M534 210C528 260 540 300 532 380M560 200C566 250 556 320 566 396M584 90C580 150 588 210 584 260",
        5,
        COAL,
      ) +
        stroke(
          "M58 168C66 142 82 120 104 102M78 178C84 158 96 142 110 130M236 48C262 40 286 40 312 46M244 68C262 62 280 62 298 66",
          6,
          CREAM,
        ) +
        stroke("M440 84 476 96M452 62 482 76", 6, RUST) +
        dots(
          [
            [250, 380],
            [276, 386],
            [302, 380],
            [328, 386],
            [354, 380],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const woodcutter = () => {
  const cutter = person({
    size: 0.98,
    skin: "#7a2614",
    light: "#d8784a",
    pelt: "#17100c",
    hair: "long",
    hip: [168, 244],
    chest: [180, 156],
    head: [200, 96],
    arms: [
      [
        [230, 196],
        [282, 190],
      ],
      [
        [222, 178],
        [262, 206],
      ],
    ],
    legs: [
      [
        [118, 306],
        [82, 368],
        [108, 382],
      ],
      [
        [226, 296],
        [214, 370],
        [250, 382],
      ],
    ],
  });
  return (
    spray(280, 200, 320, 200, "#f8e4a8", 0.6) +
    hand(50, 60, 0.58, -10, "#8c2a17") +
    farHerd([
      ["stag", 86, 176, 0.24],
      ["stag", 40, 200, 0.18],
    ]) +
    pigment(
      ground(392, "#6a3414") +
        shaded(
          fill(
            "M398-10H560C552 80 548 130 550 190L548 236C552 290 566 350 590 398H372C398 350 408 300 408 262L496 224 404 186C410 120 408 60 398-10Z",
            "#4a1e10",
          ),
          spray(430, 90, 40, 120, "#a45a2c", 0.8) + spray(440, 340, 40, 70, "#a45a2c", 0.7),
        ) +
        fill("M404 186 498 224 408 262Z", "#fbe0a0") +
        limb(
          [
            [222, 214, 14],
            [300, 196, 15],
            [408, 176, 14],
          ],
          "#d88a2c",
        ) +
        shaded(
          fill(
            "M350 140 426 132C434 176 448 208 472 236 430 256 380 256 344 238 362 208 362 176 350 140Z",
            "#a89a88",
          ),
          spray(420, 240, 60, 34, CHALK, 0.95) + spray(366, 170, 40, 50, SOOT, 0.7),
        ) +
        limbs(
          [
            [
              [376, 194, 9],
              [410, 160, 9],
            ],
            [
              [374, 164, 9],
              [412, 196, 9],
            ],
          ],
          CREAM,
        ) +
        cutter.paint +
        fill("M20 386 26 344H78L88 386Z", "#4a1e10") +
        oval(52, 344, 27, 9, "#fbe0a0"),
    ) +
    fineLines(
      cutter.lines +
        stroke(
          "M520 20C512 90 520 130 516 180M480 10C472 60 480 110 474 150M534 270C530 320 540 350 552 384M480 290C470 330 470 350 462 384M430 300 420 380",
          5,
          "#1c0a06",
        ) +
        stroke("M420 200 460 214M420 246 460 234", 4, "#a4622c") +
        [
          [346, 270, 20],
          [322, 300, -30],
          [360, 318, 60],
          [300, 266, 80],
          [336, 346, 10],
          [374, 286, -50],
        ]
          .map(([x, y, turn]) => placed(x, y, 1, turn, fill("M-13-5 10-8 14 5-9 8Z", "#a4441e")))
          .join("") +
        stroke("M270 60C320 70 350 96 368 130M286 38C340 50 376 74 392 100", 5, "#8c2a17"),
    )
  );
};

const ballClub = () => {
  const spikes = around(9, 420, 100, 88, 88, 0.2).map(([x, y]) => {
    const [dx, dy] = [(x - 420) / 88, (y - 100) / 88];
    return [
      [420 + dx * 44, 100 + dy * 44, 34],
      [420 + dx * 70, 100 + dy * 70, 18],
      [x + dx * 8, y + dy * 8, 4],
    ];
  });
  const club = [
    [
      [96, 392, 40],
      [220, 282, 38],
      [350, 164, 56],
    ],
    [
      [416, 104, 116],
      [424, 96, 116],
    ],
  ];
  const quill = (x, y, turn, colour) =>
    placed(x, y, 1, turn, fill("M0 0C-15 20-13 50 0 76 13 50 15 20 0 0Z", colour));
  return (
    spray(280, 210, 310, 200, "#e8b880", 0.55) +
    hand(546, 212, 0.58, 10, BLOOD) +
    farHerd([
      ["stag", 58, 60, 0.24],
      ["stag", 112, 46, 0.18],
    ]) +
    pigment(
      shaded(
        oval(262, 212, 186, 180, BONE),
        spray(200, 130, 170, 130, CHALK, 0.95) + spray(300, 400, 220, 90, HIDE, 0.8),
      ) +
        `<ellipse cx="262" cy="212" rx="136" ry="130" fill="none" stroke="${RED_OCHRE}" stroke-width="24"/>` +
        limbs(spikes, CHALK) +
        quill(70, 330, 34, RED_OCHRE) +
        quill(100, 338, 12, CHALK) +
        quill(128, 330, -12, COAL) +
        bulk(club, COAL, { light: EARTH, shade: COAL }) +
        quill(480, 306, 0, BLOOD) +
        quill(512, 300, 0, CHALK) +
        quill(544, 306, 0, BLOOD) +
        quill(576, 300, 0, COAL),
    ) +
    fineLines(
      dots([...around(8, 420, 100, 34, 34), [420, 100]], 6.4, STRAW) +
        bandsOn(
          [
            [142, 352, 0.9, 24],
            [156, 340, 0.9, 24],
            [170, 328, 0.9, 24],
            [258, 248, 0.86, 22],
            [272, 235, 0.86, 22],
          ],
          8,
          OCHRE,
        ) +
        stroke("M116 116 168 142 176 188 150 226M168 142 212 128M176 188 210 204", 6, SOOT) +
        stroke("M482 372H580", 5, SOOT) +
        dots(
          [
            [262, 70],
            [220, 78],
            [180, 98],
            [344, 350],
            [304, 364],
            [262, 368],
          ],
          6,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  Tomahawk: { seed: 136, draw: tumblingHatchets },
  Axe: { seed: 137, draw: woodcutter },
  Warclub: { seed: 138, draw: ballClub },
};
