import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { emailKeyOf } from "./emailKeyOf";
import { reserveEmail } from "./reserveEmail";
import { sendLink } from "./sendLink";

const RESET_LINK_LASTS_MS = 3_600_000;

const FIND_OWNER = "SELECT id, email FROM accounts WHERE email_key = ?1 AND email_confirmed = 1";

const OWNER_SCHEMA = v.nullable(v.object({ id: ACCOUNT_ID_SCHEMA, email: v.string() }));

async function sendToOwner(env: Env, email: string, siteAddress: string): Promise<void> {
  const row = await env.DB.prepare(FIND_OWNER).bind(emailKeyOf(email)).first();
  const owner = v.parse(OWNER_SCHEMA, row);
  if (owner === null) {
    return;
  }
  const reservation = await reserveEmail(env.DB, owner.id, owner.email);
  if (!reservation.ok) {
    return;
  }
  const keepLink = await sendLink(env, reservation.value, {
    kind: "reset",
    lastsMs: RESET_LINK_LASTS_MS,
    siteAddress,
  });
  if (keepLink === null) {
    console.error("The email service did not take a password reset email.");
    return;
  }
  await keepLink.run();
}

export async function sendResetLink(env: Env, email: string, siteAddress: string): Promise<void> {
  try {
    await sendToOwner(env, email, siteAddress);
  } catch {
    console.error("A password reset could not be finished.");
  }
}
