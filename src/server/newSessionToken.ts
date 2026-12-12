import * as v from "valibot";
import type { SessionToken } from "../shared/SessionToken";
import { randomHex } from "./randomHex";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";

const SESSION_TOKEN_BYTES = 32;

export function newSessionToken(): SessionToken {
  return v.parse(SESSION_TOKEN_SCHEMA, randomHex(SESSION_TOKEN_BYTES));
}
