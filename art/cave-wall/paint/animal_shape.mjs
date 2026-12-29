import { between, closedCurve } from "./curve.mjs";

const STEPS_OF_A_LIMB = 14;
const MIDDLE = [50, 32];

export const createPlacing = (random, { x, y, size, isMirrored = false }, look) => {
  const { bend = 0, turn = 0, longer = 1, taller = 1, swell = 0, lean = 0 } = look;
  const waveAcross = random() * 6;
  const waveDown = random() * 6;
  return ([across, down]) => {
    const swollen = 1 + (down < 62 ? swell * Math.exp(-(((across - 58) / 26) ** 2)) : 0);
    let u = (across - MIDDLE[0]) * longer + 2.4 * Math.sin(down * 0.11 + waveAcross);
    let v = (down - MIDDLE[1]) * taller * swollen + 2.4 * Math.sin(across * 0.09 + waveDown);
    u += lean * v;
    if (bend !== 0) {
      const radius = 50 / bend;
      const angle = u / radius;
      u = Math.sin(angle) * (radius - v);
      v = radius - Math.cos(angle) * (radius - v);
    }
    const side = isMirrored ? -u : u;
    return [
      x + (side * Math.cos(turn) - v * Math.sin(turn)) * size,
      y + (side * Math.sin(turn) + v * Math.cos(turn)) * size,
    ];
  };
};

export const trace = (sheet, points) => {
  sheet.beginPath();
  points.forEach(([x, y], index) => (index === 0 ? sheet.moveTo(x, y) : sheet.lineTo(x, y)));
};

export const fillLimb = (sheet, joints, placeOf, size) => {
  const last = joints.length - 1;
  for (let step = 0; step < last * STEPS_OF_A_LIMB; step++) {
    const joint = Math.floor(step / STEPS_OF_A_LIMB);
    const around = [Math.max(0, joint - 1), joint, joint + 1, Math.min(last, joint + 2)];
    const [across, down, thickness] = [0, 1, 2].map((part) =>
      between(
        ...around.map((index) => joints[index][part]),
        (step % STEPS_OF_A_LIMB) / STEPS_OF_A_LIMB,
      ),
    );
    const [x, y] = placeOf([across, down]);
    sheet.beginPath();
    sheet.arc(x, y, Math.max(0.5, (thickness * size) / 2), 0, 7);
    sheet.fill();
  }
};

export const fillAnimal = (sheet, animal, placeOf, size) => {
  sheet.fillStyle = "#fff";
  trace(sheet, closedCurve(animal.body.map(placeOf)));
  sheet.closePath();
  sheet.fill();
  animal.limbs.forEach((joints) => fillLimb(sheet, joints, placeOf, size));
};
