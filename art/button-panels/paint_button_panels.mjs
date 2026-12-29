import { mkdirSync } from "node:fs";
import { BUTTON_EDGES, EDGE, edgeColourAt } from "./edge.mjs";
import { BUTTON_FACES, FACE, faceColourAt } from "./face.mjs";
import { savePicture } from "./save_picture.mjs";

const [folder = "public/button-panels"] = process.argv.slice(2);

const FACE_WIDTH = 360;
const EDGE_WIDTH = 168;

mkdirSync(folder, { recursive: true });
for (const [name, look] of Object.entries(BUTTON_FACES)) {
  await savePicture(`${folder}/${name}.webp`, FACE, FACE_WIDTH, faceColourAt(look));
}
for (const [name, look] of Object.entries(BUTTON_EDGES)) {
  await savePicture(`${folder}/${name}-edge.webp`, EDGE, EDGE_WIDTH, edgeColourAt(look));
}
