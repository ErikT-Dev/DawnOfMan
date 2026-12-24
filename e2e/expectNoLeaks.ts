import type { APIRequestContext, Page } from "@playwright/test";
import type { PlayerCount } from "../src/rules/PlayerCount";
import { expectNoHiddenGameInformation } from "./expectNoHiddenGameInformation";
import { expectNothingHidden } from "./expectNothingHidden";
import { readRoomState } from "./readRoomState";
import { sessionTokenOf } from "./sessionTokenOf";
import type { WorkerTraffic } from "./WorkerTraffic";

type WatchedPlayer = {
  readonly page: Page;
  readonly traffic: WorkerTraffic;
};

export async function expectNoLeaks(
  players: ReadonlyArray<WatchedPlayer> & { readonly length: PlayerCount },
  code: string,
  request: APIRequestContext,
): Promise<void> {
  const { state, seed } = await readRoomState(request, code, players.length);
  const tokens = await Promise.all(players.map(async ({ page }) => sessionTokenOf(page)));
  for (const [index, { traffic }] of players.entries()) {
    const otherTokens = tokens.filter((token, tokenIndex) => tokenIndex !== index);
    expectNothingHidden(await traffic.receivedMessages(), otherTokens);
    expectNoHiddenGameInformation(traffic.roomMessages(), { state, seed, otherTokens });
  }
}
