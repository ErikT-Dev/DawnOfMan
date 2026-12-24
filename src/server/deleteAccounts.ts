import type { AccountSet } from "./AccountSet";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { onlyWithoutMatch } from "./onlyWithoutMatch";

export function deleteAccounts(
  db: D1Database,
  accounts: AccountSet,
): ReadonlyArray<D1PreparedStatement> {
  const deletable = onlyWithoutMatch(accounts);
  const { query, value } = deletable;
  const forgetFailures = `DELETE FROM failed_logins
WHERE subject IN (SELECT 'account:' || id FROM accounts WHERE id IN (${query}))`;
  return [
    ...leaveUnlessPlaying(db, deletable),
    db.prepare(forgetFailures).bind(value),
    db.prepare(`DELETE FROM accounts WHERE id IN (${query})`).bind(value),
  ];
}
