import { BLOOD, BRIGHT, fill, oval, shaded, spray } from "./paint.mjs";

export const flame = (x, y, s, outer, middle, inner) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${fill("M0 0C-34 0-44-24-34-46-28-60-26-66-28-80-14-72-10-62-9-52-4-70 4-92-4-120 22-102 26-74 24-58 30-64 32-72 31-80 46-58 44-34 36-18 28-4 14 0 0 0Z", outer)}${fill("M1 0C-20 0-27-16-20-32-14-44-10-48-9-60 2-50 5-42 4-34 10-42 12-54 10-66 26-48 28-22 20-10 14-2 8 0 1 0Z", middle)}${fill("M2 0C-9 0-13-10-8-19-4-26-1-30 0-38 10-28 14-14 10-6 8-1 6 0 2 0Z", inner)}</g>`;

export const stone = (x, y, rx, ry, dark, light) =>
  shaded(oval(x, y, rx, ry, dark), spray(x - rx * 0.3, y - ry * 0.5, rx, ry, light, 0.9));
export const blaze = (x, y, size) =>
  shaded(
    flame(x, y, size, BLOOD, BLOOD, BLOOD),
    `<g filter="url(#melt)">${flame(x, y, size, BLOOD, BRIGHT, "#f0e0bd")}</g>`,
  );
