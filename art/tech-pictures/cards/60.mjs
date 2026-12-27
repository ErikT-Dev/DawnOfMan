import { ground } from "../background.mjs";
import { hut } from "../camp_parts.mjs";
import { lined, painted, person } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { fill, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import { BLOOD, COAL, SOOT } from "../palette.mjs";
import { farHerd } from "../patches.mjs";
import { limb, limbs, placed, shape } from "../shapes.mjs";
import { STANDING, posed } from "../small_parts.mjs";

const bearPawBanner = () => {
  const bearer = (x, look, skin, pelt) =>
    person({
      size: 0.86,
      skin,
      light: "#c86a34",
      pelt,
      look,
      hair: look > 0 ? "long" : "bun",
      mark: "#f4e8cc",
      hip: [x, 256],
      chest: [x + 6 * look, 186],
      head: [x + 20 * look, 130],
      arms: [
        [
          [x + 44 * look, 196],
          [x + 78 * look, 164],
        ],
        [
          [x + 46 * look, 222],
          [x + 84 * look, 214],
        ],
      ],
      legs: [
        [
          [x - 16, 314],
          [x - 20, 372],
          [x + 2, 380],
        ],
        [
          [x + 16, 314],
          [x + 18, 372],
          [x + 38, 380],
        ],
      ],
    });
  const people = [bearer(72, 1, "#17100c", "#e8b040"), bearer(528, -1, "#17100c", "#f0dcb0")];
  const toe = (x, y, turn) =>
    placed(x, y, 1, turn, oval(0, 0, 15, 21, "#17100c") + fill("M-8-26 0-60 8-26Z", "#17100c"));
  return (
    spray(300, 190, 310, 200, "#d8803c", 0.75) +
    pigment(
      limbs(
        [
          [
            [146, 34, 14],
            [140, 400, 16],
          ],
          [
            [454, 34, 14],
            [460, 400, 16],
          ],
          [
            [120, 44, 14],
            [300, 36, 14],
            [480, 44, 14],
          ],
        ],
        "#e8b050",
      ) +
        shaded(
          fill(
            "M158 64C240 76 360 76 442 64 434 140 436 220 448 300L416 336 392 312 360 352 328 322 300 366 272 322 240 352 208 312 184 336 152 300C164 220 166 140 158 64Z",
            "#f4e8cc",
            `stroke="#17100c" stroke-width="6"`,
          ),
          spray(170, 200, 50, 170, "#b07c44", 0.7) + spray(430, 200, 50, 170, "#b07c44", 0.7),
        ) +
        fill(
          shape([
            [300, 178],
            [352, 192],
            [374, 238],
            [354, 276],
            [300, 262],
            [246, 276],
            [226, 238],
            [248, 192],
          ]),
          "#17100c",
        ) +
        toe(224, 178, -30) +
        toe(260, 150, -13) +
        toe(300, 142, 0) +
        toe(340, 150, 13) +
        toe(376, 178, 30) +
        painted(people),
    ) +
    fineLines(
      lined(people) +
        strokes(
          [176, 220, 264, 336, 380, 424].map((x) => [x, 38, 0, 34]),
          6,
          "#f4e8cc",
        ) +
        stroke("M184 286 200 300 216 286 232 300M368 300 384 286 400 300 416 286", 6, "#a4281a"),
    )
  );
};

const peoplePyramid = () => {
  const figure = (x, y, skin, pelt, arms) => {
    const at = (dx, dy, width) => [x + dx * 1.2, y + dy * 1.2, width * 1.2];
    return (
      limbs(
        [
          [at(-4, 4, 17), at(-14, 26, 13), at(-17, 54, 9)],
          [at(4, 4, 17), at(14, 26, 13), at(17, 54, 9)],
          [at(0, 6, 25), at(0, -30, 30)],
          [at(0, -32, 11), at(0, -48, 11)],
          ...arms.map((points) => [
            at(Math.sign(points[0][0]) * 11, -32, 11),
            ...points.map(([dx, dy]) => at(dx, dy, 9)),
          ]),
        ],
        skin,
      ) +
      limb([at(0, -4, 25), at(0, 14, 34)], pelt) +
      placed(
        x,
        y - 58 * 1.2,
        1.2,
        0,
        oval(0, 0, 11.5, 13, skin) + fill("M-14 8C-20-20 20-20 14 8L9-4H-9Z", COAL),
      )
    );
  };
  const hold = [
    [
      [-26, -44],
      [-20, -62],
    ],
    [
      [26, -44],
      [20, -62],
    ],
  ];
  const raised = [
    [
      [-24, -40],
      [-42, -58],
    ],
    [
      [24, -40],
      [42, -58],
    ],
  ];
  const spread = [
    [
      [-27, -26],
      [-44, -30],
    ],
    [
      [27, -26],
      [44, -30],
    ],
  ];
  return (
    spray(300, 210, 250, 220, "#d8a878", 0.8) +
    hand(48, 60, 0.56, -10, BLOOD) +
    hand(552, 60, 0.56, 10, BLOOD) +
    farHerd([
      ["stag", 60, 200, 0.26],
      ["stag", 540, 200, 0.26, -1],
    ]) +
    pigment(
      ground(396, "#5a2814") +
        [150, 250, 350, 450]
          .map((x, k) => figure(x, 330, COAL, k % 2 ? "#d8a04c" : "#a4341a", hold))
          .join("") +
        [200, 300, 400].map((x) => figure(x, 241, "#8c2a17", "#f8f0dc", hold)).join("") +
        [250, 350].map((x) => figure(x, 164, "#b8743e", "#17100c", spread)).join("") +
        figure(300, 98, COAL, "#a4341a", raised) +
        limb(
          [
            [306, 20, 7],
            [314, 8, 11],
            [326, -4, 6],
          ],
          "#a4341a",
        ),
    )
  );
};

const longCamp = () => {
  const crowd = Array.from({ length: 13 }, (unused, k) =>
    posed({
      at: [32 + k * 45, 292 + (k % 2) * 6],
      size: k % 5 === 3 ? 0.78 : 1.12,
      ...STANDING,
      look: k < 6 ? 1 : -1,
      skin: ["#17100c", "#7a2414", "#17100c", "#5a2410"][k % 4],
      pelt: ["#a4341a", "#f8f0dc", "#7c3a1c"][k % 3],
      hair: k % 6 === 5 ? "#f8f0dc" : COAL,
      arms: [
        [
          [14, -18],
          [24, -12],
        ],
        [
          [-14, -18],
          [-22, -12],
        ],
      ],
    }),
  );
  const dog = (x, y, look) =>
    placed(
      x,
      y,
      0.9,
      0,
      limbs(
        [
          [
            [-26, 0, 17],
            [16, -2, 18],
          ],
          [
            [16, -6, 13],
            [28, -18, 13],
            [42, -13, 7],
          ],
          [
            [-24, 2, 8],
            [-28, 24, 5],
          ],
          [
            [-16, 4, 8],
            [-14, 24, 5],
          ],
          [
            [12, 4, 8],
            [10, 24, 5],
          ],
          [
            [20, 2, 8],
            [22, 24, 5],
          ],
          [
            [-32, -4, 6],
            [-46, -20, 4],
          ],
        ],
        "#17100c",
      ),
      look,
    );
  return (
    spray(300, 330, 330, 110, "#c2562f", 0.75) +
    pigment(
      [
        [60, 1.7],
        [180, 2.1],
        [308, 2.3],
        [436, 2.1],
        [548, 1.7],
      ]
        .map(([x, size]) => hut(x, 190, size, "#7a2f16", "#d87a3c"))
        .join("") +
        limb(
          [
            [-10, 344, 14],
            [300, 338, 14],
            [610, 344, 14],
          ],
          SOOT,
        ) +
        crowd.join("") +
        [70, 190, 310, 430, 545]
          .map(
            (x) =>
              limb(
                [
                  [x - 26, 394, 10],
                  [x + 26, 388, 10],
                ],
                "#3a180e",
              ) +
              limb(
                [
                  [x - 26, 388, 10],
                  [x + 26, 394, 10],
                ],
                "#3a180e",
              ) +
              blaze(x, 388, 0.42),
          )
          .join("") +
        dog(130, 368, 1) +
        dog(374, 368, -1),
    )
  );
};

export const TECHS = {
  "Tribal Identity": { seed: 175, draw: bearPawBanner },
  Hierarchy: { seed: 176, draw: peoplePyramid },
  Tribe: { seed: 177, draw: longCamp },
};
