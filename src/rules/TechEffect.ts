import type { HexEffect } from "../shared/HexEffect";
import type { CombatBonusUnits } from "./CombatBonusUnits";
import type { CountCondition } from "./CountCondition";
import type { HexMatch } from "./HexMatch";
import type { PastTrigger } from "./PastTrigger";
import type { PurchaseReward } from "./PurchaseReward";
import type { TechAction } from "./TechAction";
import type { TechEvent } from "./TechEvent";

export type TechEffect =
  | {
      readonly kind: "forage_bonus";
      readonly hexes: HexMatch;
      readonly connectedTo: HexMatch | null;
      readonly gain: HexEffect;
    }
  | {
      readonly kind: "action_bonus";
      readonly action: TechAction;
      readonly connectedTo: HexMatch | null;
      readonly gain: HexEffect;
    }
  | { readonly kind: "hunting_next_to_unit"; readonly gain: HexEffect }
  | { readonly kind: "scouting_hexes"; readonly amount: number }
  | { readonly kind: "holding_places"; readonly amount: number }
  | { readonly kind: "food_limit"; readonly amount: number }
  | { readonly kind: "resource_limit"; readonly amount: number }
  | { readonly kind: "lower_upkeep_level"; readonly amount: number }
  | { readonly kind: "action_count"; readonly amount: number; readonly condition: CountCondition }
  | { readonly kind: "influence_count"; readonly amount: number; readonly condition: CountCondition }
  | { readonly kind: "strength"; readonly amount: number }
  | {
      readonly kind: "combat_bonus";
      readonly units: CombatBonusUnits;
      readonly amount: number;
    }
  | {
      readonly kind: "ability";
      readonly cost: HexEffect;
      readonly gains: ReadonlyArray<HexEffect>;
      readonly limit: number;
      readonly needsSettlement: boolean;
    }
  | { readonly kind: "tap_ability"; readonly unit: "Human" | "Warrior"; readonly gain: HexEffect }
  | { readonly kind: "settlement_birth_ability" }
  | { readonly kind: "purchase"; readonly cost: HexEffect; readonly reward: PurchaseReward }
  | { readonly kind: "draw_card"; readonly craft: number }
  | { readonly kind: "past_tense"; readonly trigger: PastTrigger; readonly gain: HexEffect }
  | { readonly kind: "event_gain"; readonly event: TechEvent; readonly gain: HexEffect }
  | { readonly kind: "attacker_loses_health"; readonly amount: number }
  | { readonly kind: "attacked_health_loss"; readonly amount: number }
  | {
      readonly kind: "attack_experience";
      readonly amount: number;
      readonly isNearHomeTerrain: boolean;
    }
  | { readonly kind: "second_move"; readonly unit: "Human" | "Warrior"; readonly action: number }
  | { readonly kind: "free_move"; readonly amount: number }
  | { readonly kind: "free_settlement_moves" }
  | { readonly kind: "free_leader_second_move" }
  | { readonly kind: "waterbody_passable" }
  | { readonly kind: "trade_cost_less"; readonly amount: number }
  | { readonly kind: "free_trades"; readonly count: number }
  | { readonly kind: "trade_range"; readonly amount: number }
  | { readonly kind: "waterbody_trade_range" }
  | { readonly kind: "free_exhaustion" }
  | { readonly kind: "free_recovery" }
  | { readonly kind: "settlement_exhaust_cost"; readonly amount: number }
  | { readonly kind: "escape_direction" }
  | { readonly kind: "escape_extra_hex"; readonly gain: HexEffect }
  | { readonly kind: "no_leader_gain"; readonly gain: HexEffect }
  | { readonly kind: "gathering" }
  | {
      readonly kind: "domestication";
      readonly range: number;
      readonly productionLess: number;
    };
