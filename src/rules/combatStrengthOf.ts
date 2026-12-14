import type { Fighter } from "./Fighter";
import type { GameState } from "./GameState";
import { isConnectedToLeader } from "./isConnectedToLeader";

const HUMAN_STRENGTH_DIVISOR = 2;
const LEADER_STRENGTH_BONUS = 1;
const HOME_TERRAIN_STRENGTH_BONUS = 1;

function isOnHomeTerrain(state: GameState, fighter: Fighter): boolean {
  const land = state.hexes.find((hex) => hex.at === fighter.at)?.land;
  return land !== undefined && land === fighter.tribe.homeTerrain;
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
  return base + leaderBonus + homeBonus;
}
