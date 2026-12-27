import { painted, lined } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, within, placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { steed } from "../beasts.mjs";
import { bar, box, puffs, sparks } from "../workshop_parts.mjs";

const WOOD = "#c88a48";
const hammer = (x, y, size, turn, metal, long = 200) =>
  placed(
    x,
    y,
    size,
    turn,
    bar(20, 0, long, 0, 20, WOOD) +
      box(-32, -58, 60, 116, metal, spray(-14, -26, 20, 40, "#f0f8ff", 0.8), 9),
  );

const toolsOverShare = () =>
  spray(300, 215, 300, 220, "#3a1c0c", 0.95) +
  pigment(
    inked(
      "M178 126C240 104 360 104 422 126L394 270 300 398 206 270Z",
      "#66717e",
      spray(250, 200, 70, 90, "#eef6ff", 0.85) + spray(360, 300, 60, 70, "#1c2028", 0.8),
      12,
    ) +
      rimmedLimbs(
        [
          [
            [96, 292, 16],
            [250, 214, 17],
            [330, 152, 22],
            [396, 74, 17],
            [452, 56, 13],
          ],
          [
            [152, 356, 16],
            [262, 236, 17],
            [330, 152, 22],
            [436, 126, 17],
            [470, 80, 13],
          ],
        ],
        "#98a4b0",
        COAL,
        10,
      ) +
      oval(330, 152, 9, 9, COAL) +
      hammer(158, 78, 1.12, 40, "#8a96a4", 340),
  ) +
  fineLines(
    stroke("M300 250V360M240 262 282 330M360 262 318 330", 5, "#d8e4f0") +
      stroke(
        "M60 200 84 218M40 236 66 246M530 236 556 226M520 280 548 292M536 332 566 330",
        8,
        "#2a1a14",
      ) +
      dots(
        [
          [470, 380],
          [500, 366],
          [520, 388],
          [110, 388],
          [80, 374],
          [140, 378],
          [450, 356],
        ],
        5,
        "#5a6470",
      ),
  );

const bloom = () => {
  const lump = [
    [300, 220, 96],
    [220, 200, 52],
    [240, 270, 56],
    [330, 290, 54],
    [384, 240, 54],
    [372, 172, 50],
    [290, 140, 52],
    [196, 246, 36],
    [404, 292, 30],
  ];
  const pits = [
    [210, 190, 17, 12],
    [246, 140, 13, 10],
    [330, 128, 15, 10],
    [398, 180, 15, 13],
    [404, 246, 17, 12],
    [350, 314, 18, 11],
    [268, 312, 18, 12],
    [212, 266, 15, 13],
    [330, 180, 10, 8],
    [256, 190, 11, 9],
  ];
  return (
    spray(300, 220, 270, 200, "#ff8a28", 0.75) +
    pigment(
      hammer(112, 92, 0.95, 212, "#8a96a4", 200) +
        hammer(490, 92, 0.95, -32, "#8a96a4", 200) +
        hammer(512, 318, 0.95, 24, "#8a96a4", 200) +
        puffs(lump, "#4c4a54", COAL, 10) +
        within(
          puffs(lump, COAL, COAL, 0),
          spray(300, 226, 130, 100, "#ff5a14", 1) +
            spray(300, 226, 90, 66, "#ffe070", 1) +
            spray(230, 150, 70, 40, "#b8c0cc", 0.7),
        ) +
        pits.map(([x, y, rx, ry]) => oval(x, y, rx, ry, "#17100c")).join("") +
        pits.map(([x, y, rx, ry]) => oval(x + 2, y + 2, rx * 0.5, ry * 0.5, "#ff6a1c")).join(""),
    ) +
    fineLines(
      stroke("M262 214 290 226 276 250M312 200 330 222 352 214M300 262 322 252", 6, "#fff4c0") +
        sparks(9, 34, 300, 220, 250, 190, "#ffd860"),
    )
  );
};

const redWaterMine = () => {
  const loaded = (x, y, size, coat) => {
    const donkey = steed(x, y, size, -1, { coat, light: "#d8dce0", shade: "#3c3a40", long: 34 });
    const load = placed(
      x,
      y,
      size,
      0,
      oval(8, -62, 62, 26, COAL) +
        oval(8, -64, 54, 20, "#c8381c") +
        inked("M-52-56H68L56 14H-40Z", "#e0b468", "", 9) +
        stroke("M-46-32H62M-42-8H58", 6, "#7a4a1c"),
    );
    return { paint: donkey.paint + load, lines: donkey.lines };
  };
  const team = [loaded(236, 196, 0.62, "#8a8890"), loaded(120, 246, 0.86, "#77757e")];
  return (
    spray(140, 130, 240, 150, "#f8d8a0", 0.7) +
    pigment(
      inked(
        "M210 420C240 300 300 250 330 170 370 70 450 20 620 10V420Z",
        "#6a2a16",
        spray(400, 130, 120, 100, "#d87038", 0.7),
        10,
      ) +
        fill("M-10 336C120 326 220 330 300 344V420H-10Z", "#4a2214") +
        painted(team) +
        limb(
          [
            [470, 280, 70],
            [410, 326, 70],
            [270, 372, 62],
            [60, 392, 56],
          ],
          COAL,
        ) +
        limb(
          [
            [470, 280, 56],
            [410, 326, 56],
            [270, 372, 48],
            [40, 392, 42],
          ],
          "#e0301a",
        ) +
        fill("M384 306V150L416 118H530L562 150V306Z", "#120a08") +
        bar(392, 306, 404, 134, 24, "#d8a058") +
        bar(554, 306, 542, 134, 24, "#d8a058") +
        bar(376, 128, 570, 128, 28, "#d8a058") +
        fill("M428 306H524C510 270 440 270 428 306Z", "#e0301a"),
    ) +
    fineLines(
      lined(team) +
        stroke(
          "M440 312Q400 340 350 350M300 362Q240 380 170 384M120 390H60M470 296 484 276",
          5,
          "#ffb890",
        ) +
        stroke("M400 160 396 200M548 160 552 210M420 128H480", 4, "#7a4a1c") +
        dots(
          [
            [340, 230],
            [320, 270],
            [580, 220],
            [590, 270],
            [440, 70],
            [510, 60],
          ],
          7,
          "#e8683c",
        ),
    )
  );
};

export const TECHS = {
  "Iron Tools": { seed: 350, draw: toolsOverShare },
  Iron: { seed: 351, draw: bloom },
  "Iron Ore Mine": { seed: 352, draw: redWaterMine },
};
