import type { RoomMatch } from "./RoomMatch";
import { sendMessage } from "./sendMessage";
import type { ViewDelivery } from "./ViewDelivery";

export function sendViews(
  ctx: DurableObjectState,
  room: RoomMatch,
  views: ReadonlyArray<ViewDelivery>,
): void {
  for (const { seat, message } of views) {
    const account = room.players.find((player) => player.seat === seat)?.account;
    for (const viewer of account === undefined ? [] : ctx.getWebSockets(account)) {
      sendMessage(viewer, message);
    }
  }
}
