import { describe, expect, it } from "vitest";
import type { CloseVoteView } from "../shared/CloseVoteView";
import type { RoomView } from "../shared/RoomView";
import { SiteStore } from "./SiteStore";
import { siteNoticeText } from "./siteNoticeText";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { savedGameOf } from "./testing/savedGameOf";
import { siteViewOf } from "./testing/siteViewOf";

const VOTE: CloseVoteView = {
  calledBy: "Bob",
  askedCount: 1,
  yesCount: 0,
  endsAt: 60_000,
  mustAnswer: true,
};
const CLOSED = FakeSite.view({ ...siteViewOf("Ann", null), savedGames: [savedGameOf()] });
const BY_VOTE = "The players voted to close the match in room ABCDEF. It is kept as a saved game.";
const UNSURE =
  "The match in room ABCDEF was closed, by a vote or because every player was away for 5 minutes. It is kept as a saved game.";

function runningRoom(closeVote: CloseVoteView | null): RoomView {
  const { room } = siteViewOf("Ann", { players: ["Ann", "Bob"], state: "running", closeVote });
  if (room === null) {
    throw new Error("The site view has no room.");
  }
  return room;
}

async function storeInMatch(): Promise<{ readonly site: FakeSite; readonly store: SiteStore }> {
  const site = new FakeSite(ANN_TOKEN, () =>
    FakeSite.view({ ...siteViewOf("Ann", null), room: runningRoom(null) }),
  );
  const store = new SiteStore(site);
  await store.refresh();
  site.answerWith(() => CLOSED);
  return { site, store };
}

async function answerTheVote(store: SiteStore): Promise<void> {
  await store.runStep(async (post) =>
    post({ type: "open_site", protocolVersion: 0, token: ANN_TOKEN }),
  );
}

describe("the notice after a match was closed", () => {
  it("names the vote to a player who was asked", async () => {
    const { store } = await storeInMatch();
    store.followRoom(runningRoom(VOTE));
    await store.leaveRoom("ABCDEF", "match_closed");
    expect(siteNoticeText(store.getState())).toBe(BY_VOTE);
  });

  it("names the vote when the connection ends before the site answers", async () => {
    const { store } = await storeInMatch();
    store.followRoom(runningRoom(VOTE));
    const leaving = store.leaveRoom("ABCDEF", "match_closed");
    store.loseRoomConnection();
    await leaving;
    expect(siteNoticeText(store.getState())).toBe(BY_VOTE);
  });

  it("names the vote to the player whose answer closed the match", async () => {
    const { store } = await storeInMatch();
    store.followRoom(runningRoom(VOTE));
    await answerTheVote(store);
    expect(siteNoticeText(store.getState())).toBe(BY_VOTE);
  });

  it("tells a player who closed it alone that nobody else was connected", async () => {
    const { store } = await storeInMatch();
    await answerTheVote(store);
    expect(siteNoticeText(store.getState())).toBe(
      "You closed the match in room ABCDEF: no other player was connected. It is kept as a saved game.",
    );
  });

  it("names both causes to a player who was away while it closed", async () => {
    const { store } = await storeInMatch();
    store.followRoom(runningRoom(VOTE));
    store.loseRoomConnection();
    await store.leaveRoom("ABCDEF", "left_room");
    expect(siteNoticeText(store.getState())).toBe(UNSURE);
  });

  it("says nothing of closing to a player whose match is not a saved game", async () => {
    const { site, store } = await storeInMatch();
    site.answerWith(() => FakeSite.view(siteViewOf("Ann", null)));
    await answerTheVote(store);
    expect(siteNoticeText(store.getState())).toBeNull();
  });
});
