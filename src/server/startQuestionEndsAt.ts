import { START_QUESTION_LASTS_MS } from "./START_QUESTION_LASTS_MS";
import type { StoredRoom } from "./StoredRoom";

export function startQuestionEndsAt(
  { state, askedAt }: Pick<StoredRoom, "state" | "askedAt">,
  now: number,
): number | null {
  if (state !== "waiting" || askedAt === null) {
    return null;
  }
  const endsAt = askedAt + START_QUESTION_LASTS_MS;
  return now < endsAt ? endsAt : null;
}
