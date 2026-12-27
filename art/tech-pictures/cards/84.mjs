import { blaze } from "../fire_and_stones.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const cutOpenHouse = () => {
  const room = (x, y, w, h, colour) => fill(`M${x} ${y}h${w}v${h}h${-w}Z`, colour);
  const sitting = {
    legs: [
      [
        [20, -4],
        [18, 18],
      ],
      [
        [16, 4],
        [4, 20],
      ],
    ],
  };
  return (
    pigment(
      inked("M300 14 590 130 560 160V396H40V160L10 130Z", "#8c4a24", "", 10) +
        fill("M300 40 520 130H80Z", "#f0b858") +
        room(62, 150, 226, 100, "#f0b858") +
        room(312, 150, 226, 100, "#e8843c") +
        room(62, 274, 226, 104, "#e8843c") +
        room(312, 274, 226, 104, "#f0b858") +
        blaze(130, 372, 0.72) +
        inked("M92 318H168C168 346 156 350 130 350S92 346 92 318Z", "#17100c", "", 4) +
        posed({
          at: [218, 344],
          size: 1.35,
          ...sitting,
          look: -1,
          skin: "#17100c",
          pelt: "#f4e8cc",
          arms: [
            [
              [20, -20],
              [36, -14],
            ],
          ],
        }) +
        rimmedLimbs(
          [
            [
              [334, 366, 9],
              [334, 284, 9],
            ],
            [
              [430, 366, 9],
              [430, 284, 9],
            ],
            [
              [326, 292, 9],
              [438, 292, 9],
            ],
          ],
          "#8c4a1c",
          COAL,
          5,
        ) +
        room(346, 300, 74, 46, "#f4e8cc") +
        stroke("M348 312H418M348 326H418M348 340H418", 6, "#a4281a") +
        posed({
          at: [490, 344],
          size: 1.35,
          ...sitting,
          look: -1,
          skin: "#7a2414",
          pelt: "#1f6a70",
          arms: [
            [
              [18, -34],
              [38, -34],
            ],
          ],
        }) +
        rimmed(
          [
            [336, 236, 18],
            [430, 238, 18],
            [514, 236, 18],
          ],
          "#f4e8cc",
          COAL,
          6,
        ) +
        rimmed(
          [
            [366, 214, 25],
            [430, 212, 32],
            [500, 218, 24],
          ],
          "#a4281a",
          COAL,
          6,
        ) +
        oval(350, 206, 20, 18, COAL) +
        oval(354, 209, 13, 13, "#c2703c") +
        posed({
          at: [116, 218],
          size: 1.05,
          ...STANDING,
          skin: "#7a2414",
          pelt: "#17100c",
          arms: [
            [
              [14, -36],
              [28, -48],
            ],
            [
              [12, -24],
              [28, -36],
            ],
          ],
        }) +
        rimmedLimbs(
          [
            [
              [178, 194, 8],
              [278, 194, 8],
            ],
          ],
          "#8c4a1c",
          COAL,
          4,
        ) +
        [
          [196, "#a4281a"],
          [228, "#f4e8cc"],
          [260, "#1f6a70"],
        ]
          .map(([x, colour]) =>
            inked(
              `M${x - 6} 160H${x + 6}L${x + 4} 166C${x + 18} 170 ${x + 14} 190 ${x} 190S${x - 18} 170 ${x - 4} 166Z`,
              colour,
              "",
              4,
            ),
          )
          .join("") +
        inked("M278 68C278 44 322 44 322 68L330 122H270Z", "#a4281a", "", 6) +
        oval(300, 74, 13, 13, "#f4e8cc") +
        oval(236, 114, 13, 9, "#a4281a") +
        oval(364, 114, 13, 9, "#a4281a"),
    ) +
    fineLines(
      dots(
        [
          [295, 73],
          [305, 73],
        ],
        2.6,
        COAL,
      ) +
        stroke("M284 100H316M286 110H314", 4, "#f4e8cc") +
        stroke("M196 226H260V246M206 226V246", 7, "#5a2814") +
        stroke("M108 306C100 296 114 290 106 280M146 306C138 296 152 290 144 280", 4, CREAM) +
        stroke("M390 212V228M420 206V230M450 208V230M480 214V230", 4, "#f0c040") +
        stroke("M18 400H582", 7, "#5a2814"),
    )
  );
};

