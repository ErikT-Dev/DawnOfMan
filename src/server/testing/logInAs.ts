import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import { sendSiteIntent } from "./sendSiteIntent";

type SiteAnswer = Awaited<ReturnType<typeof sendSiteIntent>>;

export async function logInAs(
  usernameOrEmail: string,
  password: string,
  fields: Readonly<Record<string, unknown>> = {},
): Promise<SiteAnswer> {
  return sendSiteIntent({
    type: "log_in",
    protocolVersion: PROTOCOL_VERSION,
    usernameOrEmail,
    password,
    ...fields,
  });
}
