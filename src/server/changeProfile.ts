import * as v from "valibot";
import type { ReasonCode } from "../shared/ReasonCode";
import type { AccountId } from "../shared/AccountId";
import { PROFILE_CHANGE_LIMITS } from "./PROFILE_CHANGE_LIMITS";
import type { ProfileChangeKind } from "./ProfileChangeKind";
import { randomHex } from "./randomHex";

const CHANGE_ID_BYTES = 16;

const RECENT_CHANGES = `(SELECT COUNT(*) FROM profile_changes
WHERE account_id = ?1 AND kind = ?2 AND changed_at > ?4)`;

const SITUATION_SCHEMA = v.object({ isSame: v.number(), recentChanges: v.number() });

type ProfileChange = {
  readonly kind: ProfileChangeKind;
  readonly value: string;
};

function noteChangeOf(kind: ProfileChangeKind): string {
  return `INSERT INTO profile_changes (account_id, kind, changed_at, id)
SELECT id, ?2, ?5, ?6 FROM accounts
WHERE id = ?1 AND ${kind} <> ?3 COLLATE BINARY AND ${RECENT_CHANGES} < ?7
AND (?2 <> 'username' OR NOT EXISTS (SELECT 1 FROM accounts WHERE username = ?3 AND id <> ?1))`;
}

function makeChangeOf(kind: ProfileChangeKind): string {
  return `UPDATE accounts SET ${kind} = ?3 WHERE id = ?1 AND EXISTS (SELECT 1 FROM profile_changes
WHERE account_id = ?1 AND kind = ?2 AND changed_at = ?4 AND id = ?5)`;
}

function findSituationOf(kind: ProfileChangeKind): string {
  return `SELECT ${kind} = ?3 COLLATE BINARY AS isSame, ${RECENT_CHANGES} AS recentChanges
FROM accounts WHERE id = ?1`;
}

export async function changeProfile(
  db: D1Database,
  account: AccountId,
  { kind, value }: ProfileChange,
): Promise<ReasonCode | null> {
  const { most, withinMs, reason } = PROFILE_CHANGE_LIMITS[kind];
  const now = Date.now();
  const since = now - withinMs;
  const id = randomHex(CHANGE_ID_BYTES);
  const [noted] = await db.batch([
    db.prepare(noteChangeOf(kind)).bind(account, kind, value, since, now, id, most),
    db.prepare(makeChangeOf(kind)).bind(account, kind, value, now, id),
  ]);
  if ((noted?.meta.changes ?? 0) > 0) {
    return null;
  }
  const row = await db.prepare(findSituationOf(kind)).bind(account, kind, value, since).first();
  if (row === null) {
    return "invalid_token";
  }
  const { isSame, recentChanges } = v.parse(SITUATION_SCHEMA, row);
  if (isSame === 1) {
    return null;
  }
  return kind === "icon" || recentChanges >= most ? reason : "username_taken";
}
