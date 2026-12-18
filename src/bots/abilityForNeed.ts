import type { ForageType } from "../shared/ForageType";
import type { GameIntent } from "../shared/GameIntent";
import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { PlayerView } from "../shared/PlayerView";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { abilityIntents } from "./abilityIntents";
import { amountsIn } from "./amountsIn";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { givesFoodWhenForaged } from "./givesFoodWhenForaged";
import { isHexEffectName } from "./isHexEffectName";

function hasRoomFor(tribe: TribeView, need: ForageType): boolean {
  const held = RESOURCES.reduce((total, resource) => total + tribe.resources[resource], 0);
  return need === "Food" ? tribe.food < tribe.foodLimit : held < tribe.resourceLimit;
}

function costsOf(text: string): HexEffect {
  const costs = amountsIn(text, "-");
  return Object.fromEntries(HEX_EFFECT_NAMES.map((name) => [name, -(costs[name] ?? 0)]));
}

function givesNeed(text: string, intent: GameIntent, need: ForageType): boolean {
  if (intent.type === "use_ability" && intent.choice !== undefined) {
    return intent.choice === need;
  }
  return isHexEffectName(need) && (amountsIn(text, "+")[need] ?? 0) > 0;
}

function isUsefulTap(view: PlayerView, intent: GameIntent): boolean {
  return (
    intent.type === "use_ability" &&
    intent.unit !== undefined &&
    !givesFoodWhenForaged(view, intent.unit)
  );
}

export function abilityForNeed(
  view: PlayerView,
  tribe: TribeView,
  need: ForageType,
): ReadonlyArray<GameIntent> {
  if (!hasRoomFor(tribe, need)) {
    return [];
  }
  const useful = tribe.abilities.filter(
    (ability) =>
      (ability.kind === "ability" || ability.kind === "tap") &&
      givesNeed(ability.text, { type: "end_turn" }, need),
  );
  return abilityIntents(view, tribe).filter((intent) => {
    const ability = useful.find(
      ({ tech }) => intent.type === "use_ability" && intent.tech === tech,
    );
    if (ability === undefined) {
      return false;
    }
    return (
      givesNeed(ability.text, intent, need) &&
      canPayKeepingHealth(tribe, [costsOf(ability.text)]) &&
      (ability.kind !== "tap" || isUsefulTap(view, intent))
    );
  });
}
