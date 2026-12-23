import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import { sendSiteIntent } from "./sendSiteIntent";

type SiteAnswer = Awaited<ReturnType<typeof sendSiteIntent>>;

export async function signUpAs(
  username: string,
  fields: Readonly<Record<string, unknown>> = {},
): Promise<SiteAnswer> {
  return sendSiteIntent({
    type: "sign_up",
    protocolVersion: PROTOCOL_VERSION,
    username,
    email: `${username}@example.com`,
    password: "hunter-gatherer",
    humanCheck: crypto.randomUUID(),
    ...fields,
  });
}
