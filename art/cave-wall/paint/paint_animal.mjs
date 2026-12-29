import { createPlacing, fillAnimal, trace } from "./animal_shape.mjs";
import { closedCurve, openCurve } from "./curve.mjs";
import { createSheet } from "./layers.mjs";

const BACK_SHARE = 0.55;

const scratchOut = (sheet, animal, placeOf, size) => {
  sheet.globalCompositeOperation = "destination-out";
  sheet.strokeStyle = "rgba(0,0,0,0.8)";
  sheet.lineWidth = 0.8 * size;
  animal.cuts.forEach((cut) => {
    trace(sheet, openCurve(cut.map(placeOf)));
    sheet.stroke();
  });
  animal.eyes.forEach((eye) => {
    sheet.beginPath();
    sheet.ellipse(...placeOf(eye), 1.5 * size, size, 0, 0, 7);
    sheet.fill();
  });
};

const clearUnder = (layer, whole) => {
  const hole = createSheet();
  hole.drawImage(whole, 0, 0);
  hole.globalCompositeOperation = "source-in";
  hole.fillStyle = "#000";
  hole.fillRect(0, 0, whole.width, whole.height);
  layer.save();
  layer.globalAlpha = 0.9;
  layer.drawImage(hole.canvas, 0, 0);
  layer.restore();
};

const darken = (sheet, [across, down, reach], placeOf, size) => {
  const [x, y] = placeOf([across, down]);
  const radius = reach * size;
  const fading = sheet.createRadialGradient(x, y, 0, x, y, radius);
  fading.addColorStop(0, "rgba(255,255,255,0.8)");
  fading.addColorStop(0.5, "rgba(255,255,255,0.5)");
  fading.addColorStop(1, "rgba(255,255,255,0)");
  sheet.fillStyle = fading;
  sheet.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
};

const shadeOf = (whole, animal, placeOf, size) => {
  const sheet = createSheet();
  animal.darkSpots.forEach((spot) => darken(sheet, spot, placeOf, size));
  const outline = closedCurve(animal.body.map(placeOf));
  const back = Math.trunc(outline.length * BACK_SHARE);
  sheet.lineCap = "butt";
  sheet.lineJoin = "miter";
  sheet.filter = `blur(${1.6 * size}px)`;
  sheet.strokeStyle = "rgba(255,255,255,0.6)";
  sheet.lineWidth = 6 * size;
  trace(sheet, outline.slice(0, back));
  sheet.stroke();
  sheet.strokeStyle = "rgba(255,255,255,0.38)";
  sheet.lineWidth = 4 * size;
  trace(sheet, outline.slice(back));
  sheet.stroke();
  sheet.filter = "none";
  sheet.globalCompositeOperation = "destination-in";
  sheet.drawImage(whole, 0, 0);
  return sheet.canvas;
};

export const paintAnimal = (layers, random, { animal, pigment, look = {}, ...place }) => {
  const { size } = place;
  const placeOf = createPlacing(random, place, look);
  const sheet = createSheet();
  fillAnimal(sheet, animal, placeOf, size);
  scratchOut(sheet, animal, placeOf, size);
  const whole = sheet.canvas;
  Object.entries(layers)
    .filter(([name]) => name !== pigment)
    .forEach(([, layer]) => clearUnder(layer, whole));
  const layer = layers[pigment];
  layer.save();
  layer.globalAlpha = 0.95;
  layer.drawImage(whole, 0, 0);
  layer.restore();
  layers.coal.drawImage(shadeOf(whole, animal, placeOf, size), 0, 0);
};
