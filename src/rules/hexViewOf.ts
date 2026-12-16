import type { EventCard } from "../shared/EventCard";
import type { HexView } from "../shared/HexView";
import { eventSpotsOf } from "./eventSpotsOf";
import { hexEffectOf } from "./hexEffectOf";
import { hexForagedBy } from "./hexForagedBy";
import { isPlentyChoiceHex } from "./isPlentyChoiceHex";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";

const NO_FORAGER: Pick<Tribe, "settlementBirthHex"> = { settlementBirthHex: null };

export function hexViewOf(
  hex: MapHex,
  events: ReadonlyArray<EventCard>,
  forager: Pick<Tribe, "settlementBirthHex"> = NO_FORAGER,
): HexView {
  if (!hex.isFaceUp) {
    return { kind: "face_down", at: hex.at };
  }
  return {
    kind: "face_up",
    at: hex.at,
    hex: hex.hex,
    land: hex.land,
    forage: hex.forage,
    extra: hex.extra,
    effect: hexEffectOf(hex.hex),
    exhaustedBy: hex.exhaustedBy,
    isRecovered: hex.isRecovered,
    eventSpots: eventSpotsOf(events, hex),
    needsPlentyChoice: isPlentyChoiceHex(events, hexForagedBy(forager, hex)),
  };
}
