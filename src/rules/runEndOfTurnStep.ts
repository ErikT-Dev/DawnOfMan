import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { EndOfTurnStep } from "./EndOfTurnStep";
import { eventGainsOf } from "./eventGainsOf";
import { forageCityHex } from "./forageCityHex";
import { gainFoodOnEasyGoingHexes } from "./gainFoodOnEasyGoingHexes";
import { gainVillageCraft } from "./gainVillageCraft";
import { gainWhatFits } from "./gainWhatFits";
import type { GameState } from "./GameState";
import { loseHealthOnInhospitableHexes } from "./loseHealthOnInhospitableHexes";
import { pastTenseGainsOf } from "./pastTenseGainsOf";
import { payForFeeding } from "./payForFeeding";
import { payUpkeepPayment } from "./payUpkeepPayment";
import type { Tribe } from "./Tribe";

function fedTribe(tribe: Tribe): Tribe {
  const fed = payForFeeding(tribe);
  return tribe.food < tribe.units.length * FOOD_PER_UNIT
    ? gainWhatFits(fed, eventGainsOf(tribe, "starved"))
    : fed;
}

function withCityAndPastTense(tribe: Tribe, state: GameState): Tribe {
  const pastTenseGains = tribe.seat === state.turn ? pastTenseGainsOf(tribe, state.hexes) : [];
  return gainVillageCraft(gainWhatFits(forageCityHex(tribe, state), pastTenseGains));
}

export function runEndOfTurnStep(
  tribe: Tribe,
  step: Exclude<EndOfTurnStep, "upkeep">,
  state: GameState,
): Tribe {
  switch (step) {
    case "city_and_past_tense":
      return withCityAndPastTense(tribe, state);
    case "upkeep_Food":
      return payUpkeepPayment(tribe, "Food");
    case "upkeep_Culture":
      return payUpkeepPayment(tribe, "Culture");
    case "upkeep_Opportunity":
      return payUpkeepPayment(tribe, "Opportunity");
    case "untap_units":
      return { ...tribe, units: tribe.units.map((unit) => ({ ...unit, isTapped: false })) };
    case "feeding":
      return fedTribe(tribe);
    case "events":
      return gainFoodOnEasyGoingHexes(loseHealthOnInhospitableHexes(tribe, state), state);
    case "unspent_influence":
      return { ...tribe, unspentInfluence: tribe.influence };
  }
}
