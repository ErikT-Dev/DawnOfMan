import type { LandType } from "../shared/LandType";
import { landSlugOf } from "./landSlugOf";

export function landColourToken(land: LandType): string {
  return `--colour-land-${landSlugOf(land)}`;
}
