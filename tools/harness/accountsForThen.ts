import * as v from "valibot";
import { FAILED_LOGINS_LAST_MS } from "../../src/server/FAILED_LOGINS_LAST_MS.ts";
import { accountNamed } from "./accountNamed.ts";
import { MS_PER_DAY } from "./MS_PER_DAY.ts";
import { namesIn } from "./namesIn.ts";
import { postAs } from "./postAs.ts";
import { queryRows } from "./queryRows.ts";
import type { SiteContext } from "./SiteContext.ts";

const ACCOUNT_ROW_SCHEMA = v.object({
  username: v.string(),
  registered: v.number(),
  lastUsedAt: v.nullable(v.number()),
  email: v.nullable(v.string()),
  emailConfirmed: v.number(),
  failedLogins: v.number(),
  emailsToday: v.number(),
});

const FIND_ACCOUNT = `SELECT username, registered,
COALESCE((SELECT MAX(last_used_at) FROM logins WHERE account_id = accounts.id), last_used_at) AS lastUsedAt,
email, email_confirmed AS emailConfirmed,
(SELECT COUNT(*) FROM failed_logins WHERE subject = 'account:' || accounts.id AND failed_at > ?2) AS failedLogins,
(SELECT COUNT(*) FROM sent_emails WHERE account_id = accounts.id AND day_ends_at > ?3) AS emailsToday
FROM accounts WHERE username = ?1`;

function daysUnusedSince(lastUsedAt: number | null): number | undefined {
  return lastUsedAt === null
    ? undefined
    : Math.max(0, Math.floor((Date.now() - lastUsedAt) / MS_PER_DAY));
}

async function accountForThen(
  context: SiteContext,
  name: string,
): Promise<Readonly<Record<string, unknown>>> {
  const [row] = await queryRows(
    context.server,
    FIND_ACCOUNT,
    name,
    Date.now() - FAILED_LOGINS_LAST_MS,
    Date.now(),
  );
  const isLoggedIn =
    accountNamed(context, name).token !== null &&
    (await postAs(context, name, "open_site")).type === "site_view";
  if (row === undefined) {
    return { name, exists: false, logged_in: isLoggedIn };
  }
  const { username, registered, lastUsedAt, email, emailConfirmed, failedLogins, emailsToday } = v.parse(
    ACCOUNT_ROW_SCHEMA,
    row,
  );
  return {
    name: username,
    registered: registered === 1,
    logged_in: isLoggedIn,
    days_unused: daysUnusedSince(lastUsedAt),
    email: email ?? undefined,
    email_confirmed: emailConfirmed === 1,
    failed_logins: failedLogins,
    emails_today: emailsToday,
    exists: true,
  };
}

export async function accountsForThen(
  context: SiteContext,
  expected: unknown,
): Promise<ReadonlyArray<unknown>> {
  const accounts = [];
  for (const name of namesIn(expected)) {
    accounts.push(await accountForThen(context, name));
  }
  return accounts;
}
