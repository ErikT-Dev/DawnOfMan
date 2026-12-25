import { REASON_TEXTS } from "./REASON_TEXTS";
import type { ShownRejection } from "./ShownRejection";

const DAILY_LIMIT_IN_A_MATCH =
  "You have taken 2,000 actions today. Until 00:00 UTC you can only end your turn and answer the choices the game asks of you.";

export function rejectionText({ reason, intent }: ShownRejection): string {
  return reason === "daily_limit_reached" && intent !== null
    ? DAILY_LIMIT_IN_A_MATCH
    : REASON_TEXTS[reason];
}
