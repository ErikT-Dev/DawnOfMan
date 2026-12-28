import type { ForageAction } from "../../src/rules/ForageAction.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { gainWhatFits } from "../../src/rules/gainWhatFits.ts";
import { hexForagedBy } from "../../src/rules/hexForagedBy.ts";
import { plentyGainOf } from "../../src/rules/plentyGainOf.ts";
import { techForageGainsOf } from "../../src/rules/techForageGainsOf.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { tribeAfterScoutingPaid } from "../../src/rules/tribeAfterScoutingPaid.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { shownPriceOf } from "./shownPriceOf.ts";

function withForageGains(state: GameState, paid: Tribe, action: ForageAction): Tribe {
  const mapHex = state.hexes.find(({ at }) => at === action.at);
  if (mapHex === undefined) {
    return paid;
  }
  const hex = hexForagedBy(paid, mapHex);
  const plenty = plentyGainOf(state.events, hex, action.choice);
  const gains = [
    ...techForageGainsOf(paid, hex, state.hexes),
    ...(plenty.ok ? [plenty.value] : []),
  ];
  return gainWhatFits(
    paid,
    gains.map(({ Food: food = 0, Health: health = 0 }) => ({ Food: food, Health: health })),
  );
}

function withGainsOfAction(state: GameState, paid: Tribe, action: GameAction): Tribe {
  if (action.type === "start_scouting") {
    return tribeAfterScoutingPaid(paid, action.unit);
  }
  return action.type === "forage" ? withForageGains(state, paid, action) : paid;
}

export function findShownPriceProblems(
  before: GameState,
  after: GameState,
  action: GameAction,
): ReadonlyArray<InvariantFinding> {
  const payer = "by" in action ? before.tribes.find(({ seat }) => seat === action.by) : undefined;
  const payerAfter = after.tribes.find(({ seat }) => seat === payer?.seat);
  const shown = payer === undefined ? undefined : shownPriceOf(before, payer, action);
  if (payer === undefined || payerAfter === undefined || shown === undefined) {
    return [];
  }
  const paid = { ...payer, food: payer.food - shown.food, health: payer.health - shown.health };
  const expected = withGainsOfAction(before, paid, action);
  if (payerAfter.food === expected.food && payerAfter.health === expected.health) {
    return [];
  }
  return [
    {
      id: "views-show-open-information",
      problem:
        `seat ${String(payer.seat)} saw a price of ${String(shown.food)} Food and ` +
        `${String(shown.health)} Health, which leaves ${String(expected.food)} and ` +
        `${String(expected.health)}, not ${String(payerAfter.food)} and ` +
        `${String(payerAfter.health)} (${action.type})`,
    },
  ];
}
