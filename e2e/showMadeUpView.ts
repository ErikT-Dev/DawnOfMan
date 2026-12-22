import type { Page } from "@playwright/test";
import * as v from "valibot";
import type { PlayerView } from "../src/shared/PlayerView";

const ROOM_CONNECTION = /\/api\/rooms\/[^/]+\/connect$/u;

const VIEW_MESSAGE_SCHEMA = v.looseObject({
  type: v.literal("view"),
  view: v.looseObject({ stateVersion: v.number() }),
});

function withMadeUpView(message: string | Buffer, madeUp: PlayerView): string | Buffer {
  if (typeof message !== "string") {
    return message;
  }
  const parsed = v.safeParse(VIEW_MESSAGE_SCHEMA, JSON.parse(message));
  if (!parsed.success) {
    return message;
  }
  const { stateVersion } = parsed.output.view;
  return JSON.stringify({ ...parsed.output, view: { ...madeUp, stateVersion } });
}

export async function showMadeUpView(page: Page, madeUp: PlayerView): Promise<void> {
  await page.routeWebSocket(ROOM_CONNECTION, (socket) => {
    const server = socket.connectToServer();
    server.onMessage((message) => {
      socket.send(withMadeUpView(message, madeUp));
    });
  });
  await page.reload();
}
