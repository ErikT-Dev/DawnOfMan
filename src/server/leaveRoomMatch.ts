import type { AccountId } from "../shared/AccountId";
import { isBot } from "./isBot";
import { makeLeaving } from "./makeLeaving";
import { playersStillIn } from "./playersStillIn";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

export function leaveRoomMatch(
  room: RoomMatch,
  accounts: ReadonlyArray<AccountId>,
  leavesAt: number,
): RoomMessageOutcome | null {
  const stillIn = playersStillIn(room);
  const leaving = stillIn.filter(({ account }) => accounts.includes(account));
  const staying = stillIn.filter((player) => !leaving.includes(player));
  const isPersonStaying = staying.some(({ account }) => !isBot(account));
  const [first, ...others] = (isPersonStaying ? leaving : stillIn).map(({ seat }) => seat);
  return leaving.length === 0 || first === undefined
    ? null
    : makeLeaving(room, [first, ...others], leavesAt);
}
