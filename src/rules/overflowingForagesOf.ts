import type { ActionChecks } from "../shared/ActionChecks";
import type { HexKey } from "../shared/HexKey";
import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";
import { doResourcesFit } from "./doResourcesFit";
import { forageEffectOf } from "./forageEffectOf";
import { forageGainsOf } from "./forageGainsOf";
import type { GameState } from "./GameState";
import { hexForagedBy } from "./hexForagedBy";
import { isPlentyChoiceHex } from "./isPlentyChoiceHex";
import { payHexCost } from "./payHexCost";
import { plentyGainOf } from "./plentyGainOf";
import type { Tribe } from "./Tribe";

function canOverflow(state: GameState, tribe: Tribe, at: HexKey): boolean {
  const mapHex = state.hexes.find((candidate) => candidate.at === at);
  if (mapHex === undefined) {
    return false;
  }
  const hex = hexForagedBy(tribe, mapHex);
  const paid = payHexCost(tribe, forageEffectOf(tribe, hex));
  const choices = isPlentyChoiceHex(state.events, hex) ? PLENTY_CHOICES : [undefined];
  return choices.some((choice) => {
    const plentyGain = plentyGainOf(state.events, hex, choice);
    return (
      paid.ok &&
      plentyGain.ok &&
      !doResourcesFit(paid.value, forageGainsOf(tribe, hex, state.hexes, plentyGain.value))
    );
  });
}

export function overflowingForagesOf(
  state: GameState,
  tribe: Tribe,
  { units }: ActionChecks,
): ReadonlyArray<HexKey> {
  return units
    .filter(({ actions }) =>
      actions.some(({ action, check }) => action === "forage" && check.kind === "possible"),
    )
    .map(({ unit }) => unit)
    .filter((at) => canOverflow(state, tribe, at));
}
