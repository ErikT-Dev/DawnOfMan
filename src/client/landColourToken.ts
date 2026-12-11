import type { LandType } from "../shared/LandType";

export function landColourToken(land: LandType): string {
  return `--colour-land-${land.toLowerCase().replaceAll(" ", "-")}`;
}
