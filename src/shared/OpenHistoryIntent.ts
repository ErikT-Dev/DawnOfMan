import type { AccountId } from "./AccountId";
import type { HistoryPlace } from "./HistoryPlace";

export type OpenHistoryIntent = {
  readonly type: "open_history";
  readonly protocolVersion: number;
  readonly player: AccountId;
  readonly after: HistoryPlace | null;
};
