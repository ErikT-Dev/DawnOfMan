import { createHash } from "node:crypto";
import { noteSentEmails } from "./noteSentEmails.ts";
import { queryRows } from "./queryRows.ts";
import type { SiteContext } from "./SiteContext.ts";

const POLL_INTERVAL_MS = 20;
const LONGEST_WAIT_FOR_AN_EMAIL_MS = 2000;
const LONGEST_WAIT_FOR_ITS_LINK_MS = 10_000;

async function isTrueWithin(limitMs: number, isTrue: () => Promise<boolean>): Promise<boolean> {
  const givesUpAt = Date.now() + limitMs;
  while (Date.now() < givesUpAt) {
    if (await isTrue()) {
      return true;
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
  }
  return false;
}

async function isLinkKept({ server, emails }: SiteContext): Promise<boolean> {
  const linkHash = createHash("sha256")
    .update(emails.at(-1)?.linkToken ?? "")
    .digest("hex");
  const query = "SELECT 1 FROM email_links WHERE token_hash = ?1";
  return (await queryRows(server, query, linkHash)).length > 0;
}

export async function waitForResetEmail(context: SiteContext, by: string): Promise<void> {
  const countBefore = context.emails.length;
  const hasArrived = await isTrueWithin(LONGEST_WAIT_FOR_AN_EMAIL_MS, async () => {
    noteSentEmails(context, by);
    return Promise.resolve(context.emails.length > countBefore);
  });
  if (
    hasArrived &&
    !(await isTrueWithin(LONGEST_WAIT_FOR_ITS_LINK_MS, async () => isLinkKept(context)))
  ) {
    throw new Error(`the link of the reset email that ${by} asked for was never kept`);
  }
}
