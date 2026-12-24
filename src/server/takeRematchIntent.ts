import type { ReasonCode } from "../shared/ReasonCode";
import type { RematchIntent } from "../shared/RematchIntent";
import type { AccountId } from "./AccountId";
import { accountsIn } from "./accountsIn";
import { askRematch } from "./askRematch";
import { currentRematchQuestion } from "./currentRematchQuestion";
import { hasMostUnfinishedMatches } from "./hasMostUnfinishedMatches";
import type { RoomSql } from "./RoomSql";
import type { StoredRoom } from "./StoredRoom";

const FEWEST_PLAYERS = 2;

type RoomStores = { readonly db: D1Database; readonly sql: RoomSql };

async function ask(
  { db, sql }: RoomStores,
  room: StoredRoom,
  account: AccountId,
): Promise<ReasonCode | null> {
  const isAsked = currentRematchQuestion(sql, room, Date.now()) !== null;
  if (room.state !== "ended" || room.players.length < FEWEST_PLAYERS || isAsked) {
    return "rematch_not_possible";
  }
  if (await hasMostUnfinishedMatches(db, account)) {
    return "too_many_unfinished_matches";
  }
  askRematch(sql, accountsIn(room), Date.now());
  return null;
}

async function answer(
  { db, sql }: RoomStores,
  room: StoredRoom,
  account: AccountId,
  isAccepting: boolean,
): Promise<ReasonCode | null> {
  const question = currentRematchQuestion(sql, room, Date.now());
  if (question === null) {
    return "no_question_open";
  }
  if (!isAccepting) {
    sql.exec("DELETE FROM rematch_question");
    return null;
  }
  if (question.accepted.includes(account)) {
    return null;
  }
  if (await hasMostUnfinishedMatches(db, account)) {
    return "too_many_unfinished_matches";
  }
  sql.exec(
    "UPDATE rematch_question SET accepted = ?",
    JSON.stringify([...question.accepted, account]),
  );
  return null;
}

export async function takeRematchIntent(
  stores: RoomStores,
  room: StoredRoom | null,
  account: AccountId,
  intent: RematchIntent,
): Promise<ReasonCode | null> {
  if (room === null || !accountsIn(room).includes(account)) {
    return "not_in_room";
  }
  return intent.type === "ask_rematch"
    ? ask(stores, room, account)
    : answer(stores, room, account, intent.answer === "yes");
}
