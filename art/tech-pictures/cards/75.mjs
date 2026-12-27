import { ground } from "../background.mjs";
import { face, painted, lined, openHand } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, within, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed } from "../small_parts.mjs";

const rainOfBlessing = () => {
  const skin = "#f0c890";
  const hands = [
    openHand({
      at: [196, 92],
      size: 1,
      turn: 172,
      flip: -1,
      skin,
      light: "#fff0d0",
      mark: "#8c2a17",
    }),
    openHand({ at: [404, 92], size: 1, turn: -172, skin, light: "#fff0d0", mark: "#8c2a17" }),
  ];
  const bowed = (x, look, colour, cloak) => ({
    x,
    cloak,
    ...face({
      at: [x, 338],
      size: 1.05,
      look,
      turn: 42 * look,
      skin: colour,
      light: "#e08a50",
      hair: "bun",
    }),
  });
  const heads = [
    bowed(118, 1, "#7a2414", "#17100c"),
    bowed(300, 1, "#17100c", "#c2401c"),
    bowed(482, -1, "#7a2414", "#17100c"),
  ];
  const drops = Array.from({ length: 39 }, (unused, k) => [
    66 + (k % 13) * 39 + (Math.floor(k / 13) % 2) * 18,
    236 + Math.floor(k / 13) * 27 + ((k * 7) % 5) * 3,
  ]);
  return (
    spray(300, 170, 300, 190, "#5a2414", 0.75) +
    spray(300, 130, 150, 120, "#f8d890", 0.75) +
    pigment(
      heads
        .map(({ x, cloak }) =>
          inked(
            `M${x - 84} 420C${x - 84} 366 ${x - 40} 338 ${x} 338S${x + 84} 366 ${x + 84} 420Z`,
            cloak,
            spray(x, 360, 50, 30, "#e8a050", 0.4),
            5,
          ),
        )
        .join("") +
        painted(heads) +
        painted(hands),
    ) +
    fineLines(
      lined(heads) +
        lined(hands) +
        dots(drops, 7, "#f8e070") +
        dots(
          drops.filter((unused, k) => k % 3 === 0),
          7,
          "#fff8e8",
        ) +
        stroke("M300 30V74M264 40 276 80M336 40 324 80", 6, "#f8e070"),
    )
  );
};

const ramOnTheSlab = () => {
  const curls = around(18, 312, 200, 132, 58);
  const flowers = [
    [196, 232],
    [214, 214],
    [226, 192],
    [230, 168],
    [184, 246],
    [206, 252],
  ];
  const priest = face({
    at: [512, 118],
    size: 1,
    look: -1,
    skin: "#7a2414",
    light: "#e08a50",
    hair: "short",
  });
  return (
    spray(270, 190, 290, 180, "#d8803c", 0.8) +
    pigment(
      inked(
        "M400 420C420 300 430 190 470 150 480 60 548 52 566 120 600 180 606 300 614 420Z",
        "#8c2a17",
        spray(520, 260, 50, 120, "#d8602c", 0.7),
        7,
      ) +
        oval(516, 116, 34, 42, "#17100c") +
        priest.paint +
        rimmedLimbs(
          [
            [
              [238, 246, 26],
              [196, 282, 20],
              [246, 290, 15],
            ],
            [
              [386, 240, 30],
              [430, 280, 20],
              [378, 292, 15],
            ],
          ],
          "#17100c",
          "#f4ecdc",
          5,
        ) +
        curls.map(([x, y]) => oval(x, y, 29, 27, COAL)).join("") +
        curls.map(([x, y]) => oval(x, y, 23, 21, "#f8f0dc")).join("") +
        oval(312, 200, 124, 54, "#f8f0dc") +
        spray(330, 240, 120, 40, "#b09878", 0.8) +
        rimmedLimbs(
          [
            [
              [222, 190, 62],
              [176, 146, 48],
              [150, 142, 46],
            ],
          ],
          "#f8f0dc",
          COAL,
          10,
        ) +
        rimmed(
          [
            [160, 134, 46],
            [128, 160, 34],
            [100, 180, 24],
          ],
          "#3a2018",
          COAL,
          6,
        ) +
        rimmed(
          [
            [166, 108, 28],
            [214, 82, 26],
            [246, 118, 23],
            [226, 158, 18],
            [190, 154, 12],
            [186, 132, 7],
          ],
          "#e8b050",
          COAL,
          7,
        ) +
        flowers
          .map(
            ([x, y], k) =>
              around(6, x, y, 11, 11)
                .map(([px, py]) => oval(px, py, 8, 8, k % 2 ? "#f0b030" : "#c2281c"))
                .join("") + oval(x, y, 6, 6, "#fff8e8"),
          )
          .join("") +
        rimmed(
          [
            [474, 226, 38],
            [430, 180, 30],
            [412, 130, 22],
          ],
          "#7a2414",
          COAL,
          8,
        ) +
        inked("M396 128 424 130 412 40 402 24 394 44Z", "#d8d4cc", "", 5) +
        inked("M52 292H454L440 346H66Z", "#8a8078", spray(180, 306, 170, 24, "#e0d8cc", 0.8), 8) +
        inked("M96 346H160V412H96ZM346 346H410V412H346Z", "#6a6058", "", 7) +
        inked("M200 366H300C298 392 280 404 250 404S202 392 200 366Z", "#c86a34", "", 6) +
        oval(250, 366, 48, 11, "#8c1410"),
    ) +
    fineLines(
      priest.lines +
        oval(136, 150, 6, 5, "#f8e070") +
        dots([[135, 150]], 2.6, COAL) +
        stroke("M178 102 184 118M206 88 208 106M232 100 222 114M240 132 224 132", 4, "#8c4a1c") +
        stroke("M80 318H130M200 322H260M330 316H400", 4, "#4a423c"),
    )
  );
};

