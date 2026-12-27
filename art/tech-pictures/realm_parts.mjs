import { steed } from "./beasts.mjs";
import { face } from "./figures.mjs";
import { COAL, CREAM, fill, oval, spray, stroke } from "./paint.mjs";
import { placed } from "./shapes.mjs";
import { inked, rimmed, rimmedLimbs } from "./small_parts.mjs";

export const helmet = (metal, crest) =>
  stroke("M-46-166C-58-250 0-264 36-238", 30, COAL) +
  stroke("M-46-166C-58-250 0-264 36-238", 18, crest) +
  inked("M-38-164C-42-246 44-246 44-194L22-200-12-200-18-160Z", metal, "", 8);

const sleeved = ([elbow, hand], from, skin, robe) =>
  rimmed(
    [
      [...elbow, 17],
      [...hand, 15],
    ],
    skin,
  ) +
  rimmed(
    [
      [...from, 26],
      [...elbow, 22],
    ],
    robe,
  );

const STEP = [
  [
    [-8, -84, 32],
    [-22, -44, 22],
    [-40, -6, 16],
    [-20, 0, 12],
  ],
  [
    [10, -84, 32],
    [28, -46, 22],
    [28, -6, 16],
    [48, 0, 12],
  ],
];
const TUNIC = "M-24-156C-32-120-36-92-42-62H42C40-94 34-130 26-156 10-166-12-166-24-156Z";
export const fighter = (x, y, size, look, colours) => {
  const { tunic, trim = CREAM, skin = "#a85a30", light = "#f0b070", arms = [], cap = "" } = colours;
  const { legs = STEP, shield = "", held = "" } = colours;
  const head = face({ ...colours, look: 1, skin, light, at: [4, -186], size: 0.9 });
  const far = arms.slice(0, -1).map((arm) => sleeved(arm, [2, -138], skin, tunic));
  const near = arms.slice(-1).map((arm) => sleeved(arm, [2, -138], skin, tunic));
  return {
    paint: placed(
      x,
      y,
      size,
      0,
      far.join("") +
        rimmedLimbs(legs, skin) +
        inked(
          TUNIC,
          tunic,
          spray(12, -120, 28, 50, light, 0.4) + stroke("M-40-96H40M-44-68H44", 9, trim),
          8,
        ) +
        head.paint +
        cap +
        held +
        near.join("") +
        shield,
      look,
    ),
    lines: placed(x, y, size, 0, head.lines, look),
  };
};

export const battlements = (x, y, w, h, count, colour, light, joint) => {
  const step = w / (count * 2 - 1);
  const teeth = Array.from(
    { length: count },
    (unused, k) =>
      `H${x + step * (k * 2 + 1)}${k === count - 1 ? "" : `V${y + step}H${x + step * (k * 2 + 2)}V${y}`}`,
  ).join("");
  const course = step * 0.9;
  const rows = Array.from({ length: Math.ceil(h / course) }, (unused, k) => y + step + k * course);
  const joints = rows
    .map((level, row) => {
      const ends = Array.from(
        { length: count + 1 },
        (unused, k) => `M${x + step * (k * 2 + (row % 2))} ${level}v${course}`,
      );
      return `M${x} ${level}h${w}${ends.join("")}`;
    })
    .join("");
  return inked(
    `M${x} ${y + h}V${y}${teeth}V${y + h}Z`,
    colour,
    spray(x + w * 0.35, y + h * 0.3, w * 0.5, h * 0.5, light, 0.7) + stroke(joints, 4.5, joint),
    10,
  );
};

export const GALLOP = {
  near: [
    [
      [-74, -8, 50],
      [-112, 38, 21],
      [-160, 56, 15],
    ],
    [
      [50, 0, 38],
      [102, 20, 19],
      [148, 8, 15],
    ],
  ],
  far: [
    [
      [-58, 0, 30],
      [-84, 50, 17],
      [-128, 86, 14],
    ],
    [
      [58, 4, 28],
      [92, 46, 16],
      [134, 60, 14],
    ],
  ],
};

export const rider = (x, y, size, look, horse, colours) => {
  const { robe, trim = CREAM, skin = "#a85a30", light = "#f0b070", arms = [], cap = "" } = colours;
  const { cloth = "", held = "", bend = 0 } = colours;
  const mount = steed(0, 0, 1, 1, horse);
  const lean = (art) => placed(-6, -46, 1, bend, art);
  const head = face({ ...colours, look: 1, skin, light, at: [8, -112], size: 0.82 });
  return {
    paint: placed(
      x,
      y,
      size,
      0,
      mount.paint +
        cloth +
        lean(
          arms
            .slice(0, -1)
            .map((arm) => sleeved(arm, [4, -66], skin, robe))
            .join(""),
        ) +
        rimmed(
          [
            [-4, -46, 34],
            [30, -12, 26],
            [16, 38, 17],
            [36, 44, 13],
          ],
          skin,
        ) +
        lean(
          inked(
            "M-24-78C-28-40-32-10-30 12Q0 24 32 8C30-30 28-60 22-80 8-90-12-90-24-78Z",
            robe,
            spray(8, -40, 24, 40, light, 0.4) + stroke("M-32-10Q0 2 32-12", 8, trim),
            8,
          ) +
            head.paint +
            placed(4, 56, 0.9, 0, cap) +
            held +
            arms
              .slice(-1)
              .map((arm) => sleeved(arm, [2, -66], skin, robe))
              .join(""),
        ),
      look,
    ),
    lines: placed(x, y, size, 0, mount.lines + lean(head.lines), look),
  };
};

export const roundShield = (x, y, r, colour, boss) =>
  oval(x, y, r + 5, r + 5, COAL) +
  oval(x, y, r, r, colour) +
  stroke(`M${x - r * 0.72} ${y}a${r * 0.72} ${r * 0.72} 0 1 1 0 .1Z`, r * 0.12, boss) +
  oval(x, y, r * 0.28, r * 0.28, boss);

export const spearAt = (x, y, toX, toY, metal = "#c8d0d8", wood = "#8a5028") => {
  const turn = (Math.atan2(toY - y, toX - x) * 180) / Math.PI;
  return (
    rimmed(
      [
        [x, y, 8],
        [toX, toY, 8],
      ],
      wood,
      COAL,
      6,
    ) +
    placed(
      toX,
      toY,
      1,
      turn,
      fill("M-8 0 6-13 40 0 6 13Z", metal, `stroke="${COAL}" stroke-width="6"`),
    )
  );
};
