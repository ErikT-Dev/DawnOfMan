import { createPlacing, fillAnimal, fillLimb, trace } from "./animal_shape.mjs";
import { closedCurve, openCurve } from "./curve.mjs";
import { paintBristles, paintHair } from "./hair.mjs";
import { createSheet } from "./layers.mjs";

const BACK_SHARE = 0.55;
const HAIR_LENGTH = 5;
const SHADED_HAIR_LENGTH = 6;
const DARK_SPOT = ["rgba(255,255,255,0.8)", "rgba(255,255,255,0.5)", "rgba(255,255,255,0)"];
const WORN_PATCH = ["rgba(0,0,0,0.5)", "rgba(0,0,0,0.42)", "rgba(0,0,0,0)"];

const fillFading = (sheet, [across, down, reach], colours, { placeOf, size }) => {
  const [x, y] = placeOf([across, down]);
  const radius = reach * size;
  const fading = sheet.createRadialGradient(x, y, 0, x, y, radius);
  colours.forEach((colour, index) => fading.addColorStop(index / 2, colour));
  sheet.fillStyle = fading;
  sheet.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
};

const scratchOut = (sheet, { animal, placeOf, size }) => {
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
  const patches = animal.wornPatches ?? [];
  patches.forEach((patch) => fillFading(sheet, patch, WORN_PATCH, { placeOf, size }));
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

const shadeOf = (whole, random, beast) => {
  const { animal, placeOf, size } = beast;
  const sheet = createSheet();
  animal.darkSpots.forEach((spot) => fillFading(sheet, spot, DARK_SPOT, beast));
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
  sheet.fillStyle = "rgba(255,255,255,0.4)";
  paintHair(sheet, random, { ...beast, rows: animal.hair, length: SHADED_HAIR_LENGTH });
  sheet.globalCompositeOperation = "destination-in";
  sheet.drawImage(whole, 0, 0);
  return sheet.canvas;
};

const wholeOf = (random, beast) => {
  const { animal, placeOf, size } = beast;
  const sheet = createSheet();
  fillAnimal(sheet, animal, placeOf, size);
  const length = animal.hairLength ?? HAIR_LENGTH;
  paintHair(sheet, random, { ...beast, rows: animal.hair, length });
  scratchOut(sheet, beast);
  return sheet.canvas;
};

const paintTusks = (layer, { animal, placeOf, size }) => {
  layer.fillStyle = "#fff";
  animal.tusks?.forEach((joints) => fillLimb(layer, joints, placeOf, size));
};

export const paintAnimal = (layers, random, painted) => {
  const { animal, pigment, strength = 0.95, shadePigment = "coal", look = {}, ...place } = painted;
  const beast = { ...place, animal, placeOf: createPlacing(random, place, look) };
  const whole = wholeOf(random, beast);
  Object.entries(layers)
    .filter(([name]) => name !== pigment)
    .forEach(([, layer]) => clearUnder(layer, whole));
  const layer = layers[pigment];
  layer.save();
  layer.globalAlpha = strength;
  layer.drawImage(whole, 0, 0);
  layer.restore();
  layers[shadePigment].drawImage(shadeOf(whole, random, beast), 0, 0);
  paintBristles(layers[shadePigment], random, beast);
  paintTusks(layers.chalk, beast);
};