const giantAboveClouds = () => {
  const gold = "#f0b83c";
  const cloud = (list, colour) => list.map(([x, y, r]) => oval(x, y, r, r * 0.68, colour)).join("");
  const puffs = [
    [20, 296, 58],
    [96, 284, 54],
    [170, 300, 58],
    [244, 288, 50],
    [320, 300, 60],
    [396, 286, 54],
    [470, 300, 58],
    [548, 288, 54],
    [600, 304, 50],
  ];
  const worshipper = (x, look, colour) =>
    posed({
      at: [x, 376],
      size: 0.95,
      look,
      skin: colour,
      pelt: colour,
      chest: [14, -20],
      head: [30, -28],
      arms: [
        [
          [30, -30],
          [42, -44],
        ],
      ],
      legs: [
        [
          [14, 10],
          [-10, 16],
        ],
      ],
    });
  return (
    pigment(
      fill("M-10-10H612V300H-10Z", "#1c2c44") +
        spray(300, 120, 280, 190, "#f8c860", 0.95) +
        Array.from({ length: 17 }, (unused, k) => {
          const angle = Math.PI + (k * Math.PI) / 16;
          const far = k % 2 ? 130 : 172;
          return limb(
            [
              [300 + Math.cos(angle) * 72, 88 + Math.sin(angle) * 62, 12],
              [300 + Math.cos(angle) * far, 88 + Math.sin(angle) * far * 0.8, 5],
            ],
            "#f8dc80",
          );
        }).join("") +
        within(
          fill("M-10-10H612V300H-10Z", "#000"),
          rimmedLimbs(
            [
              [
                [300, 300, 190],
                [300, 210, 150],
                [300, 176, 132],
              ],
              [
                [300, 170, 50],
                [300, 120, 50],
              ],
              [
                [248, 178, 56],
                [146, 214, 46],
                [66, 156, 34],
              ],
              [
                [352, 178, 56],
                [454, 214, 46],
                [534, 156, 34],
              ],
            ],
            gold,
            "#5a2410",
            10,
          ),
        ) +
        spray(300, 210, 90, 90, "#fff4c8", 0.8) +
        oval(300, 88, 53, 59, "#5a2410") +
        oval(300, 88, 47, 53, "#fff0b8") +
        rimmedLimbs(
          [
            [
              [66, 156, 15],
              [40, 122, 11],
            ],
            [
              [66, 156, 15],
              [64, 112, 11],
            ],
            [
              [66, 156, 15],
              [90, 120, 11],
            ],
            [
              [534, 156, 15],
              [560, 122, 11],
            ],
            [
              [534, 156, 15],
              [536, 112, 11],
            ],
            [
              [534, 156, 15],
              [510, 120, 11],
            ],
          ],
          gold,
          "#5a2410",
          5,
        ) +
        cloud(
          puffs.map(([x, y, r]) => [x, y, r + 7]),
          "#3a4a60",
        ) +
        cloud(puffs, "#f8f0e0") +
        cloud(
          puffs.map(([x, y, r]) => [x + 8, y + 14, r * 0.7]),
          "#b8c4cc",
        ) +
        [70, 140, 210]
          .map((x, k) => worshipper(x, 1, ["#17100c", "#7a2414", "#17100c"][k]))
          .join("") +
        [530, 460, 390]
          .map((x, k) => worshipper(x, -1, ["#17100c", "#7a2414", "#17100c"][k]))
          .join("") +
        ground(400, "#5a2814"),
    ) +
    fineLines(
      stroke("M284 84C288 80 294 80 298 84M308 84C312 80 318 80 322 84", 4, "#a4562c") +
        around(12, 300, 214, 30, 30)
          .map(([x, y]) => stroke(`M300 214L${x} ${y}`, 4, "#c2401c"))
          .join("") +
        dots([[300, 214]], 12, "#c2401c"),
    )
  );
};

export const TECHS = {
  "Blessing Rituals": { seed: 220, draw: rainOfBlessing },
  "Animal Sacrifice": { seed: 221, draw: ramOnTheSlab },
  "Idea of Deity": { seed: 222, draw: giantAboveClouds },
};
