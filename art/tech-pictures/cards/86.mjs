import { face } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, CREAM, fineLines } from "../paint.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed } from "../small_parts.mjs";

const twoTribesTable = () => {
  const guest = (x, y, k, isBack) =>
    posed({
      at: [x, y],
      size: 1.5,
      look: x < 300 ? 1 : -1,
      skin: k ? "#17100c" : "#8c2a17",
      pelt: k ? "#f4e8cc" : "#1f6a70",
      legs: isBack
        ? []
        : [
            [
              [18, 2],
              [14, 20],
            ],
            [
              [14, 8],
              [0, 22],
            ],
          ],
      arms: [
        [
          [16, -20],
          [28, isBack ? -4 : -30],
        ],
      ],
    });
  const left = [
    [84, 214, true],
    [168, 158, true],
    [258, 134, true],
  ];
  const right = [
    [342, 134, true],
    [432, 158, true],
    [516, 214, true],
  ];
  return (
    spray(300, 230, 320, 190, "#fbecc0", 0.7) +
    pigment(
      left.map(([x, y]) => guest(x, y, 0, true)).join("") +
        right.map(([x, y]) => guest(x, y, 1, true)).join("") +
        inked(
          "M96 226C140 190 460 190 504 226 520 256 480 290 440 294H160C120 290 80 256 96 226Z",
          "#a89c8c",
          spray(230, 220, 150, 36, "#f4ecdc", 0.9),
          9,
        ) +
        fill("M112 270C150 306 450 306 488 270L484 292C440 322 160 322 116 292Z", "#4a4440") +
        inked(
          "M270 180H330C330 216 322 226 306 230V246H320V254H280V246H294V230C278 226 270 216 270 180Z",
          "#f0b030",
          "",
          6,
        ) +
        oval(300, 181, 28, 8, "#8c2a17") +
        oval(190, 244, 32, 13, COAL) +
        oval(190, 242, 26, 9, "#c2602c") +
        oval(410, 244, 32, 13, COAL) +
        oval(410, 242, 26, 9, "#4e7a34") +
        guest(76, 336, 0) +
        guest(190, 362, 0) +
        guest(410, 362, 1) +
        guest(524, 336, 1),
    ) +
    fineLines(
      dots(
        [
          [180, 238],
          [194, 236],
          [204, 241],
        ],
        6,
        "#f0c040",
      ) +
        dots(
          [
            [400, 238],
            [414, 236],
            [424, 241],
          ],
          6,
          "#a4281a",
        ) +
        [...left, [76, 336], [190, 362]]
          .map(([x, y]) => stroke(`M${x + 6} ${y - 82}l12 4M${x + 5} ${y - 74}l11 4`, 4, CREAM))
          .join("") +
        [...right, [410, 362], [524, 336]]
          .map(([x, y]) =>
            dots(
              [
                [x - 10, y - 80],
                [x - 14, y - 72],
              ],
              3.4,
              "#f0c040",
            ),
          )
          .join("") +
        stroke("M264 166 252 156M336 166 348 156M300 160V146", 5, "#a4281a"),
    )
  );
};

