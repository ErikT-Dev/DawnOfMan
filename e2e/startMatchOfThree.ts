import type { Browser, Page } from "@playwright/test";
import { acceptMatch } from "./acceptMatch";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { tribeNamesOn } from "./tribeNamesOn";
import type { WatchedPlayer } from "./WatchedPlayer";
import { WorkerTraffic } from "./WorkerTraffic";

type Windows = {
  readonly browser: Browser;
  readonly page: Page;
  readonly baseURL: string | undefined;
};

type StartedMatch = {
  readonly code: string;
  readonly inOrder: readonly [WatchedPlayer, WatchedPlayer, WatchedPlayer];
};

function watchedOn(page: Page, name: string): WatchedPlayer {
  return { ...playerOn(page, name), traffic: new WorkerTraffic(page) };
}

export async function startMatchOfThree({
  browser,
  page,
  baseURL,
}: Windows): Promise<StartedMatch> {
  const ann = watchedOn(page, "Ann");
  const bob = watchedOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  const cat = watchedOn(await secondWindow(browser, page, baseURL ?? ""), "Cat");
  const players = [ann, bob, cat];
  const code = await createRoom(ann, { size: 3 });
  await joinRoom(bob, code);
  await joinRoom(cat, code);
  await acceptMatch(players);
  const names = await tribeNamesOn(page);
  const [first, second, third] = names.flatMap((name) =>
    players.filter(({ username }) => username === name),
  );
  if (first === undefined || second === undefined || third === undefined) {
    throw new Error("the tribes panel does not name the three players");
  }
  return { code, inOrder: [first, second, third] };
}
