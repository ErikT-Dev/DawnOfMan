import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { accountsIn } from "./accountsIn";
import { hasTable } from "./hasTable";
import { readStoredJson } from "./readStoredJson";
import { REMATCH_QUESTION_LASTS_MS } from "./REMATCH_QUESTION_LASTS_MS";
import type { RematchQuestion } from "./RematchQuestion";
import type { RoomSql } from "./RoomSql";
import type { StoredRoom } from "./StoredRoom";

const QUESTION_ROW_SCHEMA = v.object({
  askedAt: v.number(),
  players: v.string(),
  accepted: v.string(),
});
const ACCEPTED_SCHEMA = v.array(ACCOUNT_ID_SCHEMA);

export function currentRematchQuestion(
  sql: RoomSql,
  room: StoredRoom,
  now: number,
): RematchQuestion | null {
  if (room.state !== "ended" || !hasTable(sql, "rematch_question")) {
    return null;
  }
  const [row] = sql
    .exec("SELECT asked_at AS askedAt, players, accepted FROM rematch_question")
    .toArray();
  if (row === undefined) {
    return null;
  }
  const question = v.parse(QUESTION_ROW_SCHEMA, row);
  const players = accountsIn(room);
  if (question.players !== JSON.stringify(players)) {
    return null;
  }
  const accepted = readStoredJson(question.accepted, ACCEPTED_SCHEMA);
  const endsAt = question.askedAt + REMATCH_QUESTION_LASTS_MS;
  const isAcceptedByAll = players.every((account) => accepted.includes(account));
  return isAcceptedByAll || now < endsAt ? { endsAt, accepted, isAcceptedByAll } : null;
}
