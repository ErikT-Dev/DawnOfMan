import { hide } from "../camp_parts.mjs";
import { scallop } from "../crafts.mjs";
import { face, painted, lined, grip } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { fur } from "../fur.mjs";
import { stroke, fill, spray, oval, pigment, shaded, COAL, CREAM, fineLines } from "../paint.mjs";
import { limb } from "../shapes.mjs";
import { rimmed, fish } from "../small_parts.mjs";

const fishForAxe = () => {
  const left = grip({
    at: [214, 176],
    size: 0.94,
    skin: "#8c3a1c",
    light: "#f09a5c",
    rim: "#1c0a06",
    elbow: [-250, 70],
  });
  const right = grip({
    at: [386, 176],
    size: 0.94,
    flip: -1,
    skin: "#e0a060",
    light: "#fbd8a0",
    rim: "#2a120a",
    mark: "#8c2a17",
    elbow: [-250, 70],
  });
  const watcher = (x, look, skin) =>
    face({ at: [x, 354], size: 1, look, skin, light: "#e8a060", hair: "short", mark: CREAM });
  const watchers = [watcher(64, 1, "#a4481c"), watcher(536, -1, "#a4481c")];
  return (
    spray(300, 200, 310, 210, "#d8803c", 0.8) +
    pigment(
      shaded(
        fill(
          "M214 104C250 140 262 200 252 262 244 316 228 350 214 374 200 350 184 316 176 262 166 200 178 140 214 104Z",
          "#e8dcc0",
          `stroke="#17100c" stroke-width="7"`,
        ) +
          fill(
            "M214 116 170 50C194 62 204 60 214 48 224 60 234 62 258 50Z",
            "#e8dcc0",
            `stroke="#17100c" stroke-width="7"`,
          ),
        spray(240, 270, 30, 120, "#1f6a70", 0.9),
      ) +
        rimmed(
          [
            [386, 380, 22],
            [386, 200, 20],
            [386, 30, 22],
          ],
          "#a4562c",
          "#17100c",
          9,
        ) +
        shaded(
          fill(
            "M362 40C400 30 450 24 486 8 500 50 498 90 482 126 450 104 400 96 362 96Z",
            "#8a98a0",
            `stroke="#17100c" stroke-width="7"`,
          ),
          spray(470, 60, 30, 70, "#f0f4f0", 0.9),
        ) +
        left.paint +
        right.paint +
        painted(watchers),
    ) +
    fineLines(
      stroke("M366 46 406 92M406 46 366 92M386 40V98", 7, "#f0dcb0") +
        left.lines +
        right.lines +
        lined(watchers) +
        oval(222, 334, 7, 7, COAL) +
        stroke(
          "M190 318Q214 330 238 318M194 260Q206 270 214 260 224 270 236 260M192 286Q204 296 214 286 226 296 238 286",
          5,
          "#17100c",
        ) +
        stroke(
          "M270 330C290 344 312 344 332 330M332 330 316 328M332 330 326 344M330 370C310 384 290 384 270 370M270 370 286 370M270 370 276 356",
          6,
          "#f8e4b8",
        ),
    )
  );
};

