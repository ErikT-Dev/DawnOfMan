import { env } from "cloudflare:workers";
import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../../shared/ACCOUNT_ID_SCHEMA";
import type { AccountId } from "../../shared/AccountId";

export async function accountIdOf(username: string): Promise<AccountId> {
  const id = await env.DB.prepare("SELECT id FROM accounts WHERE username = ?")
    .bind(username)
    .first("id");
  return v.parse(ACCOUNT_ID_SCHEMA, id);
}
