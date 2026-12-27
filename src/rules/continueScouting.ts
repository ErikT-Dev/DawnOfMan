import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findEntryRejection } from "./findEntryRejection";
import { findUncoverRejection } from "./findUncoverRejection";
import type { GameState } from "./GameState";
import type { Scouting } from "./Scouting";
import type { ScoutingAction } from "./ScoutingAction";
import { scoutedHexCountOf } from "./scoutedHexCountOf";
import { seatTribeOf } from "./seatTribeOf";
import type { Tribe } from "./Tribe";
import { tribeWithUnitMoved } from "./tribeWithUnitMoved";
import { uncoverableHexesOf } from "./uncoverableHexesOf";
import { withHexesFaceUp } from "./withHexesFaceUp";

function uncoverHex(
  state: GameState,
  tribe: Tribe,
  scouting: Scouting,
  at: HexKey,
): Result<GameState, ReasonCode> {
  const rejection =
    scouting.opened.length >= scoutedHexCountOf(tribe)
      ? "invalid_choice"
      : findUncoverRejection(state, scouting.unit, at);
  return rejection === undefined
    ? {
        ok: true,
        value: {
          ...withHexesFaceUp(state, [at]),
          scouting: { ...scouting, opened: [...scouting.opened, at] },
        },
      }
    : { ok: false, error: rejection };
}

function finishScouting(
  state: GameState,
  tribe: Tribe,
  scouting: Scouting,
  moveTo: HexKey | undefined,
): Result<GameState, ReasonCode> {
  if (uncoverableHexesOf(state, tribe, scouting).length > 0) {
    return { ok: false, error: "invalid_choice" };
  }
  if (moveTo === undefined) {
    return { ok: true, value: { ...state, scouting: null } };
  }
  const rejection = scouting.opened.includes(moveTo)
    ? findEntryRejection(state, { tribe, from: scouting.unit, to: moveTo })
    : "invalid_choice";
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe ? tribeWithUnitMoved(candidate, scouting.unit, moveTo) : candidate,
  );
  return { ok: true, value: { ...state, tribes, scouting: null } };
}

export function continueScouting(
  state: GameState,
  scouting: Scouting,
  action: Exclude<ScoutingAction, { readonly type: "start_scouting" }>,
): Result<GameState, ReasonCode> {
  const tribe = seatTribeOf(state, action.by);
  return action.type === "uncover"
    ? uncoverHex(state, tribe, scouting, action.at)
    : finishScouting(state, tribe, scouting, action.moveTo);
}
