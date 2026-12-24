import { randomUUID } from "node:crypto";
import * as v from "valibot";
import { ACTION_ID_SCHEMA } from "../src/shared/ACTION_ID_SCHEMA";
import type { ActionId } from "../src/shared/ActionId";

export function newActionId(): ActionId {
  return v.parse(ACTION_ID_SCHEMA, randomUUID());
}
