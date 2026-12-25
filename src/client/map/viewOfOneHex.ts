import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";

export function viewOfOneHex(view: PlayerView, at: HexKey): PlayerView {
  return {
    ...view,
    hexes: view.hexes.filter((hex) => hex.at === at),
    tribes: view.tribes.map((tribe) => ({
      ...tribe,
      units: tribe.units.filter((unit) => unit.at === at),
      settlements: tribe.settlements.filter((settlement) => settlement.at === at),
      domesticated: tribe.domesticated.filter((domesticated) => domesticated.at === at),
    })),
  };
}
