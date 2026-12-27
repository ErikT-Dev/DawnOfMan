import { painted, lined } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { ear } from "../field_parts.mjs";

const friendsAtTheJar = () => {
  const friend = (x, y, size, look, skin, pelt, hair) =>
    inPose("sitting", {
      at: [x, y],
      size,
      look,
      skin,
      light: "#d07848",
      pelt,
      hair,
      arms: [
        [
          [44, -46],
          [60, -84],
        ],
        [
          [36, -36],
          [70, -74],
        ],
      ],
    });
  const friends = [
    friend(142, 214, 0.72, 1, "#5a1f12", "#f0e4c8", "short"),
    friend(458, 214, 0.72, -1, "#5a1f12", "#1f8a84", "long"),
    friend(74, 324, 0.92, 1, "#17100c", "#e8b040", "bun"),
    friend(526, 324, 0.92, -1, "#17100c", "#e8b040", "short"),
  ];
  const straw = (points) =>
    rimmed(
      points.map(([x, y]) => [x, y, 7]),
      "#f8e8b0",
      COAL,
      5,
    );
  return (
    spray(300, 220, 300, 210, "#d8803c", 0.7) +
    pigment(
      painted(friends) +
        inked(
          "M236 182C170 230 168 340 240 402H360C432 340 430 230 364 182Z",
          "#efe0c0",
          spray(370, 330, 70, 90, "#a4703c", 0.8),
          11,
        ) +
        fill("M182 262C260 280 340 280 418 262L422 300C340 318 260 318 178 300Z", "#1f7a78") +
        oval(300, 180, 78, 24, COAL) +
        oval(300, 180, 66, 17, "#fbf4e2") +
        oval(272, 170, 22, 14, "#fbf4e2") +
        oval(306, 164, 24, 15, "#fbf4e2") +
        oval(334, 172, 18, 12, "#fbf4e2") +
        straw([
          [180, 128],
          [226, 118],
          [276, 172],
        ]) +
        straw([
          [420, 128],
          [374, 118],
          [324, 172],
        ]) +
        straw([
          [122, 214],
          [186, 130],
          [288, 176],
        ]) +
        straw([
          [478, 214],
          [414, 130],
          [312, 176],
        ]),
    ) +
    fineLines(
      lined(friends) +
        stroke(
          "M196 290 214 272 232 294 250 276 268 298 286 280 304 298 322 280 340 296 358 276 376 294 394 272 408 288",
          6,
          "#fbe8b0",
        ) +
        stroke("M264 168a7 7 0 1 1 8 6M302 160a7 7 0 1 1 8 6M326 172a6 6 0 1 1 7 5", 4, "#b08850") +
        dots(
          [
            [282, 138],
            [306, 126],
            [322, 142],
            [296, 104],
            [316, 92],
          ],
          6,
          "#fbf4e2",
        ),
    )
  );
};

