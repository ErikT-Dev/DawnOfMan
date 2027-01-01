import type { ActionCheck } from "../shared/ActionCheck";
import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { heldAmountOf } from "../shared/heldAmountOf";
import type { PriceNeeded } from "../shared/PriceNeeded";
import type { RefusalReason } from "../shared/RefusalReason";
import type { ActionAttempt } from "./ActionAttempt";
import { checkOfAttempt } from "./checkOfAttempt";
import type { Tribe } from "./Tribe";

function shortageOf(tribe: Tribe, needs: PriceNeeded): number {
  return HEX_EFFECT_NAMES.reduce((total, name) => {
    const needed = needs[name];
    return needed === undefined ? total : total + needed - heldAmountOf(tribe, name);
  }, 0);
}

export function checkOfAttempts(
  tribe: Tribe,
  attempts: ReadonlyArray<ActionAttempt>,
  reasonsNamed: ReadonlyArray<RefusalReason> = ["strength_too_low"],
): ActionCheck {
  const checks = attempts.map((attempt) => checkOfAttempt(tribe, attempt));
  const possible = checks.find(({ kind }) => kind === "possible");
  const cheapest = checks
    .flatMap((check) => (check.kind === "unpaid" ? [check] : []))
    .reduce<Extract<ActionCheck, { readonly kind: "unpaid" }> | undefined>(
      (best, check) =>
        best !== undefined && shortageOf(tribe, best.needs) <= shortageOf(tribe, check.needs)
          ? best
          : check,
      undefined,
    );
  const named = reasonsNamed.find((reason) =>
    checks.some((check) => check.kind === "refused" && check.reason === reason),
  );
  return possible ?? cheapest ?? { kind: "refused", reason: named ?? "no_target" };
}
