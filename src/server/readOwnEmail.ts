import * as v from "valibot";
import type { OwnEmail } from "../shared/OwnEmail";
import type { AccountId } from "../shared/AccountId";

const FIND_EMAIL = `SELECT email AS address, email_confirmed AS isConfirmed, pending_email AS pending
FROM accounts WHERE id = ?1`;

const EMAIL_ROW_SCHEMA: v.GenericSchema<unknown, OwnEmail | null> = v.nullable(
  v.object({
    address: v.nullable(v.string()),
    isConfirmed: v.pipe(
      v.number(),
      v.transform((confirmed) => confirmed === 1),
    ),
    pending: v.nullable(v.string()),
  }),
);

export async function readOwnEmail(db: D1Database, account: AccountId): Promise<OwnEmail | null> {
  return v.parse(EMAIL_ROW_SCHEMA, await db.prepare(FIND_EMAIL).bind(account).first());
}
