import type { PlayerView } from "../shared/PlayerView";
import type { Tradition } from "../shared/Tradition";
import type { TribeView } from "../shared/TribeView";
import { hexNameAt } from "./hexNameAt";
import type { IntentButton } from "./IntentButton";

function homeTerrainButtons(view: PlayerView, tribe: TribeView): ReadonlyArray<IntentButton> {
  const places = tribe.units
    .filter(({ kind }) => kind === "Human")
    .map(({ at }) => at)
    .filter((at, index, all) => all.indexOf(at) === index);
  return places.map((at) => ({
    name: `Adopt on ${hexNameAt(view, at)}`,
    intent: { type: "adopt_tradition", tradition: "Choose home terrain", at },
  }));
}

export function adoptButtonsOf(
  view: PlayerView,
  tribe: TribeView,
  tradition: Tradition,
): ReadonlyArray<IntentButton> {
  return tradition === "Choose home terrain"
    ? homeTerrainButtons(view, tribe)
    : [{ name: "Adopt", intent: { type: "adopt_tradition", tradition } }];
}
