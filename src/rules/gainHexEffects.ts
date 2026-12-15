import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import { gainHexEffect } from "./gainHexEffect";
import type { Tribe } from "./Tribe";

export function gainHexEffects(
  tribe: Tribe,
  gains: ReadonlyArray<HexEffect>,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  return gains
    .flatMap((gain) => HEX_EFFECT_NAMES.flatMap((name) => {
      const amount = gain[name] ?? 0;
      return amount > 0 ? [{ name, amount }] : [];
    }))
    .reduce<Result<Tribe, ReasonCode>>(
      (result, { name, amount }) =>
        result.ok ? gainHexEffect(result.value, name, amount, makeRoom) : result,
      { ok: true, value: tribe },
    );
}
