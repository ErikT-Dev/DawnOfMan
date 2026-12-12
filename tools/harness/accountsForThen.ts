import * as v from "valibot";
import { accountNamed } from "./accountNamed.ts";
import { namesIn } from "./namesIn.ts";
import { postAs } from "./postAs.ts";
import { queryRows } from "./queryRows.ts";
import type { SiteContext } from "./SiteContext.ts";

const ACCOUNT_ROW_SCHEMA = v.object({ username: v.string(), registered: v.number() });

async function accountForThen(
  context: SiteContext,
  name: string,
): Promise<Readonly<Record<string, unknown>>> {
  const [row] = await queryRows(
    context.server,
    "SELECT username, registered FROM accounts WHERE username = ?1",
    name,
  );
  const isLoggedIn =
    accountNamed(context, name).token !== null &&
    (await postAs(context, name, "open_site")).type === "site_view";
  if (row === undefined) {
    return { name, exists: false, logged_in: isLoggedIn };
  }
  const { username, registered } = v.parse(ACCOUNT_ROW_SCHEMA, row);
  return { name: username, registered: registered === 1, logged_in: isLoggedIn, exists: true };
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
