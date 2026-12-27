import { techFileName } from "../shared/techFileName";
import paintedTechs from "./paintedTechs.json";

const PAINTED_TECHS: ReadonlyArray<string> = paintedTechs;

export function techPictureUrl(techName: string, size: "small" | "large"): string | null {
  const file = techFileName(techName);
  return PAINTED_TECHS.includes(file) ? `/tech-pictures/${size}/${file}.webp` : null;
}
