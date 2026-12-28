import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findActingUnit } from "./findActingUnit";
import type { ForageAction } from "./ForageAction";
import { forageHexForTribe } from "./forageHexForTribe";
import type { GameState } from "./GameState";
import { tapUnit } from "./tapUnit";

export function forageHex(state: GameState, action: ForageAction): Result<GameState, ReasonCode> {
  const found = findActingUnit(state, action.by, action.at);
  if (!found.ok) {
    return found;
  }
  if (found.value.unit.kind === "Warrior") {
    return { ok: false, error: "no_such_unit" };
  }
  if (found.value.tribe.settlements.some(({ level, at }) => level === "city" && at === action.at)) {
    return { ok: false, error: "cannot_forage" };
  }
  const foraged = forageHexForTribe(state, action.by, action.at, action, "paid_in_health");
  if (!foraged.ok) {
    return foraged;
  }
  const tribes = foraged.value.tribes.map((tribe) =>
    tribe.seat === action.by ? tapUnit(tribe, action.at) : tribe,
  );
  return { ok: true, value: { ...foraged.value, tribes } };
}
