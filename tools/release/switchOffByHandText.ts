import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

export function switchOffByHandText(): string {
  return `Switch it off by hand, in the project folder on the owner's computer: ${RELEASE_SETTINGS.switchOffCommand}`;
}
