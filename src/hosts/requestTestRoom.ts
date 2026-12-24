import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RoomSize } from "../shared/RoomSize";
import type { SessionToken } from "../shared/SessionToken";
import { TEST_ROOMS_PATH } from "../shared/TEST_ROOMS_PATH";
import { siteAnswerOf } from "./siteAnswerOf";
import type { TestRoomFailure } from "./TestRoomFailure";

type TestRoomFetch = (
  url: string,
  init: {
    readonly method: "POST";
    readonly headers: Readonly<Record<string, string>>;
    readonly body: string;
  },
) => Promise<{ readonly status: number; readonly text: () => Promise<string> }>;

type TestRoomRequest = {
  readonly secret: string;
  readonly token: SessionToken;
  readonly size: RoomSize;
};

const NOT_FOUND = 404;

export async function requestTestRoom(
  fetchTestRoom: TestRoomFetch,
  { secret, token, size }: TestRoomRequest,
): Promise<TestRoomFailure | null> {
  const intent = { type: "create_test_room", protocolVersion: PROTOCOL_VERSION, token, size };
  try {
    const response = await fetchTestRoom(TEST_ROOMS_PATH, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}` },
      body: JSON.stringify(intent),
    });
    if (response.status === NOT_FOUND) {
      return "wrong_secret";
    }
    const answer = siteAnswerOf(await response.text());
    if (!answer.ok) {
      return answer.error;
    }
    return answer.value.type === "rejected" ? answer.value.reason : null;
  } catch {
    return "unreachable";
  }
}
