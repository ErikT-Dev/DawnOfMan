import type { AccountId } from "../shared/AccountId";
import { actionsTodayIn } from "./actionsTodayIn";
import { endOfUtcDay } from "./endOfUtcDay";
import { isBot } from "./isBot";
import type { RoomMatch } from "./RoomMatch";

export function withActionCounted(room: RoomMatch, account: AccountId, at: number): RoomMatch {
  if (room.players.some((player) => isBot(player.account))) {
    return room;
  }
  const { dayActions } = room;
  const today =
    dayActions.dayEndsAt > at ? dayActions : { dayEndsAt: endOfUtcDay(at), actions: {} };
  const actions = { ...today.actions, [account]: actionsTodayIn(today, account, at) + 1 };
  return { ...room, dayActions: { ...today, actions } };
}
