import * as v from "valibot";
import type { RoomSize } from "../../src/shared/RoomSize.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { TEST_ROOMS_PATH } from "../../src/shared/TEST_ROOMS_PATH.ts";
import { accountNamed } from "./accountNamed.ts";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import { SITE_REPLY_SCHEMA } from "./SITE_REPLY_SCHEMA.ts";
import { SITE_SECRET } from "./SITE_SECRET.ts";
import type { SiteContext } from "./SiteContext.ts";
import type { SiteReply } from "./SiteReply.ts";

const NOT_FOUND = 404;

type TestRoomRequest = {
  readonly name: string;
  readonly size: RoomSize;
  readonly hasSecret: boolean;
};

export async function createTestRoom(
  context: SiteContext,
  { name, size, hasSecret }: TestRoomRequest,
): Promise<SiteReply | null> {
  const { token } = accountNamed(context, name);
  const response = await context.server.fetch(`${SITE_ORIGIN}${TEST_ROOMS_PATH}`, {
    method: "POST",
    headers: hasSecret ? { Authorization: `Bearer ${SITE_SECRET}` } : {},
    body: JSON.stringify({
      type: "create_test_room",
      protocolVersion: PROTOCOL_VERSION,
      size,
      ...(token === null ? {} : { token }),
    }),
  });
  return response.status === NOT_FOUND
    ? null
    : v.parse(SITE_REPLY_SCHEMA, await response.json());
}
