import { writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { drawTent, SQUARE_FRAME } from "./tent_drawing.mjs";

const PNG_SIZE = 32;
const [folder = "public"] = process.argv.slice(2);

const tabIcon = drawTent(SQUARE_FRAME);

writeFileSync(join(folder, "painted-tent.svg"), drawTent());
writeFileSync(join(folder, "favicon.svg"), tabIcon);
await sharp(Buffer.from(tabIcon))
  .resize(PNG_SIZE, PNG_SIZE)
  .png({ compressionLevel: 9 })
  .toFile(join(folder, "favicon.png"));
