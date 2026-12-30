import { mkdirSync } from "node:fs";
import { BOX_EDGES, EDGE, edgeColourAt, PANEL_EDGE } from "../button-panels/edge.mjs";
import { FACE, faceColourAt, PANEL_FACE } from "../button-panels/face.mjs";
import { savePicture } from "../button-panels/save_picture.mjs";
import { LIGHT_HIDE, LIGHT_HIDES, lightHideColourAt } from "./light_hide.mjs";
import { PALE_HIDE, paleHideColourAt } from "./pale_hide.mjs";

const [folder = "public"] = process.argv.slice(2);

const BOX_EDGE_WIDTH = 168;

mkdirSync(`${folder}/box-edges`, { recursive: true });
mkdirSync(`${folder}/hide-panels`, { recursive: true });
for (const [name, look] of Object.entries(BOX_EDGES)) {
  await savePicture(`${folder}/box-edges/${name}.webp`, EDGE, BOX_EDGE_WIDTH, edgeColourAt(look));
}
await savePicture(`${folder}/hide-panels/hide.webp`, FACE, FACE.width, faceColourAt(PANEL_FACE));
await savePicture(
  `${folder}/hide-panels/hide-edge.webp`,
  EDGE,
  EDGE.width,
  edgeColourAt(PANEL_EDGE),
);
for (const [name, look] of Object.entries(LIGHT_HIDES)) {
  await savePicture(
    `${folder}/hide-panels/${name}.webp`,
    LIGHT_HIDE,
    LIGHT_HIDE.width,
    lightHideColourAt(look),
  );
}
await savePicture(
  `${folder}/hide-panels/pale-hide.webp`,
  PALE_HIDE,
  PALE_HIDE.width,
  paleHideColourAt,
);
