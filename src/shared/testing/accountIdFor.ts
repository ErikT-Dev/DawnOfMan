import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../ACCOUNT_ID_SCHEMA";
import type { AccountId } from "../AccountId";

export function accountIdFor(username: string): AccountId {
  return v.parse(ACCOUNT_ID_SCHEMA, `account-of-${username}`);
}
