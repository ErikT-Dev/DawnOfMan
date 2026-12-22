import type { DomesticatedHex } from "../shared/DomesticatedHex";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";

export function domesticationOnHex(
  view: PlayerView,
  at: HexKey,
): { readonly seat: Seat; readonly domesticated: DomesticatedHex } | null {
  for (const tribe of view.tribes) {
    const domesticated = tribe.domesticated.find((candidate) => candidate.at === at);
    if (domesticated !== undefined) {
      return { seat: tribe.seat, domesticated };
    }
  }
  return null;
}
