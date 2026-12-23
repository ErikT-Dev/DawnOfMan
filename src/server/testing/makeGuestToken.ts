import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import { sendSiteIntent } from "./sendSiteIntent";

export async function makeGuestToken(username: string): Promise<string> {
  const { reply } = await sendSiteIntent({
    type: "make_guest",
    protocolVersion: PROTOCOL_VERSION,
    username,
    humanCheck: crypto.randomUUID(),
  });
  const token: unknown =
    typeof reply === "object" && reply !== null ? Reflect.get(reply, "token") : undefined;
  if (typeof token !== "string") {
    throw new Error(`no guest was made for ${username}`);
  }
  return token;
}
