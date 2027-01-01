import type { Page } from "@playwright/test";
import { parseServerMessage } from "../src/shared/parseServerMessage";
import { ROOM_CONNECTION } from "./ROOM_CONNECTION";

export function ownPieceIds(page: Page): () => ReadonlyArray<number> {
  let latest: ReadonlyArray<number> = [];
  page.on("websocket", (socket) => {
    if (!ROOM_CONNECTION.test(new URL(socket.url()).pathname)) {
      return;
    }
    socket.on("framereceived", ({ payload }) => {
      const message = parseServerMessage(payload.toString());
      if (message.ok && message.value.type === "view") {
        latest = message.value.view.own.pieces.map(({ id }) => id);
      }
    });
  });
  return () => latest;
}
