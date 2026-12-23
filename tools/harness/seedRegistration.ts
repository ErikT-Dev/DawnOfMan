import type { TestHarness } from "wrangler";
import { emailKeyOf } from "../../src/server/emailKeyOf.ts";
import type { GivenAccount } from "./GivenAccount.ts";
import { givenPasswordHash } from "./givenPasswordHash.ts";
import { queryRows } from "./queryRows.ts";

const FAILURES_WITHOUT_CHECK = 3;

async function change(
  server: TestHarness,
  name: string,
  assignment: string,
  ...values: ReadonlyArray<string | number>
): Promise<void> {
  await queryRows(
    server,
    `UPDATE accounts SET ${assignment} WHERE username = ?`,
    ...values,
    name,
  );
}

export async function seedRegistration(server: TestHarness, account: GivenAccount): Promise<void> {
  const { name, email, password, failed_logins: failedLogins } = account;
  await change(server, name, "registered = ?", account.registered ? 1 : 0);
  if (email !== undefined) {
    await change(
      server,
      name,
      "email = ?, email_key = ?, email_confirmed = ?, email_entered_at = ?",
      email,
      emailKeyOf(email),
      account.email_confirmed ? 1 : 0,
      Date.now(),
    );
  }
  if (password !== undefined) {
    await change(server, name, "password_hash = ?", await givenPasswordHash(password));
  }
  for (let failure = 1; failure <= failedLogins; failure += 1) {
    await queryRows(
      server,
      `INSERT INTO failed_logins (subject, failed_at, needs_check)
SELECT 'account:' || id, ?1, ?2 FROM accounts WHERE username = ?3`,
      Date.now(),
      failure >= FAILURES_WITHOUT_CHECK ? 1 : 0,
      name,
    );
  }
}
