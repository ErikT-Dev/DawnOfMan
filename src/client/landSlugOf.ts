import type { LandType } from "../shared/LandType";

export function landSlugOf(land: LandType): string {
  return land.toLowerCase().replaceAll(" ", "-");
}
