import type { EndOfTurnLoss } from "../shared/EndOfTurnLoss";
import { END_OF_TURN_STEPS } from "./END_OF_TURN_STEPS";
import type { EndOfTurnStep } from "./EndOfTurnStep";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import { HEALTH_AFTER_UNIT_LOSS } from "./HEALTH_AFTER_UNIT_LOSS";
import { isEventSpotHex } from "./isEventSpotHex";
import { loseHealthOnInhospitableHexes } from "./loseHealthOnInhospitableHexes";
import { payForFeeding } from "./payForFeeding";
import { runEndOfTurnStep } from "./runEndOfTurnStep";
import type { Tribe } from "./Tribe";
import { upkeepStepsOf } from "./upkeepStepsOf";

type EndOfTurnForecast = {
  readonly tribe: Tribe;
  readonly hasReachedZero: boolean;
  readonly willLoseUnit: boolean;
};

function withoutOneUnit(tribe: Tribe, state: GameState): Tribe {
  const safeUnit = tribe.units.find(
    ({ at }) =>
      !state.hexes.some((hex) => hex.at === at && isEventSpotHex(state.events, "Inhospitable", hex)),
  );
  const lost = safeUnit ?? tribe.units[0];
  return { ...tribe, units: tribe.units.filter((unit) => unit !== lost) };
}

function withoutLaterGains(
  tribe: Tribe,
  step: Exclude<EndOfTurnStep, "upkeep">,
  state: GameState,
): Tribe {
  if (step === "feeding") {
    return payForFeeding(tribe);
  }
  return step === "events"
    ? loseHealthOnInhospitableHexes(tribe, state)
    : runEndOfTurnStep(tribe, step, state);
}

function withHealthChecked(
  forecast: EndOfTurnForecast,
  tribe: Tribe,
  state: GameState,
): EndOfTurnForecast {
  if (tribe.health > 0) {
    return { ...forecast, tribe };
  }
  const recovered = { ...tribe, health: HEALTH_AFTER_UNIT_LOSS };
  return tribe.units.length > 1
    ? { tribe: withoutOneUnit(recovered, state), hasReachedZero: true, willLoseUnit: true }
    : { ...forecast, tribe: recovered, hasReachedZero: true };
}

function forecastSteps(
  forecast: EndOfTurnForecast,
  steps: ReadonlyArray<EndOfTurnStep>,
  state: GameState,
): EndOfTurnForecast {
  const [step, ...stepsLeft] = steps;
  if (step === undefined) {
    return forecast;
  }
  if (step === "upkeep") {
    return forecastSteps(forecast, [...upkeepStepsOf(forecast.tribe), ...stepsLeft], state);
  }
  const tribe = withoutLaterGains(forecast.tribe, step, state);
  return forecastSteps(withHealthChecked(forecast, tribe, state), stepsLeft, state);
}

export function endOfTurnLossOf(tribe: Tribe, state: GameState): EndOfTurnLoss | null {
  if (state.winners !== null || hasTribeLeft(tribe)) {
    return null;
  }
  const stepsLeft = tribe.seat === state.turn ? state.endOfTurnStepsLeft : null;
  const start = stepsLeft === null ? tribe : withoutOneUnit(tribe, state);
  const { tribe: after, hasReachedZero, willLoseUnit } = forecastSteps(
    { tribe: start, hasReachedZero: false, willLoseUnit: false },
    stepsLeft ?? END_OF_TURN_STEPS,
    state,
  );
  return {
    food: Math.max(0, tribe.food - after.food),
    health: hasReachedZero ? tribe.health : Math.max(0, tribe.health - after.health),
    willLoseUnit,
  };
}
