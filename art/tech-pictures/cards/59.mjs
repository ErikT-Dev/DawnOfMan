import { ground } from "../background.mjs";
import { painted, person } from "../figures.mjs";
import { dots, fill, fineLines, hand, pigment, shaded, spray, stroke } from "../paint.mjs";
import { BLOOD, CLAY, COAL, HIDE } from "../palette.mjs";
import { farHerd, patch } from "../patches.mjs";
import { around, limbs, placed, within } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const bentBackwards = () => {
  const dancer = person({
    size: 1.04,
    skin: "#17100c",
    light: "#8c4a24",
    pelt: "#a4341a",
    mark: "#f8f0dc",
    look: 1,
    turn: -72,
    hair: "long",
    hip: [352, 222],
    chest: [276, 160],
    head: [204, 142],
    arms: [
      [
        [300, 92],
        [350, 44],
      ],
      [
        [214, 224],
        [152, 262],
      ],
    ],
    legs: [
      [
        [376, 306],
        [318, 368],
        [346, 380],
      ],
      [
        [422, 286],
        [404, 366],
        [436, 378],
      ],
    ],
  });
  return (
    spray(280, 190, 290, 200, "#d8a878", 0.6) +
    hand(548, 330, 0.56, 10, BLOOD) +
    farHerd([
      ["bison", 60, 60, 0.5],
      ["bison", 96, 110, 0.38],
    ]) +
    pigment(
      ground(384, "#8c2a17") +
        dancer.paint +
        fish(506, 90, 0.9, -28, "#c2562f") +
        fish(424, 128, 0.7, -20, "#c2562f") +
        fish(544, 184, 0.75, -48, "#c2562f") +
        fish(70, 320, 0.8, 14, "#c2562f"),
    ) +
    fineLines(
      dancer.lines +
        stroke(
          "M226 106C228 84 222 64 206 48M230 108C240 90 240 76 236 58M222 106C212 92 196 82 176 78",
          8,
          "#a4341a",
        ) +
        dots(
          [
            [196, 34],
            [234, 40],
            [160, 82],
            [178, 52],
            [144, 100],
          ],
          6,
          "#a4341a",
        ) +
        around(18, 300, 210, 236, 176, Math.PI * 1.45, Math.PI * 2.1)
          .map(([x, y], k) => dots([[x, y]], k % 2 ? 4 : 7, k % 2 ? "#8c2a17" : "#c98a2e"))
          .join("") +
        dots(
          [
            [60, 300],
            [90, 330],
            [520, 270],
            [550, 300],
            [500, 320],
          ],
          6,
          "#c98a2e",
        ),
    )
  );
};

const birdMaskDancers = () => {
  const dancers = [120, 300, 480].map((x, k) => {
    const pelt = ["#e8b040", "#f4e8cc", "#e8b040"][k];
    const figure = person({
      size: 0.9,
      skin: "#17100c",
      light: "#7a3a1c",
      pelt,
      mark: "#f4e8cc",
      look: 1,
      hair: "short",
      hip: [x - 14, 236],
      chest: [x - 4, 166],
      head: [x + 10, 112],
      arms: [
        [
          [x + 44, 192],
          [x + 74, 150],
        ],
        [
          [x - 48, 178],
          [x - 66, 226],
        ],
      ],
      legs: [
        [
          [x + 42, 250],
          [x + 34, 312],
          [x + 58, 306],
        ],
        [
          [x - 14, 302],
          [x - 36, 364],
          [x - 10, 372],
        ],
      ],
    });
    const mask = placed(
      x + 10,
      104,
      0.92,
      0,
      limbs(
        [
          [
            [-16, -26, 12],
            [-44, -52, 14],
            [-58, -78, 5],
          ],
          [
            [-8, -32, 12],
            [-20, -66, 14],
            [-22, -96, 5],
          ],
          [
            [4, -32, 12],
            [10, -66, 14],
            [18, -92, 5],
          ],
        ],
        "#f4e8cc",
      ) +
        patch(
          "M-31 4C-32-40 26-44 33-9L33 23C9 38-28 36-31 4Z",
          "#f4e8cc",
          spray(-26, 26, 34, 26, CLAY, 0.8),
        ) +
        patch("M30-12 97 13 32 23Z", "#e8a030", spray(50, 24, 44, 12, HIDE, 0.9)),
    );
    const bells = dots(
      [
        [x + 28, 300],
        [x + 40, 304],
        [x - 44, 350],
        [x - 32, 354],
      ],
      8,
      "#e8b040",
    );
    return { paint: figure.paint + mask + bells, lines: figure.lines, x };
  });
  return (
    spray(300, 330, 320, 130, "#f0a040", 0.85) +
    spray(300, 140, 310, 140, "#c86a30", 0.7) +
    pigment(ground(392, "#17100c") + painted(dancers)) +
    `<g>${fineLines(dancers.map(({ lines, x }) => within(`<path d="M0 140H600V420H0Z" fill="#000"/>`, lines) + dots([[x + 18, 98]], 8, COAL) + stroke(`M${x - 8} 118 ${x + 4} 124M${x - 12} 102 ${x - 2} 106`, 5, "#a4281a")).join(""))}</g>`
  );
};

