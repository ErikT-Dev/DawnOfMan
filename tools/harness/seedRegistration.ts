import type { TestHarness } from "wrangler";
import { emailKeyOf } from "../../src/server/emailKeyOf.ts";
import type { GivenAccount } from "./GivenAccount.ts";
import { givenPasswordHash } from "./givenPasswordHash.ts";
import { queryRowsTogether } from "./queryRowsTogether.ts";
import type { SiteQuery } from "./SiteQuery.ts";

const FAILURES_WITHOUT_CHECK = 3;
const INSERT_FAILED_LOGIN = `INSERT INTO failed_logins (subject, failed_at, needs_check)
SELECT 'account:' || id, ?1, ?2 FROM accounts WHERE username = ?3`;

function emailQueries({ name, email, email_confirmed: isConfirmed }: GivenAccount): ReadonlyArray<SiteQuery> {
  return email === undefined
    ? []
    : [
        {
          query:
            "UPDATE accounts SET email = ?, email_key = ?, email_confirmed = ?, email_entered_at = ? WHERE username = ?",
          values: [email, emailKeyOf(email), isConfirmed ? 1 : 0, Date.now(), name],
        },
      ];
}

async function passwordQueries({ name, password }: GivenAccount): Promise<ReadonlyArray<SiteQuery>> {
  return password === undefined
    ? []
    : [
        {
          query: "UPDATE accounts SET password_hash = ? WHERE username = ?",
          values: [await givenPasswordHash(password), name],
        },
      ];
}

export async function seedRegistration(server: TestHarness, account: GivenAccount): Promise<void> {
  const { name, registered: isRegistered, failed_logins: failedLogins } = account;
  await queryRowsTogether(server, [
    {
      query: "UPDATE accounts SET registered = ? WHERE username = ?",
      values: [isRegistered ? 1 : 0, name],
    },
    ...emailQueries(account),
    ...(await passwordQueries(account)),
    ...[...Array(failedLogins).keys()].map((index) => ({
      query: INSERT_FAILED_LOGIN,
      values: [Date.now(), index + 1 >= FAILURES_WITHOUT_CHECK ? 1 : 0, name],
    })),
  ]);
}
