import { env } from "cloudflare:workers";

export async function databaseRows(): Promise<ReadonlyArray<unknown>> {
  const [accounts, rooms, logins, failedLogins, sentEmails, emailLinks] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM accounts ORDER BY id"),
    env.DB.prepare("SELECT * FROM rooms ORDER BY id"),
    env.DB.prepare("SELECT * FROM logins ORDER BY token_hash"),
    env.DB.prepare("SELECT * FROM failed_logins ORDER BY subject, failed_at, id"),
    env.DB.prepare("SELECT * FROM sent_emails ORDER BY id"),
    env.DB.prepare("SELECT * FROM email_links ORDER BY token_hash"),
  ]);
  return [
    accounts?.results ?? [],
    rooms?.results ?? [],
    logins?.results ?? [],
    failedLogins?.results ?? [],
    sentEmails?.results ?? [],
    emailLinks?.results ?? [],
  ];
}
