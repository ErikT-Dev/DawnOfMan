import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { HISTORY_PAGE_LINKS } from "./HISTORY_PAGE_LINKS";
import type { HistoryPage } from "./HistoryPage";

const { matchHistory, matchRecord } = HISTORY_PAGE_LINKS;

export function historyPageOf(hash: string): HistoryPage | null {
  if (hash.startsWith(matchHistory)) {
    const player = v.safeParse(ACCOUNT_ID_SCHEMA, hash.slice(matchHistory.length));
    return player.success ? { kind: "match_history", player: player.output } : null;
  }
  const recordId = hash.startsWith(matchRecord) ? hash.slice(matchRecord.length) : "";
  return recordId === "" ? null : { kind: "match_record", recordId };
}
