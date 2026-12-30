import { writeFileSync } from "node:fs";
import { drawTent } from "./tent_drawing.mjs";

const [file = "public/painted-tent.svg"] = process.argv.slice(2);

writeFileSync(file, drawTent());
