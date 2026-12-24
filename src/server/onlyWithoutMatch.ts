import type { AccountSet } from "./AccountSet";

export function onlyWithoutMatch({ query, value }: AccountSet): AccountSet {
  return {
    query: `SELECT id FROM accounts WHERE id IN (${query}) AND NOT EXISTS (
SELECT 1 FROM unfinished_matches AS unfinished WHERE unfinished.account_id = accounts.id)`,
    value,
  };
}
