import { expect, type Page } from "@playwright/test";
import { parseSiteReply } from "../src/shared/parseSiteReply";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import type { SessionToken } from "../src/shared/SessionToken";
import { acceptMatch } from "./acceptMatch";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import { playerOn } from "./playerOn";
import { SCALED_CLOCK_SERVER } from "./SCALED_CLOCK_SERVER";
import { secondWindow } from "./secondWindow";
import { sessionTokenOf } from "./sessionTokenOf";
import { test } from "./test";

const TEST_TIME_MS = 90_000;
const CLOSES_WITHIN_MS = 40_000;
const POLL_EVERY_MS = 2_000;

test.use({ baseURL: SCALED_CLOCK_SERVER.url });

async function savedGameCodes(
  { request }: Page,
  token: SessionToken,
): Promise<ReadonlyArray<string>> {
  const data = { type: "open_site", protocolVersion: PROTOCOL_VERSION, token };
  const answer = await request.post(`${SCALED_CLOCK_SERVER.url}/api/site`, { data });
  const reply = parseSiteReply(await answer.text());
  return reply.ok && reply.value.type === "site_view"
    ? reply.value.view.savedGames.map(({ code }) => code)
    : [];
}

test("a match that everyone has gone away from becomes a saved game of each player", async ({
  page,
  browser,
}) => {
  test.setTimeout(TEST_TIME_MS);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, SCALED_CLOCK_SERVER.url), "Bob");
  const players = [ann, bob];
  const code = await createRoom(ann);
  await joinRoom(bob, code);
  await acceptMatch(players);
  const token = await sessionTokenOf(page);
  expect(await savedGameCodes(page, token)).toEqual([]);

  for (const player of players) {
    await player.page.goto("about:blank");
  }
  await expect
    .poll(async () => savedGameCodes(page, token), {
      timeout: CLOSES_WITHIN_MS,
      intervals: [POLL_EVERY_MS],
    })
    .toEqual([code]);
  for (const player of players) {
    await player.page.goto("/");
    const games = player.page.getByRole("region", { name: "Saved games" });
    await expect(games).toContainText(`Room ${code}`);
    for (const { username } of players) {
      await expect(games).toContainText(username);
    }
  }
});