const tiedSheaf = () => {
  const sheaf =
    "M262 176C232 250 178 320 150 384H450C422 320 368 250 338 176 372 130 402 84 424 40H176C198 84 228 130 262 176Z";
  const straws = Array.from({ length: 15 }, (unused, k) => {
    const part = (k - 7) / 7;
    return `M${300 + part * 120} 30C${300 + part * 84} 100 ${300 + part * 30} 150 ${300 + part * 30} 180S${300 + part * 90} 300 ${300 + part * 146} 390`;
  });
  const tips = Array.from({ length: 15 }, (unused, k) => [
    300 + ((k - 7) / 7) * 126,
    34 + (k % 3) * 8,
    ((k - 7) / 7) * 16,
    -28,
  ]);
  return (
    spray(300, 220, 330, 260, "#4a1c0c", 1) +
    spray(300, 220, 300, 260, "#4a1c0c", 0.9) +
    pigment(
      strokes(tips, 13, COAL) +
        inked(
          sheaf,
          "#fbe08c",
          spray(230, 300, 70, 110, "#fff4c8", 0.8) + spray(400, 340, 70, 100, "#b06a24", 0.8),
          10,
        ) +
        strokes(tips, 7, "#fbe08c") +
        rimmed(
          [
            [252, 176, 30],
            [300, 186, 32],
            [348, 176, 30],
          ],
          "#a4281a",
          COAL,
          9,
        ) +
        rimmedLimbs(
          [
            [
              [330, 186, 15],
              [366, 214, 12],
              [372, 256, 8],
            ],
            [
              [326, 188, 15],
              [346, 226, 12],
              [340, 268, 8],
            ],
          ],
          "#a4281a",
          COAL,
          7,
        ) +
        inked(
          "M12 376C20 340 60 340 70 330 74 284 122 284 128 330 138 340 170 344 176 376 130 392 60 392 12 376Z",
          "#e8b84c",
          spray(80, 320, 40, 40, "#fff0b8", 0.7),
          7,
        ) +
        fill("M70 330C90 340 110 340 128 330L130 344C110 352 88 352 68 344Z", "#1f6a70") +
        placed(
          520,
          360,
          1,
          0,
          oval(0, 0, 66, 34, COAL) +
            oval(0, 0, 58, 27, "#e8b84c") +
            oval(0, 0, 42, 19, "#a4281a") +
            oval(0, 0, 32, 14, "#e8b84c") +
            oval(0, 0, 14, 6, "#a4281a"),
        ),
    ) +
    fineLines(
      stroke(straws.join(""), 4, "#8c5a1c") +
        stroke("M258 170C284 182 316 182 342 170M258 184C284 196 316 196 342 184", 4, "#f0b878") +
        stroke("M30 366C70 380 120 380 160 366", 4, "#8c5a1c"),
    )
  );
};

const smoothedHut = () => {
  const smoother = inPose("standing", {
    at: [128, 262],
    size: 0.92,
    look: 1,
    skin: "#17100c",
    light: "#8c4a2c",
    pelt: "#f0c040",
    hair: "bun",
    arms: [
      [
        [52, -110],
        [104, -130],
      ],
      [
        [56, -66],
        [112, -64],
      ],
    ],
  });
  const dome = "M222 398C196 210 280 74 396 74S596 210 572 398Z";
  return (
    spray(390, 230, 260, 220, "#e8904c", 0.6) +
    pigment(
      inked(
        dome,
        "#e0b070",
        spray(320, 180, 110, 110, "#fff0c8", 0.8) + spray(540, 300, 80, 150, "#8c4a24", 0.9),
        11,
      ) +
        inked("M350 398V300C350 236 456 236 456 300V398Z", "#17100c", "", 11, "#8c4a24") +
        oval(396, 74, 32, 13, COAL) +
        oval(396, 72, 23, 8, "#8c4a24") +
        rimmed(
          [
            [236, 150, 16],
            [270, 128, 18],
            [306, 112, 12],
          ],
          "#8c4a24",
          "#8c4a24",
          0,
        ) +
        smoother.paint +
        inked("M20 344H90L82 404H28Z", "#c2703c", "", 7) +
        oval(55, 344, 39, 13, COAL) +
        oval(55, 342, 31, 9, "#8c4a24") +
        rimmedLimbs(
          [
            [
              [506, 358, 30],
              [548, 356, 32],
            ],
            [
              [500, 352, 20],
              [482, 330, 20],
              [472, 336, 14],
            ],
            [
              [500, 372, 9],
              [500, 402, 7],
            ],
            [
              [546, 372, 9],
              [550, 402, 7],
            ],
            [
              [482, 320, 7],
              [492, 304, 5],
            ],
          ],
          "#f4e8cc",
          COAL,
          7,
        ),
    ) +
    fineLines(
      smoother.lines +
        stroke(
          "M262 176C300 150 340 142 372 148M250 214C290 186 320 182 340 184M244 256C270 236 300 230 326 232M470 150C496 164 520 184 534 206M486 210C510 222 532 240 546 262",
          6,
          "#a8703c",
        ) +
        dots([[480, 330]], 4, COAL) +
        dots(
          [
            [250, 330],
            [270, 350],
            [300, 300],
            [540, 310],
            [310, 350],
            [480, 270],
            [520, 290],
          ],
          4,
          "#a8703c",
        ) +
        stroke("M40 330C40 300 72 300 72 330M556 350 566 342", 6, "#f4e8cc"),
    )
  );
};

export const TECHS = {
  "Home Culture": { seed: 247, draw: cutOpenHouse },
  "Straw Material": { seed: 248, draw: tiedSheaf },
  "Mud Hut": { seed: 249, draw: smoothedHut },
};
