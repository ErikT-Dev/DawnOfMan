import type { ActionId } from "../shared/ActionId";
import type { Seat } from "../shared/Seat";
import type { LoggedAction } from "./LoggedAction";
import { loggedActionFromRow } from "./loggedActionFromRow";

export function findLoggedAction(
  sql: SqlStorage,
  seat: Seat,
  actionId: ActionId,
): LoggedAction | null {
  const [row] = sql
    .exec(
      "SELECT action_id AS actionId, action FROM action_log WHERE seat = ? AND action_id = ?",
      seat,
      actionId,
    )
    .toArray();
  return row === undefined ? null : loggedActionFromRow(row);
}
