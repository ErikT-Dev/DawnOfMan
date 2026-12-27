import { techFileName } from "../shared/techFileName";

export function techPictureUrl(techName: string, size: "small" | "large"): string {
  return `/tech-pictures/${size}/${techFileName(techName)}.webp`;
}
