import * as v from "valibot";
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
});

const FIND_ACCOUNT = `SELECT username, registered,
COALESCE((SELECT MAX(last_used_at) FROM logins WHERE account_id = accounts.id), last_used_at) AS lastUsedAt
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
  );
  const isLoggedIn =
    accountNamed(context, name).token !== null &&
    (await postAs(context, name, "open_site")).type === "site_view";
  if (row === undefined) {
    return { name, exists: false, logged_in: isLoggedIn };
  }
  const { username, registered, lastUsedAt } = v.parse(ACCOUNT_ROW_SCHEMA, row);
  return {
    name: username,
    registered: registered === 1,
    logged_in: isLoggedIn,
    days_unused: daysUnusedSince(lastUsedAt),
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
