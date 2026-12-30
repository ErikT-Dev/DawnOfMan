import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { UNIT_ACTION_REASON_TEXTS } from "./UNIT_ACTION_REASON_TEXTS";
import { whyNotText } from "./whyNotText";

const ON_INHOSPITABLE = "No unit can forage or hunt on an Inhospitable tile.";

function isInhospitable(view: PlayerView, at: HexKey): boolean {
  return view.hexes.some(
    (hex) => hex.at === at && hex.kind === "face_up" && hex.eventSpot === "Inhospitable",
  );
}

export function whyUnitCannot(
  view: PlayerView,
  at: HexKey,
  { action, check }: UnitActionCheck,
): string | null {
  const texts = UNIT_ACTION_REASON_TEXTS[action];
  const onEvent = { cannot_forage: ON_INHOSPITABLE, cannot_hunt: ON_INHOSPITABLE };
  return whyNotText(check, isInhospitable(view, at) ? { ...texts, ...onEvent } : texts);
}