const rakingSprouts = () => {
  const grains = tufts(12, 120, 30, 286, 560, 104, 9, 3);
  const raker = inPose("standing", {
    at: [146, 226],
    size: 0.98,
    skin: "#c2562f",
    light: "#f0a868",
    pelt: "#f0e4c8",
    hair: "bun",
    chest: [22, -76],
    head: [48, -134],
    arms: [
      [
        [66, -46],
        [108, -22],
      ],
      [
        [40, -20],
        [70, -4],
      ],
    ],
  });
  return (
    spray(300, 250, 330, 200, "#b8742c", 0.75) +
    pigment(
      fill("M-10 300C90 268 200 262 330 268S540 262 612 280V420H-10Z", "#d89a34") +
        fill("M330 268C360 236 420 214 470 224 540 230 590 262 612 280V330H330Z", "#f0c050") +
        raker.paint +
        rimmed(
          [
            [154, 186, 10],
            [280, 236, 11],
            [396, 288, 12],
          ],
          "#8c4a1c",
          COAL,
          6,
        ) +
        rimmed(
          [
            [366, 322, 15],
            [430, 258, 15],
          ],
          "#8c4a1c",
          COAL,
          6,
        ) +
        [0, 1, 2, 3, 4]
          .map((k) =>
            rimmed(
              [
                [368 + k * 15, 320 - k * 15, 7],
                [380 + k * 15, 342 - k * 15, 5],
              ],
              "#8c4a1c",
              COAL,
              5,
            ),
          )
          .join("") +
        limb(
          [
            [196, 204, 20],
            [212, 210, 18],
          ],
          "#c2562f",
        ),
    ) +
    fineLines(
      raker.lines +
        strokes(grains, 6, "#8c5418") +
        strokes(
          grains.map(([x, y]) => [x + 2, y - 3, 6, 2]),
          4,
          "#fbe8a8",
        ) +
        strokes(
          grains.filter((unused, k) => k % 3 === 0).map(([x, y]) => [x, y - 2, 4, -15]),
          4,
          "#4f7a2c",
        ) +
        strokes([...tufts(3, 34, 390, 236, 190, 50, 5, -14)], 4, "#4f7a2c") +
        stroke(
          "M420 196C400 170 440 150 420 118S440 74 424 50M480 200C460 172 500 150 480 116S500 70 482 40M540 206C520 180 560 156 540 126S560 84 544 62",
          7,
          "#d8ccb8",
        ),
    )
  );
};

const barleyBunch = () => {
  const ears = [-58, 58, -30, 30, 0].map((turn, k) => {
    const angle = (turn * Math.PI) / 180;
    return ear(
      300 + Math.sin(angle) * 128,
      312 - Math.cos(angle) * 128,
      0.92,
      turn,
      k === 4 ? "#f8d870" : k > 1 ? "#e8b848" : "#c8c060",
      {
        rows: 5,
        bristle: 124,
        step: 23,
        light: "#fffae0",
      },
    );
  });
  const stems = [-58, 58, -30, 30, 0].map((turn) => {
    const angle = (turn * Math.PI) / 180;
    return rimmed(
      [
        [300 - Math.sin(angle) * 70, 312 + Math.cos(angle) * 84, 8],
        [300, 312, 9],
        [300 + Math.sin(angle) * 130, 312 - Math.cos(angle) * 130, 8],
      ],
      "#c8a848",
      COAL,
      6,
    );
  });
  return (
    spray(300, 190, 380, 260, "#4a1c0c", 1) +
    spray(300, 160, 300, 190, "#4a1c0c", 0.8) +
    pigment(
      stems.join("") +
        painted(ears) +
        inked(
          "M262 292C284 304 316 304 338 292L342 326C316 338 284 338 258 326Z",
          "#c8281a",
          "",
          9,
        ) +
        inked("M436 316H564L548 396H452Z", "#c2703c", spray(470, 350, 30, 40, "#f0b070", 0.8), 9) +
        oval(500, 314, 66, 19, COAL) +
        oval(500, 308, 56, 18, "#f8d870") +
        inked(
          "M60 366C70 326 110 318 140 334 160 324 162 308 176 306 194 306 196 326 184 338 176 372 140 390 104 386 84 388 50 392 40 382Z",
          "#8c5030",
          spray(130, 350, 50, 30, "#e8b888", 0.8),
          7,
        ),
    ) +
    fineLines(
      lined(ears) +
        stroke("M264 306Q300 318 338 306", 4, "#f8d060") +
        dots(
          [
            [474, 306],
            [492, 300],
            [510, 304],
            [526, 308],
            [486, 312],
            [506, 314],
          ],
          4,
          "#a87420",
        ) +
        dots([[180, 320]], 3.4, COAL) +
        stroke("M192 324 204 328", 5, "#c8281a") +
        stroke(
          "M80 350 96 366M100 344 116 360M120 344 134 358M100 388V400M118 388V400",
          5,
          "#f0dcb0",
        ),
    )
  );
};

export const TECHS = {
  Beer: { seed: 283, draw: friendsAtTheJar },
  "Malting Grain": { seed: 284, draw: rakingSprouts },
  "Domestic Barley": { seed: 285, draw: barleyBunch },
};
