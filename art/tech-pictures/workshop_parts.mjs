import { chance, COAL, dots, oval, spray, stroke, strokes } from "./paint.mjs";
import { around, limb, placed } from "./shapes.mjs";
import { inked, rimmed } from "./small_parts.mjs";

export const bar = (x, y, toX, toY, width, colour, extra = 8, rim = COAL) =>
  rimmed(
    [
      [x, y, width],
      [toX, toY, width],
    ],
    colour,
    rim,
    extra,
  );

export const box = (x, y, w, h, colour, light = "", width = 8) =>
  inked(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, colour, light, width);

export const puffs = (circles, colour, rim = COAL, extra = 6) =>
  circles.map(([x, y, r]) => oval(x, y, r + extra, r + extra, rim)).join("") +
  circles.map(([x, y, r]) => oval(x, y, r, r, colour)).join("");

export const wheel = (x, y, r, count, { wood, light, hub = light, from = 0 }) => {
  const rim = r * 0.17;
  const ring = (width, colour) => {
    const at = r - rim / 2;
    return stroke(
      `M${x - at} ${y}a${at} ${at} 0 1 1 ${at * 2} 0a${at} ${at} 0 1 1 ${-at * 2} 0Z`,
      width,
      colour,
    );
  };
  return (
    around(count, x, y, r * 0.86, r * 0.86, from, from + Math.PI * 2)
      .map(([toX, toY]) => bar(x, y, toX, toY, r * 0.12, wood, r * 0.07))
      .join("") +
    ring(rim + r * 0.09, COAL) +
    ring(rim, wood) +
    ring(rim * 0.25, light) +
    oval(x, y, r * 0.24, r * 0.24, COAL) +
    oval(x, y, r * 0.19, r * 0.19, wood) +
    oval(x, y, r * 0.09, r * 0.09, hub)
  );
};

export const molten = (points, rim = "#a81c0c", middle = "#f8901c", core = "#fff0a8") =>
  [
    [1.35, rim],
    [1, middle],
    [0.42, core],
  ]
    .map(([part, colour]) =>
      limb(
        points.map(([x, y, width]) => [x, y, width * part]),
        colour,
      ),
    )
    .join("");

export const sparks = (
  seed,
  count,
  x,
  y,
  rx,
  ry,
  colour = "#ffd860",
  from = 0,
  to = Math.PI * 2,
) => {
  const next = chance(seed);
  const points = Array.from({ length: count }, () => {
    const angle = from + next() * (to - from);
    const part = 0.45 + next() * 0.55;
    return [
      x + Math.cos(angle) * rx * part,
      y + Math.sin(angle) * ry * part,
      Math.cos(angle),
      Math.sin(angle),
    ];
  });
  return (
    strokes(
      points
        .filter((unused, k) => k % 2 === 0)
        .map(([atX, atY, dx, dy]) => [atX, atY, dx * 16, dy * 16]),
      4.5,
      colour,
    ) +
    dots(
      points.filter((unused, k) => k % 2 === 1),
      4.5,
      colour,
    )
  );
};

export const coals = (seed, count, x, y, w, h, size = 15) => {
  const next = chance(seed);
  return Array.from({ length: count }, (unused, k) => {
    const [atX, atY, r] = [x + next() * w, y + next() * h, size * (0.7 + next() * 0.6)];
    const colour = ["#2a1410", "#e8501c", "#1c100c", "#f8a02c", "#3a1a12"][k % 5];
    return oval(atX, atY, r + 3, r * 0.8 + 3, "#120a08") + oval(atX, atY, r, r * 0.8, colour);
  }).join("");
};

export const bellows = (x, y, size, turn, colour, flip = 1) =>
  placed(
    x,
    y,
    size,
    turn,
    bar(84, 0, 150, 0, 15, "#5a5f68") +
      inked(
        "M-90-54C-40-74 40-50 92-12V12C40 50-40 74-90 54-104 20-104-20-90-54Z",
        colour,
        spray(-30, -34, 80, 34, "#f0b070", 0.8),
        9,
      ) +
      stroke("M-54-52Q-40 0-54 52M-20-48Q-6 0-20 48M16-36Q28 0 16 36", 7, COAL) +
      bar(-92, -40, -150, -58, 12, "#d89c50") +
      bar(-92, 40, -150, 58, 12, "#d89c50"),
    flip,
  );
