import type * as v from "valibot";
import { accountNamed } from "./accountNamed.ts";
import type { GIVEN_SITE_SCHEMA } from "./GIVEN_SITE_SCHEMA.ts";
import { keepAccount } from "./keepAccount.ts";
import { MS_PER_DAY } from "./MS_PER_DAY.ts";
import { queryRows } from "./queryRows.ts";
import type { SiteContext } from "./SiteContext.ts";

type GivenAccount = v.InferOutput<typeof GIVEN_SITE_SCHEMA>["accounts"][number];

const OF_ACCOUNT = "account_id = (SELECT id FROM accounts WHERE username = ?1)";

export async function seedLogin(context: SiteContext, account: GivenAccount): Promise<void> {
  const { name, logged_in: isLoggedIn, days_unused: daysUnused } = account;
  const { server } = context;
  if (daysUnused > 0) {
    const lastUsedAt = Date.now() - daysUnused * MS_PER_DAY;
    await queryRows(
      server,
      `UPDATE logins SET last_used_at = ?2 WHERE ${OF_ACCOUNT}`,
      name,
      lastUsedAt,
    );
  }
  if (!isLoggedIn) {
    await queryRows(
      server,
      `UPDATE accounts SET last_used_at = (SELECT last_used_at FROM logins WHERE ${OF_ACCOUNT})
WHERE username = ?1 AND registered = 0`,
      name,
    );
    await queryRows(server, `DELETE FROM logins WHERE ${OF_ACCOUNT}`, name);
    keepAccount(context, { ...accountNamed(context, name), token: null });
  }
}
