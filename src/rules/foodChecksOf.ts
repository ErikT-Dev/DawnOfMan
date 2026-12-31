import type { ActionCheck } from "../shared/ActionCheck";
import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { checkOfAttempt } from "./checkOfAttempt";
import { forageEffectOf } from "./forageEffectOf";
import { forageHex } from "./forageHex";
import { HUNT_COST } from "./HUNT_COST";
import { hexForagedBy } from "./hexForagedBy";
import { huntOnHex } from "./huntOnHex";
import { isPlentyChoiceHex } from "./isPlentyChoiceHex";
import type { UnitInMatch } from "./UnitInMatch";

function forageCheckOf({ state, tribe, unit }: UnitInMatch): ActionCheck {
  const mapHex = state.hexes.find(({ at }) => at === unit.at);
  if (mapHex === undefined) {
    return { kind: "refused", reason: "cannot_forage" };
  }
  const hex = hexForagedBy(tribe, mapHex);
  const choice = isPlentyChoiceHex(state.events, hex) ? { choice: PLENTY_CHOICES[0] } : {};
  return checkOfAttempt(tribe, {
    result: forageHex(state, { type: "forage", by: tribe.seat, at: unit.at, ...choice }),
    price: forageEffectOf(tribe, hex),
  });
}

function huntCheckOf({ state, tribe, unit }: UnitInMatch): ActionCheck {
  return checkOfAttempt(tribe, {
    result: huntOnHex(state, { type: "hunt", by: tribe.seat, at: unit.at }),
    price: HUNT_COST,
  });
}

export function foodChecksOf(
  acting: UnitInMatch,
  turnRefusal: ActionCheck | undefined,
): ReadonlyArray<UnitActionCheck> {
  const hunt = { action: "hunt", check: turnRefusal ?? huntCheckOf(acting) } as const;
  return acting.unit.kind === "Warrior"
    ? [hunt]
    : [{ action: "forage", check: turnRefusal ?? forageCheckOf(acting) }, hunt];
}
