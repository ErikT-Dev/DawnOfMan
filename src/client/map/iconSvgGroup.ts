import type { GameIconName } from "../icons/GameIconName";
import { gameIconMarkup } from "../icons/gameIconMarkup";

type IconPlace = {
  readonly centreX: number;
  readonly centreY: number;
  readonly size: number;
  readonly colour: string;
};

const ICON_VIEW_BOX = 24;

export function iconSvgGroup(name: GameIconName, place: IconPlace): string {
  const scale = place.size / ICON_VIEW_BOX;
  const left = place.centreX - place.size / 2;
  const top = place.centreY - place.size / 2;
  return `<g color="${place.colour}" transform="translate(${String(left)} ${String(top)}) scale(${String(scale)})">${gameIconMarkup(name)}</g>`;
}
