import { actionsTodayOf } from "./actionsTodayOf.ts";
import * as v from "valibot";
import { FAILED_LOGINS_LAST_MS } from "../../src/server/FAILED_LOGINS_LAST_MS.ts";
import { hashLikeStored } from "../../src/server/hashLikeStored.ts";
import { PROFILE_CHANGE_LIMITS } from "../../src/server/PROFILE_CHANGE_LIMITS.ts";
import { accountNamed } from "./accountNamed.ts";
import { inExpectedOrder } from "./inExpectedOrder.ts";
import { MS_PER_DAY } from "./MS_PER_DAY.ts";
import { postAs } from "./postAs.ts";
import { queryRows } from "./queryRows.ts";
import { savedGamesOf } from "./savedGamesOf.ts";
import type { SiteContext } from "./SiteContext.ts";

const ACCOUNT_ROW_SCHEMA = v.object({
  username: v.string(),
  registered: v.number(),
  lastUsedAt: v.nullable(v.number()),
  email: v.nullable(v.string()),
  emailConfirmed: v.number(),
  passwordHash: v.nullable(v.string()),
  failedLogins: v.number(),
  emailsToday: v.number(),
  startsToday: v.number(),
  icon: v.pipe(v.string(), v.parseJson()),
  usernameChanges: v.number(),
  iconChanges: v.number(),
});

const EXPECTED_SCHEMA = v.array(v.object({
    name: v.string(),
    password: v.optional(v.string()),
    saved_games: v.optional(v.array(v.string())),
  }),
);

type ExpectedAccount = v.InferOutput<typeof EXPECTED_SCHEMA>[number];

const RECENT_CHANGES = "(SELECT COUNT(*) FROM profile_changes WHERE account_id = accounts.id";

const FIND_ACCOUNT = `SELECT username, registered,
COALESCE((SELECT MAX(last_used_at) FROM logins WHERE account_id = accounts.id), last_used_at) AS lastUsedAt,
email, email_confirmed AS emailConfirmed, password_hash AS passwordHash,
(SELECT COUNT(*) FROM failed_logins WHERE subject = 'account:' || accounts.id AND failed_at > ?2) AS failedLogins,
(SELECT COUNT(*) FROM sent_emails WHERE account_id = accounts.id AND day_ends_at > ?3) AS emailsToday,
(SELECT COUNT(*) FROM match_starts, json_each(match_starts.players) AS starter
WHERE starter.value = accounts.id AND is_continued = 0 AND day_ends_at > ?3) AS startsToday,
icon, ${RECENT_CHANGES} AND kind = 'username' AND changed_at > ?4) AS usernameChanges,
${RECENT_CHANGES} AND kind = 'icon' AND changed_at > ?5) AS iconChanges
FROM accounts WHERE username = ?1`;

function daysUnusedSince(lastUsedAt: number | null): number | undefined {
  return lastUsedAt === null
    ? undefined
    : Math.max(0, Math.floor((Date.now() - lastUsedAt) / MS_PER_DAY));
}

async function passwordForThen(
  passwordHash: string | null,
  expected: string | undefined,
): Promise<string | undefined> {
  if (expected === undefined || passwordHash === null) {
    return undefined;
  }
  const isExpected = (await hashLikeStored(expected, passwordHash)) === passwordHash;
  return isExpected ? expected : "another password";
}

async function accountForThen(
  context: SiteContext,
  { name, password, saved_games: savedGames }: ExpectedAccount,
): Promise<Readonly<Record<string, unknown>>> {
  const [row] = await queryRows(
    context.server,
    FIND_ACCOUNT,
    name,
    Date.now() - FAILED_LOGINS_LAST_MS,
    Date.now(),
    Date.now() - PROFILE_CHANGE_LIMITS.username.withinMs,
    Date.now() - PROFILE_CHANGE_LIMITS.icon.withinMs,
  );
  const site =
    accountNamed(context, name).token === null ? null : await postAs(context, name, "open_site");
  const isLoggedIn = site?.type === "site_view";
  if (row === undefined) {
    return { name, exists: false, logged_in: isLoggedIn };
  }
  const { username, registered, lastUsedAt, email, emailConfirmed, passwordHash, failedLogins, emailsToday, startsToday, icon, usernameChanges, iconChanges } = v.parse(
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
    password: await passwordForThen(passwordHash, password),
    failed_logins: failedLogins,
    emails_today: emailsToday,
    starts_today: startsToday,
    actions_today: await actionsTodayOf(context.server, name),
    icon,
    username_changes: usernameChanges,
    icon_changes: iconChanges,
    saved_games:
      savedGames === undefined
        ? undefined
        : inExpectedOrder(
            isLoggedIn
              ? site.view.savedGames.map(({ code }) => code)
              : await savedGamesOf(context.server, name),
            savedGames,
          ),
    exists: true,
  };
}

export async function accountsForThen(
  context: SiteContext,
  expected: unknown,
): Promise<ReadonlyArray<unknown>> {
  const accounts = [];
  for (const account of v.parse(EXPECTED_SCHEMA, expected)) {
    accounts.push(await accountForThen(context, account));
  }
  return accounts;
}
