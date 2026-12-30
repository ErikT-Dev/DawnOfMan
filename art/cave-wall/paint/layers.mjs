import { PIGMENTS } from "../PIGMENTS.mjs";
import { WALL_SIZE } from "../WALL_SIZE.mjs";

export const createSheet = () => {
  const canvas = document.createElement("canvas");
  canvas.width = WALL_SIZE.width;
  canvas.height = WALL_SIZE.height;
  const sheet = canvas.getContext("2d");
  sheet.lineCap = "round";
  sheet.lineJoin = "round";
  return sheet;
};

const createLayer = () => {
  const layer = createSheet();
  layer.fillStyle = "#000";
  layer.fillRect(0, 0, WALL_SIZE.width, WALL_SIZE.height);
  return layer;
};

export const createLayers = () =>
  Object.fromEntries(PIGMENTS.map(({ name }) => [name, createLayer()]));
