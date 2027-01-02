import type { APIRequestContext, Browser, Page } from "@playwright/test";
import { acceptMatch } from "./acceptMatch";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import type { MatchMoment } from "./MatchMoment";
import { playerOn } from "./playerOn";
import { playUntil } from "./playUntil";
import { secondWindow } from "./secondWindow";

type Windows = {
  readonly browser: Browser;
  readonly page: Page;
  readonly baseURL: string | undefined;
  readonly request: APIRequestContext;
};

type ReachedMatch<Found> = {
  readonly page: Page;
  readonly otherPage: Page;
  readonly found: Found;
};

export async function matchAt<Found>(
  { browser, page, baseURL, request }: Windows,
  moment: MatchMoment<Found>,
): Promise<ReachedMatch<Found>> {
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const code = await createRoom(ann);
  await joinRoom(bob, code);
  await acceptMatch([ann, bob]);
  const { player, found } = await playUntil({ players: [ann, bob], code, request }, moment);
  const other = player === ann ? bob : ann;
  return { page: player.page, otherPage: other.page, found };
}