const goodsOnTheBeach = () => {
  const bush = (side) => {
    const at = (x) => (side < 0 ? x : 600 - x);
    return [
      [14, 250, 66],
      [70, 286, 54],
      [30, 330, 74],
      [98, 340, 44],
    ]
      .map(([x, y, r]) => oval(at(x), y, r, r * 0.92, "#4a1c10"))
      .join("");
  };
  const peeping = [
    [56, 168, 1],
    [112, 214, 1],
    [544, 168, -1],
    [488, 214, -1],
  ].map(([x, y, look], k) =>
    face({
      at: [x, y],
      size: 0.95,
      look,
      skin: k < 2 ? "#17100c" : "#a4401c",
      light: k < 2 ? "#6a3418" : "#f0985c",
      hair: k % 2 ? "bun" : "short",
      mark: CREAM,
    }),
  );
  return (
    spray(300, 230, 220, 170, "#fbdca0", 0.95) +
    pigment(
      fill(
        "M-10-10H610V74C540 92 480 66 400 82 320 98 260 68 180 84 110 96 60 72-10 86Z",
        "#1f6a70",
      ) +
        fill("M330 26C370 62 440 62 480 24 470 78 344 80 330 26Z", "#3a180e") +
        painted(peeping) +
        bush(-1) +
        bush(1) +
        oval(300, 334, 160, 32, "#a4501c") +
        shaded(
          fill(
            "M212 306C214 262 290 250 316 262 340 272 340 306 330 318H222Z",
            "#7a3418",
            `stroke="#17100c" stroke-width="6"`,
          ),
          spray(260, 270, 60, 16, "#e09050", 0.9),
        ) +
        shaded(
          fill(
            "M220 268C220 232 290 222 312 236 330 246 326 272 318 280H230Z",
            "#e8c080",
            `stroke="#17100c" stroke-width="6"`,
          ),
          spray(260, 240, 50, 14, "#fff4d8", 0.9),
        ) +
        shaded(
          fill(
            "M350 250H400C424 274 420 322 392 332H358C330 322 326 274 350 250Z",
            "#c2401c",
            `stroke="#17100c" stroke-width="6"`,
          ),
          spray(362, 280, 20, 30, "#f0a068", 0.9),
        ) +
        oval(375, 250, 30, 9, "#17100c") +
        fish(262, 344, 1, 6, "#17100c") +
        fish(330, 356, 0.9, -6, "#17100c"),
    ) +
    fineLines(
      lined(peeping) +
        stroke("M350 286 362 298 375 286 388 298 402 286", 5, "#f8f0dc") +
        stroke("M224 290H322M232 256H314", 4, "#17100c") +
        stroke(
          "M30 40C50 28 70 50 90 38M150 34C170 22 190 44 210 32M240 56C258 46 276 64 294 54M520 44C540 32 560 54 580 42",
          6,
          "#d8ecdc",
        ) +
        [
          [170, 384],
          [204, 372],
          [436, 374],
          [470, 386],
        ]
          .map(([x, y]) => oval(x, y, 9, 5, "#5a1c10"))
          .join("") +
        [40, 80, 520, 566]
          .map((x) => stroke(`M${x} 300l-14-34M${x} 300l0-40M${x} 300l14-34`, 5, "#c87a40"))
          .join(""),
    )
  );
};

const worthInRow = () => {
  const shells = [
    [424, 104],
    [488, 92],
    [552, 106],
    [420, 178],
    [486, 168],
    [552, 180],
    [424, 252],
    [488, 244],
    [552, 254],
  ].map(([x, y], k) =>
    scallop(x, y, 0.36, (k % 3) * 8 - 8, k % 2 ? "#e8a050" : "#d87848", "#5a1c10"),
  );
  const pelt = (x, y, turn, colour) =>
    shaded(
      hide(x, y, 0.8, turn, colour, `stroke="#17100c" stroke-width="7"`),
      spray(x, y, 30, 80, "#e09a58", 0.7),
    );
  return (
    spray(300, 180, 310, 180, "#f0c080", 0.6) +
    pigment(
      limb(
        [
          [84, -6, 9],
          [92, 60, 9],
          [84, 120, 9],
        ],
        "#17100c",
      ) +
        limb(
          [
            [84, 226, 9],
            [78, 262, 9],
            [96, 292, 8],
          ],
          "#17100c",
        ) +
        shaded(
          fill(
            "M56 112C64 104 104 104 112 112 142 146 142 204 112 238 104 246 64 246 56 238 26 204 26 146 56 112Z",
            "#c2301c",
            `stroke="#17100c" stroke-width="8"`,
          ),
          stroke("M20 152H150M20 198H150", 14, "#f8f0dc") + spray(64, 160, 24, 50, "#f8b080", 0.8),
        ) +
        pelt(280, 144, 6, "#5a2410") +
        pelt(250, 212, -8, "#8c4a24") +
        painted(shells) +
        rimmed(
          [
            [24, 334, 15],
            [300, 326, 17],
            [576, 334, 15],
          ],
          "#a4562c",
          "#17100c",
          6,
        ) +
        fill("M300 336 340 402H260Z", "#17100c") +
        [
          [60, 306, 22, 19],
          [104, 310, 18, 16],
          [496, 306, 22, 19],
          [540, 310, 18, 16],
        ]
          .map(([x, y, rx, ry]) => stone(x, y, rx, ry, "#4a4440", "#c8c0b4"))
          .join(""),
    ) +
    fineLines(
      lined(shells) +
        fur(4, 26, 210, 150, 90, 100, 2, 14, 4, ["#3a180e", "#d89a5c"]) +
        stroke("M154 164H176M154 184H176M364 164H386M364 184H386", 8, "#8c2a17"),
    )
  );
};

export const TECHS = {
  Trading: { seed: 184, draw: fishForAxe },
  "Silent Barter": { seed: 185, draw: goodsOnTheBeach },
  "Value System": { seed: 186, draw: worthInRow },
};
