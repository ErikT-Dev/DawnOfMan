import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import { sendSiteIntent } from "./sendSiteIntent";

type SiteAnswer = Awaited<ReturnType<typeof sendSiteIntent>>;

export async function confirmWith(linkToken: unknown): Promise<SiteAnswer> {
  return sendSiteIntent({ type: "confirm_email", protocolVersion: PROTOCOL_VERSION, linkToken });
}
