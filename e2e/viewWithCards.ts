import { viewFor } from "../src/rules/viewFor";
import type { HeldCard } from "../src/shared/HeldCard";
import type { MasterTarget } from "../src/shared/MasterTarget";
import type { PlayerView } from "../src/shared/PlayerView";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";

type Cards = {
  readonly row: ReadonlyArray<number>;
  readonly held: ReadonlyArray<HeldCard>;
  readonly masterTargets: ReadonlyArray<MasterTarget>;
};

export function viewWithCards({ row, held, masterTargets }: Cards): PlayerView {
  const state = partlyDiscoveredIsland();
  const view = viewFor(state, state.turn, 0);
  return {
    ...view,
    cardRow: row,
    tribes: view.tribes.map((tribe) =>
      tribe.seat === view.seat ? { ...tribe, cards: held, masterTargets } : tribe,
    ),
  };
}
