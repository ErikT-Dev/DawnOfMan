import { hasEnoughIconContrast } from "../shared/hasEnoughIconContrast";
import { PLAYER_ICON_PICTURES } from "../shared/PLAYER_ICON_PICTURES";
import type { PlayerIcon } from "../shared/PlayerIcon";
import { randomHex } from "./randomHex";
import { randomItemOf } from "./randomItemOf";

const BYTES_PER_COLOR = 3;

function randomColors(): Pick<PlayerIcon, "color" | "background"> {
  return {
    color: `#${randomHex(BYTES_PER_COLOR)}`,
    background: `#${randomHex(BYTES_PER_COLOR)}`,
  };
}

export function randomPlayerIcon(): PlayerIcon {
  let colors = randomColors();
  while (!hasEnoughIconContrast(colors)) {
    colors = randomColors();
  }
  return { picture: randomItemOf(PLAYER_ICON_PICTURES), ...colors };
}
