import { beginMorning } from "../../src/rules/beginMorning.ts";
import { createMatch } from "../../src/rules/createMatch.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { GivenTribe } from "../../src/rules/GivenTribe.ts";
import type { PlayerCount } from "../../src/rules/PlayerCount.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import type { SimulatedStart } from "./SimulatedStart.ts";
import { STOCKED_TRIBE } from "./STOCKED_TRIBE.ts";

function stockedTribe(tribe: Tribe): GivenTribe {
  return {
    units: tribe.units.map((unit, index) => ({
      at: unit.at,
      kind: STOCKED_TRIBE.unitKinds[index] ?? "Human",
    })),
    unlocked: STOCKED_TRIBE.unlocked,
    strength: STOCKED_TRIBE.strength,
    upgrades: STOCKED_TRIBE.upgrades,
    resources: STOCKED_TRIBE.resources,
  };
}

export function startStateFor(
  players: PlayerCount,
  seed: number,
  start: SimulatedStart,
): GameState {
  const dealt = createMatch(players, seed).state;
  if (start === "dealt") {
    return dealt;
  }
  const tribes = Object.fromEntries(dealt.tribes.map((tribe) => [tribe.seat, stockedTribe(tribe)]));
  return beginMorning(createStateFromGiven({ players, seed, tribes }));
}
