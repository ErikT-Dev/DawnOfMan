import type { PlayerIconPicture } from "../shared/PlayerIconPicture";

export function iconPictureName(picture: PlayerIconPicture): string {
  const words = picture.replaceAll("-", " ");
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}`;
}
