import type { ActionCheck } from "../shared/ActionCheck";
import type { ActionAttempt } from "./ActionAttempt";
import { neededToPay } from "./neededToPay";
import type { Tribe } from "./Tribe";

export function checkOfAttempt(tribe: Tribe, { result, price }: ActionAttempt): ActionCheck {
  if (result.ok) {
    return { kind: "possible" };
  }
  return result.error === "cannot_pay"
    ? { kind: "unpaid", needs: neededToPay(tribe, price) }
    : { kind: "refused", reason: result.error };
}
