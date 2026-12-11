import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import type { AccountId } from "./AccountId";
import { randomHex } from "./randomHex";

const ACCOUNT_ID_BYTES = 16;

export function newAccountId(): AccountId {
  return v.parse(ACCOUNT_ID_SCHEMA, randomHex(ACCOUNT_ID_BYTES));
}
