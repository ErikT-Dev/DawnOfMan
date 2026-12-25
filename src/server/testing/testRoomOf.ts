import { env, exports } from "cloudflare:workers";
import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import { makeGuestToken } from "./makeGuestToken";
import { roomIdOf } from "./roomIdOf";
import { roomOfReply } from "./roomOfReply";
import { sendAs } from "./sendAs";

type TestRoom = { readonly id: string; readonly code: string; readonly token: string };

export async function testRoomOf(name: string, size: number): Promise<TestRoom> {
  const token = await makeGuestToken(name);
  await exports.default.fetch("https://dawn-of-man.test/site/test-rooms", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.SITE_SECRET}` },
    body: JSON.stringify({
      type: "create_test_room",
      protocolVersion: PROTOCOL_VERSION,
      token,
      size,
    }),
  });
  const { code } = roomOfReply((await sendAs(token, "open_site")).reply);
  return { id: await roomIdOf(code), code, token };
}
