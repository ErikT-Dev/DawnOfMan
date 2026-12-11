import * as v from "valibot";
import { GAME_ACTION_SCHEMA } from "./GAME_ACTION_SCHEMA";
import type { LoggedAction } from "./LoggedAction";
import { LOGGED_ACTION_ROW_SCHEMA } from "./LOGGED_ACTION_ROW_SCHEMA";
import { readStoredJson } from "./readStoredJson";

export function loggedActionFromRow(row: unknown): LoggedAction {
  const { actionId, action } = v.parse(LOGGED_ACTION_ROW_SCHEMA, row);
  return { actionId, action: readStoredJson(action, GAME_ACTION_SCHEMA) };
}
