import type { CombatBonusUnits } from "./CombatBonusUnits";
import type { Fighter } from "./Fighter";
import type { GameState } from "./GameState";
import { isConnectedToLeader } from "./isConnectedToLeader";
import { settlementBonusesOf } from "./settlementBonusesOf";
import { techEffectsOf } from "./techEffectsOf";

const HUMAN_STRENGTH_DIVISOR = 2;
const LEADER_STRENGTH_BONUS = 1;
const HOME_TERRAIN_STRENGTH_BONUS = 1;

function isOnHomeTerrain(state: GameState, fighter: Fighter): boolean {
  const land = state.hexes.find((hex) => hex.at === fighter.at)?.land;
  return land !== undefined && land === fighter.tribe.homeTerrain;
}

function isTechBonusFor(fighter: Fighter, units: CombatBonusUnits): boolean {
  switch (units) {
    case "Human":
      return fighter.kind === "Human";
    case "Leader and connected Human":
      return (
        fighter.kind === "Leader" ||
        (fighter.kind === "Human" && isConnectedToLeader(fighter.tribe, fighter.at))
      );
    case "connected to settlement":
      return false;
  }
}

function techBonusOf(fighter: Fighter): number {
  return techEffectsOf(fighter.tribe).reduce(
    (bonus, effect) =>
      effect.kind === "combat_bonus" && isTechBonusFor(fighter, effect.units) ? bonus + effect.amount : bonus,
    0,
  );
}

export function combatStrengthOf(state: GameState, fighter: Fighter): number {
  const { strengthInEffect } = fighter.tribe;
  const base =
    fighter.kind === "Human"
      ? Math.floor(strengthInEffect / HUMAN_STRENGTH_DIVISOR)
      : strengthInEffect;
  const leaderBonus = isConnectedToLeader(fighter.tribe, fighter.at) ? LEADER_STRENGTH_BONUS : 0;
  const homeBonus =
    fighter.isAttacked && isOnHomeTerrain(state, fighter) ? HOME_TERRAIN_STRENGTH_BONUS : 0;
  return base + leaderBonus + homeBonus + settlementBonusesOf(fighter.tribe, fighter.at) + techBonusOf(fighter);
}
