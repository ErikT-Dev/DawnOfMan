import type { ReasonCode } from "../shared/ReasonCode";
import type { RematchIntent } from "../shared/RematchIntent";
import type { AccountId } from "../shared/AccountId";
import { accountsIn } from "./accountsIn";
import { askRematch } from "./askRematch";
import { currentRematchQuestion } from "./currentRematchQuestion";
import { findMatchLimit } from "./findMatchLimit";
import { isBot } from "./isBot";
import { isSiteMatchLimitReached } from "./isSiteMatchLimitReached";
import type { RoomSql } from "./RoomSql";
import type { StoredRoom } from "./StoredRoom";

const FEWEST_PLAYERS = 2;

type RoomStores = { readonly env: Env; readonly sql: RoomSql };

async function findLimit(
  env: Env,
  room: StoredRoom,
  account: AccountId,
): Promise<ReasonCode | null> {
  if (accountsIn(room).some(isBot)) {
    return null;
  }
  const limit = await findMatchLimit(env.DB, account);
  return limit ?? ((await isSiteMatchLimitReached(env)) ? "site_game_limit" : null);
}

async function answer(
  { env, sql }: RoomStores,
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
  const limit = await findLimit(env, room, account);
  if (limit !== null) {
    return limit;
  }
  sql.exec(
    "UPDATE rematch_question SET accepted = ?",
    JSON.stringify([...question.accepted, account]),
  );
  return null;
}

async function ask(
  { env, sql }: RoomStores,
  room: StoredRoom,
  account: AccountId,
): Promise<ReasonCode | null> {
  const isAsked = currentRematchQuestion(sql, room, Date.now()) !== null;
  if (room.state !== "ended" || room.players.length < FEWEST_PLAYERS || isAsked) {
    return "rematch_not_possible";
  }
  const limit = await findLimit(env, room, account);
  if (limit !== null) {
    return limit;
  }
  askRematch(sql, accountsIn(room), Date.now());
  for (const bot of accountsIn(room).filter(isBot)) {
    await answer({ env, sql }, room, bot, true);
  }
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
