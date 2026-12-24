import type { AccountSet } from "./AccountSet";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";

export function deleteAccounts(
  db: D1Database,
  accounts: AccountSet,
): ReadonlyArray<D1PreparedStatement> {
  const { query, value } = accounts;
  const forgetFailures = `DELETE FROM failed_logins
WHERE subject IN (SELECT 'account:' || id FROM accounts WHERE id IN (${query}))`;
  return [
    ...leaveUnlessPlaying(db, accounts),
    db.prepare(forgetFailures).bind(value),
    db.prepare(`DELETE FROM accounts WHERE id IN (${query})`).bind(value),
  ];
}
