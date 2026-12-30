import { trace } from "./animal_shape.mjs";
import { openCurve } from "./curve.mjs";

const FEATHERS = [-1, 0, 1];

export const paintHunter = (layer, { pose, x, y, size, isMirrored = false }) => {
  const placeOf = ([across, down]) => [x + (isMirrored ? -across : across) * size, y + down * size];
  const draw = (points, width) => {
    layer.lineWidth = width * 1.25 * size;
    trace(layer, points.map(placeOf));
    layer.stroke();
  };
  const [headAcross, headDown] = pose.head;
  layer.save();
  layer.strokeStyle = "#fff";
  layer.fillStyle = "#fff";
  draw(pose.trunk, 5.4);
  pose.limbs.forEach((limb) => draw(limb, 2.7));
  draw(pose.weapon, 1.1);
  layer.beginPath();
  layer.ellipse(...placeOf(pose.head), 3.4 * size, 4 * size, 0, 0, 7);
  layer.fill();
  if (pose.bow !== undefined) {
    draw(openCurve(pose.bow), 1.4);
  }
  FEATHERS.forEach((feather) => {
    const tip = [headAcross - 3 + 2.6 * feather, headDown - 10 - Math.abs(feather)];
    draw([[headAcross, headDown - 3], tip], 0.9);
  });
  layer.restore();
};
