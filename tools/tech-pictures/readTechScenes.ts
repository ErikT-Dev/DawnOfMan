import { readFileSync } from "node:fs";
import type { TechScene } from "./TechScene.ts";

const SCENES_FILE = "art/tech-pictures/scenes.txt";

function sceneOfLine(line: string): TechScene {
  const [card, tech, rock, layout, mainShape, aroundIt, ...others] = line.split(" | ");
  if (
    card === undefined ||
    tech === undefined ||
    rock === undefined ||
    layout === undefined ||
    mainShape === undefined ||
    aroundIt === undefined ||
    others.length > 0
  ) {
    throw new Error(`${SCENES_FILE}: a line needs 6 parts, "${line}" does not have them`);
  }
  return { card: Number(card), tech, rock, layout, mainShape, aroundIt };
}

export function readTechScenes(): ReadonlyArray<TechScene> {
  const [, ...lines] = readFileSync(SCENES_FILE, "utf8").trimEnd().split(/\r?\n/u);
  return lines.map(sceneOfLine);
}
