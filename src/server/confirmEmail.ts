import type { ConfirmEmailIntent } from "../shared/ConfirmEmailIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { rejectedMessage } from "./rejectedMessage";
import { sha256Hex } from "./sha256Hex";

const LINK = `(SELECT account_id, email, email_key FROM email_links
WHERE token_hash = ?1 AND kind = 'confirm' AND expires_at > ?2) AS link`;

const LINK_OF_OWNER = `${LINK} JOIN accounts AS owner ON owner.id = link.account_id
AND owner.email_key = link.email_key AND owner.email_confirmed = 1`;

const CONFIRM = `UPDATE accounts
SET email = link.email, email_key = link.email_key, email_confirmed = 1 FROM ${LINK}
WHERE accounts.id = link.account_id AND NOT EXISTS (SELECT 1 FROM accounts AS other
WHERE other.email_key = link.email_key AND other.email_confirmed = 1
AND other.id <> link.account_id)`;

const TAKE_FROM_OTHERS = `UPDATE accounts
SET email = NULL, email_key = NULL, email_entered_at = NULL FROM ${LINK_OF_OWNER}
WHERE accounts.email_key = link.email_key AND accounts.id <> link.account_id`;

const END_LINKS = `DELETE FROM email_links WHERE kind = 'confirm'
AND email_key = (SELECT link.email_key FROM ${LINK_OF_OWNER})`;

export async function confirmEmail(
  env: Env,
  { linkToken }: ConfirmEmailIntent,
): Promise<SiteReply> {
  const tokenHash = await sha256Hex(linkToken);
  const now = Date.now();
  const [confirmed] = await env.DB.batch(
    [CONFIRM, TAKE_FROM_OTHERS, END_LINKS].map((change) =>
      env.DB.prepare(change).bind(tokenHash, now),
    ),
  );
  return confirmed?.meta.changes === 0
    ? rejectedMessage(null, "link_expired")
    : { type: "email_confirmed", protocolVersion: PROTOCOL_VERSION };
}
