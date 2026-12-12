import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import { sendSiteIntent } from "./sendSiteIntent";

type SiteAnswer = Awaited<ReturnType<typeof sendSiteIntent>>;

export async function sendAs(
  token: string,
  type: string,
  fields: Readonly<Record<string, unknown>> = {},
): Promise<SiteAnswer> {
  return sendSiteIntent({ ...fields, type, protocolVersion: PROTOCOL_VERSION, token });
}
