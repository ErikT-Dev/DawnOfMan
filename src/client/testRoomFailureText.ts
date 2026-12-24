import type { TestRoomFailure } from "../hosts/TestRoomFailure";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { UNREACHABLE_TEXT } from "./UNREACHABLE_TEXT";

const TEST_ROOM_FAILURE_TEXTS: Readonly<Record<TestRoomFailure, string>> = {
  ...REASON_TEXTS,
  wrong_secret: "That is not the site's secret.",
  unreachable: UNREACHABLE_TEXT,
  outdated: REASON_TEXTS.wrong_protocol_version,
};

export function testRoomFailureText(failure: TestRoomFailure): string {
  return TEST_ROOM_FAILURE_TEXTS[failure];
}
