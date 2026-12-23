import { env } from "cloudflare:workers";
import { emailKeyOf } from "../emailKeyOf";
import { makeGuestToken } from "./makeGuestToken";

type Address = { readonly email: string; readonly isConfirmed?: boolean };

export async function registeredToken(
  username: string,
  { email, isConfirmed = false }: Address,
): Promise<string> {
  const token = await makeGuestToken(username);
  await env.DB.prepare(
    `UPDATE accounts SET registered = 1, email = ?2, email_key = ?3, email_confirmed = ?4,
email_entered_at = ?5 WHERE username = ?1`,
  )
    .bind(username, email, emailKeyOf(email), isConfirmed ? 1 : 0, Date.now())
    .run();
  return token;
}
