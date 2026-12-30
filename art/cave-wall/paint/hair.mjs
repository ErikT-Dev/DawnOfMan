import { closedCurve } from "./curve.mjs";

const HAIRS_IN_A_ROW = 26;

const fillTriangle = (sheet, corners) => {
  sheet.beginPath();
  corners.forEach(([x, y], index) => (index === 0 ? sheet.moveTo(x, y) : sheet.lineTo(x, y)));
  sheet.fill();
};

export const paintHair = (sheet, random, { rows = [], length, placeOf, size, isMirrored }) => {
  const side = isMirrored ? 1 : -1;
  for (const [fromAcross, fromDown, toAcross, toDown] of rows) {
    for (let hair = 0; hair < HAIRS_IN_A_ROW; hair++) {
      const along = (hair + random()) / HAIRS_IN_A_ROW;
      const reach = length * (0.6 + random() * 0.8) * size;
      const width = 1.5 * size * (0.6 + random() * 0.6);
      const [x, y] = placeOf([
        fromAcross + (toAcross - fromAcross) * along,
        fromDown + (toDown - fromDown) * along,
      ]);
      fillTriangle(sheet, [
        [x - width / 2, y],
        [x + width / 2, y],
        [x + side * 0.3 * reach, y + reach],
      ]);
    }
  }
};

const meanOf = (outline, axis) =>
  outline.reduce((sum, point) => sum + point[axis] / outline.length, 0);

const outwardFrom = ([x, y], along, [middleX, middleY]) => {
  const isOutward = -along[1] * (x - middleX) + along[0] * (y - middleY) >= 0;
  return isOutward ? [-along[1], along[0]] : [along[1], -along[0]];
};

export const paintBristles = (sheet, random, { animal, placeOf, size }) => {
  if (animal.bristles === undefined) {
    return;
  }
  const [from, to] = animal.bristles;
  const outline = closedCurve(animal.body.map(placeOf));
  const middle = [meanOf(outline, 0), meanOf(outline, 1)];
  sheet.fillStyle = "#fff";
  for (let index = Math.trunc(from * outline.length); index < to * outline.length; index++) {
    if (Math.sin(index * 0.5) + random() * 1.6 < 0.25) {
      continue;
    }
    const [x, y] = outline[index];
    const [nextX, nextY] = outline[index + 1];
    const step = Math.hypot(nextX - x, nextY - y) || 1;
    const along = [(nextX - x) / step, (nextY - y) / step];
    const outward = outwardFrom([x, y], along, middle);
    const length = size * (1 + 3 * random() * random());
    const width = size * (0.7 + 0.8 * random());
    const cornerAt = (forward, out) => [
      x + along[0] * forward + outward[0] * out,
      y + along[1] * forward + outward[1] * out,
    ];
    fillTriangle(sheet, [
      cornerAt(-width, -2 * size),
      cornerAt(width, -2 * size),
      cornerAt(-1.5 * length, length),
    ]);
  }
};
