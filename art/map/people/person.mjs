import { closed, colour, SOOT } from "../paint/brush.mjs";
import { createFigure } from "../pieces/figure.mjs";
import { bodyPartsOf } from "./bodyParts.mjs";
import { PIGMENTS } from "./PIGMENTS.mjs";
import { paintTrimmings } from "./trimmings.mjs";

const PALE_OUTLINE = 4.4;
const DARK_OUTLINE = 2.1;
const INNER_OUTLINE = 0.9;

const paintPart = (figure, part, extra, style = part.style) => {
  if (part.kind === "limb") {
    figure.limb(part.path, extra, style);
    return;
  }
  if (part.kind === "line") {
    figure.line(part.points, part.width + 2 * extra, style);
    return;
  }
  figure.fill(part.points, style);
  if (extra > 0) {
    figure.line(closed(part.points), 2 * extra, style);
  }
};

export const paintPerson = (brush, random, { role, pose, tribe, x, y, size }) => {
  const figure = createFigure(brush, { x, y, size });
  brush.shadow(x + 3, y, pose.shadowLength * size, 6 * size, 0.95);
  const parts = bodyPartsOf(role, pose, tribe.cloth);
  const paleOutline = colour(PIGMENTS.bone, pose.outlineBrightness);
  parts.forEach((part) => paintPart(figure, part, PALE_OUTLINE, paleOutline));
  parts.forEach((part) => paintPart(figure, part, DARK_OUTLINE, colour(SOOT)));
  for (const part of parts) {
    if (part.kind !== "limb") {
      paintPart(figure, part, INNER_OUTLINE, colour(SOOT));
    }
    paintPart(figure, part, 0);
  }
  paintTrimmings({ figure, random, role, tribe, pose });
};
