import { EMAIL_TEXTS } from "../../src/server/EMAIL_TEXTS.ts";
import type { EmailKind } from "../../src/server/EmailKind.ts";
import type { SiteContext } from "./SiteContext.ts";
import { SITE_SERVER } from "./SITE_SERVER.ts";

const KINDS: ReadonlyArray<EmailKind> = ["confirm", "in_use", "reset"];
const LINK_TOKEN = /#[a-z]+=(?<token>[0-9a-f]+)/u;

function kindOf(subject: string): EmailKind {
  const kind = KINDS.find((candidate) => EMAIL_TEXTS[candidate].subject === subject);
  if (kind === undefined) {
    throw new Error(`the site driver does not know the email "${subject}"`);
  }
  return kind;
}

export function noteSentEmails(context: SiteContext, by: string | null): void {
  for (const { to, subject, text } of SITE_SERVER.takeEmails()) {
    const linkToken = LINK_TOKEN.exec(text)?.groups?.["token"] ?? null;
    context.emails.push({ by, to, kind: kindOf(subject), linkToken });
  }
}
