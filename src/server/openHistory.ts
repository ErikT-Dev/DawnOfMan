import type { OpenHistoryIntent } from "../shared/OpenHistoryIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { findMatchHistory } from "./findMatchHistory";
import { rejectedMessage } from "./rejectedMessage";

export async function openHistory(
  db: D1Database,
  { player, after }: OpenHistoryIntent,
): Promise<SiteReply> {
  const history = await findMatchHistory(db, player, after);
  return history === null
    ? rejectedMessage(null, "player_not_found")
    : { type: "match_history", protocolVersion: PROTOCOL_VERSION, history };
}
