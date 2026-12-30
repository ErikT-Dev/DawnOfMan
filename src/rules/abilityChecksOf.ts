import type { AbilityCheck } from "../shared/AbilityCheck";
import type { AbilityView } from "../shared/AbilityView";
import type { HexEffect } from "../shared/HexEffect";
import type { ReasonCode } from "../shared/ReasonCode";
import type { RefusalReason } from "../shared/RefusalReason";
import type { Result } from "../shared/Result";
import type { UseAbilityIntent } from "../shared/UseAbilityIntent";
import { abilityViewsOf } from "./abilityViewsOf";
import { checkOfAttempts } from "./checkOfAttempts";
import { chooseLater } from "./chooseLater";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { gatheringOptionsOf } from "./gatheringOptionsOf";
import type { NamedTechEffect } from "./NamedTechEffect";
import { payForTech } from "./payForTech";
import type { Tribe } from "./Tribe";
import { useAbility } from "./useAbility";

type AbilityTarget = Pick<UseAbilityIntent, "unit" | "at" | "choice">;

const REASONS_NAMED: ReadonlyArray<RefusalReason> = [
  "unit_tapped",
  "limit_reached",
  "holding_places_full",
];

function priceOf(named: ReadonlyArray<NamedTechEffect>, tech: string): HexEffect {
  const [price] = named.flatMap(({ tech: name, effect }) =>
    name === tech && "cost" in effect ? [effect.cost] : [],
  );
  return price ?? {};
}

function targetsOf(
  tribe: Tribe,
  ability: Exclude<AbilityView, { readonly kind: "purchase" | "later_choice" }>,
): ReadonlyArray<AbilityTarget> {
  switch (ability.kind) {
    case "ability":
      return [{}, ...ability.choices.map((choice) => ({ choice }))];
    case "tap":
      return tribe.units
        .filter(({ kind }) => kind === ability.unit)
        .map(({ at }) => ({ unit: at }));
    case "settlement_hex":
      return [{}, ...tribe.settlements.map(({ at }) => ({ at }))];
    case "draw":
      return [{}];
  }
}

function resultsOf(
  state: GameState,
  tribe: Tribe,
  ability: AbilityView,
): ReadonlyArray<Result<unknown, ReasonCode>> {
  const by = tribe.seat;
  const { tech } = ability;
  switch (ability.kind) {
    case "purchase":
      return [payForTech(state, { type: "pay", by, tech })];
    case "later_choice":
      return gatheringOptionsOf(tribe, state.tribes).map((choice) =>
        chooseLater(state, { type: "choose_later", by, tech, choice }),
      );
    case "ability":
    case "tap":
    case "settlement_hex":
    case "draw":
      return targetsOf(tribe, ability).map((target) =>
        useAbility(state, { type: "use_ability", by, tech, ...target }),
      );
  }
}

export function abilityChecksOf(
  state: GameState,
  tribe: Tribe,
  named: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<AbilityCheck> {
  const turnRefusal = firstRefusalOf([findTurnRejection(state, tribe.seat)]);
  return abilityViewsOf(tribe, named).map((ability) => {
    const { kind, tech } = ability;
    const price = priceOf(named, tech);
    const check =
      turnRefusal ??
      checkOfAttempts(
        tribe,
        resultsOf(state, tribe, ability).map((result) => ({ result, price })),
        REASONS_NAMED,
      );
    return { kind, tech, check };
  });
}
