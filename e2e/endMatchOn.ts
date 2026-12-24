import type { Page } from "@playwright/test";
import * as v from "valibot";
import { ROOM_VIEW_SCHEMA } from "../src/shared/ROOM_VIEW_SCHEMA";
import type { RoomView } from "../src/shared/RoomView";
import type { Seat } from "../src/shared/Seat";

const ROOM_CONNECTION = /\/api\/rooms\/[^/]+\/connect$/u;
const VIEW_MESSAGE_SCHEMA = v.looseObject({ type: v.literal("view"), view: v.looseObject({}) });
const ROOM_MESSAGE_SCHEMA = v.looseObject({
  type: v.literal("room_view"),
  room: ROOM_VIEW_SCHEMA,
});

type ShowRoom = (change: Partial<RoomView>) => void;

export async function endMatchOn(
  page: Page,
  winners: ReadonlyArray<Seat>,
  ended: Partial<RoomView> = {},
): Promise<ShowRoom> {
  let shown: Partial<RoomView> = { ...ended, state: "ended" };
  const resends: Array<() => void> = [];
  await page.routeWebSocket(ROOM_CONNECTION, (socket) => {
    const server = socket.connectToServer();
    server.onMessage((message) => {
      const parsed: unknown = JSON.parse(String(message));
      const view = v.safeParse(VIEW_MESSAGE_SCHEMA, parsed);
      const room = v.safeParse(ROOM_MESSAGE_SCHEMA, parsed);
      if (view.success) {
        const { output } = view;
        socket.send(JSON.stringify({ ...output, view: { ...output.view, winners, clock: null } }));
      } else if (room.success) {
        const { output } = room;
        resends.push(() => {
          socket.send(JSON.stringify({ ...output, room: { ...output.room, ...shown } }));
        });
        resends.at(-1)?.();
      } else {
        socket.send(message);
      }
    });
  });
  await page.reload();
  return (change) => {
    shown = { ...shown, ...change };
    resends.at(-1)?.();
  };
}