const touchingForeheads = () => {
  const chief = (look, skin, light, plume, cloak) => {
    const x = (dx) => 300 + look * dx;
    const head = face({
      at: [x(-62), 152],
      size: 2.1,
      look,
      turn: look * 8,
      skin,
      light,
      hair: "short",
      mark: look === 1 ? CREAM : "#f0c040",
    });
    return {
      paint:
        rimmedLimbs(
          [-34, -14, 6, 26].map((k) => [
            [x(-92 + k * 0.6), 100, 15],
            [x(-128 + k * 1.9), 52 - Math.abs(k) * 0.2, 22],
            [x(-150 + k * 2.4), 12 + Math.abs(k) * 0.3, 7],
          ]),
          plume,
          COAL,
          6,
        ) +
        limb(
          [
            [x(-90), 226, 62],
            [x(-80), 190, 56],
          ],
          skin,
        ) +
        inked(
          `M${x(-40)} 236C${x(-90)} 216 ${x(-150)} 226 ${x(-190)} 268 ${x(-226)} 310 ${x(-240)} 360 ${x(-244)} 420H${x(-30)}C${x(-20)} 350 ${x(-22)} 280 ${x(-40)} 236Z`,
          cloak,
          "",
          9,
        ) +
        head.paint,
      lines:
        head.lines +
        [0, 1, 2]
          .map((k) =>
            stroke(
              `M${x(-216 + k * 6)} ${330 + k * 26}C${x(-160)} ${316 + k * 26} ${x(-90)} ${316 + k * 26} ${x(-36)} ${330 + k * 26}`,
              7,
              plume,
            ),
          )
          .join("") +
        dots(
          [0, 1, 2, 3, 4].map((k) => [x(-134 + k * 24), 256 + Math.sin((k / 4) * Math.PI) * 20]),
          8,
          CREAM,
        ),
    };
  };
  const one = chief(1, "#8c2a17", "#e08a50", "#f0b030", "#17100c");
  const other = chief(-1, "#3a1a10", "#a4562c", "#c2401c", "#1f6a70");
  return (
    spray(300, 160, 240, 170, "#f0b050", 0.7) +
    pigment(
      one.paint +
        other.paint +
        rimmed(
          [
            [246, 392, 11],
            [288, 366, 11],
          ],
          "#8c5a2c",
          COAL,
          6,
        ) +
        rimmed(
          [
            [316, 372, 11],
            [354, 396, 11],
          ],
          "#8c5a2c",
          COAL,
          6,
        ) +
        inked("M354 384 388 408 346 408Z", "#d8d4cc", "", 5),
    ) +
    fineLines(
      one.lines +
        other.lines +
        stroke("M300 74V44M276 80 262 54M324 80 338 54", 7, "#c2401c") +
        stroke("M290 360 298 372M314 362 306 374", 5, "#8c5a2c"),
    )
  );
};

const skullPosts = () => {
  const post = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      rimmed(
        [
          [0, 0, 18],
          [2, 190, 20],
        ],
        "#5a2814",
        COAL,
        8,
      ) +
        rimmedLimbs(
          [
            [
              [-26, -44, 17],
              [-62, -52, 14],
              [-72, -92, 6],
            ],
            [
              [26, -44, 17],
              [62, -52, 14],
              [72, -92, 6],
            ],
          ],
          "#c2905c",
          COAL,
          6,
        ) +
        inked(
          "M-32-56C-20-68 20-68 32-56L22-14 14 26C6 34-6 34-14 26L-22-14Z",
          "#f4e8cc",
          spray(12, -10, 20, 40, "#b8906c", 0.7),
          7,
        ) +
        oval(-15, -30, 8, 9, COAL) +
        oval(15, -30, 8, 9, COAL) +
        fill("M-8 14-3 4-1 18ZM8 14 3 4 1 18Z", COAL) +
        limbs(
          [
            [
              [-12, 52, 9],
              [-30, 92, 4],
            ],
            [
              [12, 52, 9],
              [28, 98, 4],
            ],
          ],
          "#c2281c",
        ),
    );
  return (
    spray(300, 130, 330, 170, "#f8c888", 0.7) +
    pigment(
      fill("M-10 300C80 262 150 270 230 250S400 226 470 234 570 250 612 240V420H-10Z", "#4a1c0e") +
        stroke("M-10 392C100 350 200 400 320 366S500 330 612 352", 30, "#1f6a70") +
        post(78, 142, 0.9) +
        post(224, 120, 1) +
        post(378, 108, 1) +
        post(526, 122, 0.9),
    ) +
    fineLines(
      stroke(
        "M30 380C54 370 70 382 94 372M240 384C264 374 280 386 304 374M430 352C454 342 470 354 494 344",
        5,
        "#c8e8e0",
      ) +
        stroke(
          "M108 176C150 206 170 200 196 176M252 170C300 202 324 196 350 164M406 160C446 192 470 190 500 168",
          5,
          "#17100c",
        ) +
        dots(
          [
            [150, 196],
            [302, 192],
            [452, 184],
          ],
          7,
          "#c2281c",
        ),
    )
  );
};

export const TECHS = {
  "Shared Ceremony": { seed: 253, draw: twoTribesTable },
  Diplomacy: { seed: 254, draw: touchingForeheads },
  "Territory Claim": { seed: 255, draw: skullPosts },
};
