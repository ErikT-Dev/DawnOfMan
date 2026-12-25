import type { OpenRecordIntent } from "../shared/OpenRecordIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { findMatchRecord } from "./findMatchRecord";
import { rejectedMessage } from "./rejectedMessage";

export async function openRecord(
  db: D1Database,
  { recordId }: OpenRecordIntent,
): Promise<SiteReply> {
  const record = await findMatchRecord(db, recordId);
  return record === null
    ? rejectedMessage(null, "record_not_found")
    : { type: "match_record", protocolVersion: PROTOCOL_VERSION, record };
}