const leapAndWhirl = () => {
  const man = person({
    size: 0.96,
    skin: "#17100c",
    light: "#6a3418",
    pelt: "#f4e4c0",
    look: 1,
    hair: "short",
    hip: [146, 176],
    chest: [164, 104],
    head: [184, 48],
    arms: [
      [
        [222, 78],
        [262, 34],
      ],
      [
        [106, 86],
        [70, 36],
      ],
    ],
    legs: [
      [
        [212, 194],
        [262, 226],
        [280, 210],
      ],
      [
        [92, 216],
        [42, 242],
        [24, 224],
      ],
    ],
  });
  const woman = person({
    size: 0.96,
    skin: "#7a2414",
    light: "#e08a50",
    pelt: "#e8b050",
    look: -1,
    hair: "bun",
    hip: [424, 238],
    chest: [424, 164],
    head: [410, 106],
    arms: [
      [
        [362, 140],
        [322, 96],
      ],
      [
        [486, 142],
        [534, 104],
      ],
    ],
    legs: [
      [
        [404, 312],
        [392, 374],
        [368, 382],
      ],
      [
        [446, 312],
        [456, 374],
        [482, 382],
      ],
    ],
  });
  return (
    spray(300, 200, 310, 210, "#fbd8a0", 0.8) +
    pigment(
      ground(394, "#5a1c10") +
        man.paint +
        limbs(
          [
            [
              [404, 90, 24],
              [456, 70, 24],
              [512, 84, 20],
              [566, 60, 6],
            ],
            [
              [408, 104, 20],
              [462, 104, 18],
              [514, 124, 5],
            ],
          ],
          "#17100c",
        ) +
        woman.paint +
        shaded(
          fill(
            "M396 222H452C470 262 520 296 556 306 520 344 470 346 424 344 376 346 330 340 296 312 340 296 380 262 396 222Z",
            "#e8b050",
            `stroke="#7a2414" stroke-width="6"`,
          ),
          spray(424, 340, 140, 40, "#a4461c", 0.75),
        ),
    ) +
    fineLines(
      man.lines +
        woman.lines +
        stroke(
          "M410 246C400 280 370 310 340 322M424 246V336M440 246C450 280 480 310 512 320",
          6,
          "#7a2414",
        ) +
        stroke("M330 366C380 384 470 384 520 364M310 346C290 338 280 330 274 320", 7, "#a4281a") +
        stroke("M110 300V330M150 290V326M190 296V328", 8, "#a4281a"),
    )
  );
};

export const TECHS = {
  Trance: { seed: 172, draw: bentBackwards },
  "Dance Rituals": { seed: 173, draw: birdMaskDancers },
  Dance: { seed: 174, draw: leapAndWhirl },
};
