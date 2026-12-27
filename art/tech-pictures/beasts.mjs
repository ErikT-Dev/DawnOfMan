import { COAL, CREAM, fill, oval, spray, stroke, strokes } from "./paint.mjs";
import { limbs, placed, within } from "./shapes.mjs";
import { rimmed, rimmedLimbs } from "./small_parts.mjs";

const eyeAt = (x, y) => oval(x, y, 6, 5, CREAM) + oval(x + 1, y, 3, 3, COAL);
const beast = (x, y, size, look, paint, lines) => ({
  paint: placed(x, y, size, 0, paint, look),
  lines: placed(x, y, size, 0, lines, look),
});
const coated = (parts, { coat, light, patches = "" }) =>
  rimmedLimbs(parts, coat, COAL, 9) +
  within(limbs(parts, COAL), patches + spray(-10, -50, 110, 50, light, 0.75));

export const ox = (x, y, size, look, colours) => {
  const { shade, horn = "#f4e6c4", reach = 1 } = colours;
  const nearHorn = [
    [118, -66, 17],
    [118 + 34 * reach, -76, 14],
    [118 + 46 * reach, -76 - 44 * reach, 6],
  ];
  return beast(
    x,
    y,
    size,
    look,
    rimmedLimbs(
      [
        [
          [-62, 10, 32],
          [-60, 54, 21],
          [-56, 104, 18],
        ],
        [
          [58, 10, 32],
          [66, 54, 20],
          [68, 104, 18],
        ],
      ],
      shade,
      COAL,
      8,
    ) +
      rimmed(
        [
          [-116, -40, 11],
          [-134, 0, 10],
          [-130, 46, 16],
        ],
        shade,
        COAL,
        7,
      ) +
      rimmed(
        nearHorn.map(([atX, atY, width]) => [atX - 22, atY - 2, width]),
        horn,
        COAL,
        7,
      ) +
      coated(
        [
          [
            [-88, -26, 74],
            [-20, -18, 84],
            [50, -30, 94],
            [84, -34, 66],
          ],
          [
            [-92, -4, 52],
            [-100, 48, 25],
            [-96, 106, 20],
          ],
          [
            [44, 4, 44],
            [38, 52, 23],
            [40, 106, 20],
          ],
          [
            [84, -40, 66],
            [116, -48, 50],
            [140, -28, 40],
            [158, -6, 32],
          ],
        ],
        colours,
      ) +
      rimmed(nearHorn, horn, COAL, 7) +
      rimmed(
        [
          [104, -58, 13],
          [82, -66, 17],
          [70, -60, 8],
        ],
        shade,
        COAL,
        7,
      ),
    eyeAt(134, -40) + oval(166, -6, 4, 5, COAL) + stroke("M150 10 164 8", 4, COAL),
  );
};

export const goat = (x, y, size, look, colours) => {
  const { shade, horn = "#f0dcb0" } = colours;
  return beast(
    x,
    y,
    size,
    look,
    rimmedLimbs(
      [
        [
          [-34, 6, 20],
          [-30, 42, 13],
          [-30, 82, 11],
        ],
        [
          [36, 6, 20],
          [44, 42, 12],
          [44, 82, 11],
        ],
        [
          [-68, -24, 13],
          [-84, -44, 9],
        ],
      ],
      shade,
      COAL,
      7,
    ) +
      coated(
        [
          [
            [-50, -10, 50],
            [0, -6, 56],
            [42, -16, 54],
          ],
          [
            [-52, 4, 34],
            [-60, 42, 15],
            [-56, 84, 12],
          ],
          [
            [30, 4, 28],
            [26, 42, 14],
            [26, 84, 12],
          ],
          [
            [44, -26, 40],
            [70, -62, 27],
            [82, -62, 27],
            [104, -46, 17],
          ],
        ],
        colours,
      ) +
      rimmed(
        [
          [74, -76, 13],
          [62, -104, 11],
          [36, -114, 5],
        ],
        horn,
        COAL,
        7,
      ) +
      fill("M88-38 100-36 92-12Z", shade) +
      rimmed(
        [
          [64, -64, 9],
          [46, -58, 11],
          [38, -50, 5],
        ],
        shade,
        COAL,
        6,
      ),
    eyeAt(84, -64),
  );
};

export const steed = (x, y, size, look, colours) => {
  const { shade, mane = COAL, long = 24 } = colours;
  return beast(
    x,
    y,
    size,
    look,
    rimmedLimbs(
      [
        [
          [-56, 6, 30],
          [-46, 52, 17],
          [-50, 106, 15],
        ],
        [
          [52, 6, 28],
          [64, 52, 16],
          [62, 106, 15],
        ],
      ],
      shade,
      COAL,
      8,
    ) +
      rimmed(
        [
          [-94, -34, 14],
          [-116, 0, 16],
          [-116, 40, 10],
        ],
        mane,
        COAL,
        5,
      ) +
      coated(
        [
          [
            [-72, -22, 70],
            [-10, -14, 70],
            [54, -24, 74],
          ],
          [
            [-76, -4, 48],
            [-86, 50, 20],
            [-82, 106, 17],
          ],
          [
            [44, 4, 36],
            [38, 52, 18],
            [40, 106, 17],
          ],
          [
            [58, -36, 60],
            [92, -84, 42],
            [104, -104, 36],
          ],
          [
            [100, -102, 38],
            [128, -80, 30],
            [146, -60, 25],
          ],
          [
            [94, -116, 13],
            [90, -116 - long, 12],
            [92, -124 - long * 1.6, 4],
          ],
        ],
        colours,
      ) +
      strokes(
        [0, 1, 2, 3, 4, 5, 6].map((k) => [46 + k * 7, -62 - k * 9, -17, -13]),
        11,
        mane,
      ),
    eyeAt(116, -98) + oval(148, -58, 3, 4, COAL),
  );
};
