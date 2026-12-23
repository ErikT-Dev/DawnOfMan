import { env } from "cloudflare:workers";
import * as v from "valibot";
import { settingOf } from "../settingOf";

const EMAILS_SCHEMA = v.array(
  v.object({
    to: v.string(),
    from: v.string(),
    subject: v.string(),
    text: v.string(),
    html: v.string(),
  }),
);

type ReceivedEmails = v.InferOutput<typeof EMAILS_SCHEMA>;

export async function emailsTo(address: string): Promise<ReceivedEmails> {
  const response = await fetch(`${settingOf(env, "EMAIL_SERVICE_ADDRESS") ?? ""}/emails`);
  const emails = v.parse(EMAILS_SCHEMA, await response.json());
  return emails.filter(({ to }) => to === address);
}
