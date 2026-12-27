import { eventSpotsOf } from "../src/rules/eventSpotsOf";
import type { MatchMoment } from "./MatchMoment";

const MOST_BOT_STEPS = 600;

export const UNIT_ON_EVENT_HEX: MatchMoment<true> = {
  find: ({ before: { state }, player: { seat } }) => {
    const units = state.tribes.find((tribe) => tribe.seat === seat)?.units ?? [];
    const places = units.map(({ at }) => at);
    const isEachUnitNamedOnce =
      new Set(places).size === places.length && units.every(({ isTapped }) => !isTapped);
    const isOnEventHex = state.hexes.some(
      (hex) => places.includes(hex.at) && eventSpotsOf(state.events, hex).length > 0,
    );
    const isTurnFree = state.waitingChoice === null && state.scouting === null;
    return isTurnFree && isEachUnitNamedOnce && isOnEventHex ? true : null;
  },
  staysPossible: () => true,
  mostSteps: MOST_BOT_STEPS,
};
