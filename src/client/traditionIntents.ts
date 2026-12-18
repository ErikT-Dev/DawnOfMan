import type { PlayerView } from "../shared/PlayerView";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import { TRADITIONS } from "../shared/TRADITIONS";
import type { TribeView } from "../shared/TribeView";
import { hexNameAt } from "./hexNameAt";
import type { IntentButton } from "./IntentButton";

function homeTerrainButtons(view: PlayerView, tribe: TribeView): ReadonlyArray<IntentButton> {
  const places = tribe.units
    .filter(({ kind }) => kind === "Human")
    .map(({ at }) => at)
    .filter((at, index, all) => all.indexOf(at) === index);
  return places.map((at) => ({
    name: `Adopt Choose home terrain on ${hexNameAt(view, at)}`,
    intent: { type: "adopt_tradition", tradition: "Choose home terrain", at },
  }));
}

export function traditionIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<IntentButton> {
  return TRADITIONS.filter(
    (tradition) => tribe.traditions[tradition] < TRADITION_TIMES[tradition],
  ).flatMap((tradition) =>
    tradition === "Choose home terrain"
      ? homeTerrainButtons(view, tribe)
      : [{ name: `Adopt ${tradition}`, intent: { type: "adopt_tradition", tradition } }],
  );
}
