import type { MovedEntry } from "./MovedEntry";
import type { TribeOrder } from "./TribeOrder";

export function waitingEntryId(
  moved: MovedEntry | null,
  { waiting }: Pick<TribeOrder, "waiting">,
): number | null {
  return moved !== null && (waiting !== null || moved.step === "to_send") ? moved.id : null;
}
