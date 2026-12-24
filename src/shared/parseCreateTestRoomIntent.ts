import * as v from "valibot";
import type { CreateTestRoomIntent } from "./CreateTestRoomIntent";
import type { MessageRejection } from "./MessageRejection";
import { parseTypedMessage } from "./parseTypedMessage";
import type { Result } from "./Result";
import { ROOM_SIZES } from "./ROOM_SIZES";
import { SESSION_TOKEN_ENTRY } from "./SESSION_TOKEN_ENTRY";

const CREATE_TEST_ROOM = "create_test_room";

const CREATE_TEST_ROOM_SCHEMA: v.GenericSchema<unknown, CreateTestRoomIntent> = v.object({
  type: v.literal(CREATE_TEST_ROOM),
  protocolVersion: v.number(),
  token: v.exactOptional(SESSION_TOKEN_ENTRY),
  size: v.picklist(ROOM_SIZES),
});

export function parseCreateTestRoomIntent(
  raw: string,
): Result<CreateTestRoomIntent, MessageRejection> {
  return parseTypedMessage(raw, { types: [CREATE_TEST_ROOM], schema: CREATE_TEST_ROOM_SCHEMA });
}
