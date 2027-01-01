import type { ActionCheck } from "../shared/ActionCheck";
import type { RefusalReason } from "../shared/RefusalReason";

export function firstRefusalOf(
  reasons: ReadonlyArray<RefusalReason | undefined>,
): ActionCheck | undefined {
  const reason = reasons.find((candidate) => candidate !== undefined);
  return reason === undefined ? undefined : { kind: "refused", reason };
}
