import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { accountIdFor } from "../shared/testing/accountIdFor";
import { SiteStore } from "./SiteStore";
import { ANN_TOKEN, FakeSite, NEW_TOKEN } from "./testing/FakeSite";
import { siteViewOf } from "./testing/siteViewOf";

function storeOn(site: FakeSite): SiteStore {
  return new SiteStore(site);
}

describe("SiteStore", () => {
  it("asks for a free username once when the browser holds no session token", async () => {
    const site = new FakeSite(null, () => FakeSite.visitor("Swift River Hunter"));
    const store = storeOn(site);
    expect(store.getState().isOpening).toBe(false);
    await store.refresh();
    await store.refresh();
    expect(site.intents).toEqual([{ type: "open_site", protocolVersion: PROTOCOL_VERSION }]);
    expect(store.getState()).toMatchObject({
      view: null,
      token: null,
      suggestedUsername: "Swift River Hunter",
    });
  });

  it("asks for a free username after the login turns out to have ended", async () => {
    const site = new FakeSite(ANN_TOKEN, (intent) =>
      "token" in intent
        ? FakeSite.rejected("not_logged_in")
        : FakeSite.visitor("Swift River Hunter"),
    );
    const store = storeOn(site);
    await store.joinRoom("Ann", "ABCDEF");
    expect(site.intentTypes()).toEqual(["join_room", "open_site"]);
    expect(store.getState()).toMatchObject({
      token: null,
      suggestedUsername: "Swift River Hunter",
      rejection: "not_logged_in",
    });
  });

  it("opens the site with the saved token and keeps the view it gets", async () => {
    const view = siteViewOf("Ann", {});
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(view));
    const store = storeOn(site);
    expect(store.getState().isOpening).toBe(true);
    await store.refresh();
    expect(site.intents).toEqual([
      { type: "open_site", protocolVersion: PROTOCOL_VERSION, token: ANN_TOKEN },
    ]);
    expect(store.getState()).toMatchObject({ view, isOpening: false });
  });

  it.each([
    ["the server does not know", "invalid_token"],
    ["whose login has run out", "not_logged_in"],
  ] as const)("forgets a token %s and shows no rejection for it", async (situation, reason) => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.rejected(reason));
    const store = storeOn(site);
    await store.refresh();
    expect(site.savedToken).toBeNull();
    expect(store.getState()).toMatchObject({ token: null, view: null, rejection: null });
  });

  it("passes a human check for the guest and another for the private room for 2 they create", async () => {
    const site = new FakeSite(null, (intent) =>
      intent.type === "make_guest"
        ? FakeSite.guestMade(siteViewOf("Ann", null))
        : FakeSite.view(siteViewOf("Ann", {})),
    );
    const store = storeOn(site);
    await store.createRoom("Ann", { isPublic: false, size: 2 });
    expect(site.intents).toEqual([
      {
        type: "make_guest",
        protocolVersion: PROTOCOL_VERSION,
        username: "Ann",
        humanCheck: "human-1",
      },
      {
        type: "create_room",
        protocolVersion: PROTOCOL_VERSION,
        token: ANN_TOKEN,
        isPublic: false,
        size: 2,
        humanCheck: "human-2",
      },
    ]);
    expect(site.savedToken).toBe(ANN_TOKEN);
    expect(store.getState().view?.room?.state).toBe("waiting");
  });

  it("stops at a rejected username and keeps the reason to show", async () => {
    const site = new FakeSite(null, () => FakeSite.rejected("username_taken"));
    const store = storeOn(site);
    await store.joinRoom("Ann", "ABCDEF");
    expect(site.intentTypes()).toEqual(["make_guest"]);
    expect(store.getState()).toMatchObject({ rejection: "username_taken", isSending: false });
  });

  it.each([
    ["failed", "human_check_failed"],
    ["cancelled", null],
  ] as const)("sends nothing when the human check is %s", async (kind, rejection) => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", {})));
    site.humanCheckAnswer = { kind };
    const store = storeOn(site);
    await store.createRoom("Ann", { isPublic: false, size: 2 });
    expect(site.intents).toEqual([]);
    expect(store.getState()).toMatchObject({ rejection, isSending: false });
  });

  it("joins with the code for a guest it already has", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", {})));
    const store = storeOn(site);
    await store.joinRoom("ignored", "ABCDEF");
    expect(site.intents).toEqual([
      { type: "join_room", protocolVersion: PROTOCOL_VERSION, token: ANN_TOKEN, code: "ABCDEF" },
    ]);
  });

  it("clears the shown rejection when the next action starts but not on a refresh", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.rejected("room_not_found"));
    const store = storeOn(site);
    await store.joinRoom("Ann", "ZZZZZZ");
    site.answerWith(() => FakeSite.view(siteViewOf("Ann", null)));
    await store.refresh();
    expect(store.getState().rejection).toBe("room_not_found");
    await store.joinRoom("Ann", "ABCDEF");
    expect(store.getState().rejection).toBeNull();
  });

  it("drops a refresh that an action overtook", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", null)));
    const store = storeOn(site);
    const refreshing = store.refresh();
    site.answerWith(() => FakeSite.view(siteViewOf("Ann", {})));
    await store.createRoom("Ann", { isPublic: false, size: 2 });
    await refreshing;
    expect(store.getState().view?.room?.code).toBe("ABCDEF");
  });

  it("stays outdated and sends nothing more once the server reports another protocol", async () => {
    const site = new FakeSite(ANN_TOKEN, () => ({ ok: false, error: "outdated" }));
    const store = storeOn(site);
    await store.refresh();
    await store.refresh();
    await store.createRoom("Ann", { isPublic: false, size: 2 });
    expect(site.intents).toHaveLength(1);
    expect(store.getState().failure).toBe("outdated");
  });

  it("reports an unreachable site until a reply arrives", async () => {
    const site = new FakeSite(ANN_TOKEN, () => ({ ok: false, error: "unreachable" }));
    const store = storeOn(site);
    await store.refresh();
    expect(store.getState().failure).toBe("unreachable");
    site.answerWith(() => FakeSite.view(siteViewOf("Ann", null)));
    await store.refresh();
    expect(store.getState().failure).toBeNull();
  });

  it("follows the players online once the login is known, and once per login", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", null)));
    const store = storeOn(site);
    expect(site.followedAs).toEqual([]);
    await store.refresh();
    await store.refresh();
    expect(site.followedAs).toEqual([ANN_TOKEN]);
    const { icon } = siteViewOf("Bob", null);
    const players = [
      { account: accountIdFor("Bob"), username: "Bob", icon, status: "in_a_match" },
    ] as const;
    site.sendPlayersOnline(players);
    expect(store.getState().playersOnline).toEqual(players);
  });

  it("shows the saved games it hears of beside the rest of the player's view", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", null)));
    const store = storeOn(site);
    await store.refresh();
    const view = siteViewOf("Ann", null);
    const savedGames = [
      {
        code: "ABCDEF",
        round: 7,
        victoryPoints: 12,
        closedAt: 1_000,
        players: [
          {
            account: accountIdFor("Bob"),
            username: "Bob",
            icon: view.icon,
            hasLeft: false,
            isWaiting: true,
          },
        ],
      },
    ];
    site.sendSavedGames(savedGames);
    expect(store.getState().view).toEqual({ ...view, savedGames });
  });

  it("follows the players online as the new player when a visitor becomes a guest", async () => {
    const site = new FakeSite(null, () => FakeSite.visitor("Swift River Hunter"));
    const store = storeOn(site);
    await store.refresh();
    site.answerWith((intent) =>
      intent.type === "make_guest"
        ? FakeSite.guestMade(siteViewOf("Ann", null))
        : FakeSite.view(siteViewOf("Ann", {})),
    );
    await store.joinRoom("Ann", "ABCDEF");
    expect(site.followedAs).toEqual([null, ANN_TOKEN]);
    expect(site.followerCount()).toBe(1);
  });

  it("follows the players online as a visitor when the saved login has ended", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.rejected("not_logged_in"));
    await storeOn(site).refresh();
    expect(site.followedAs).toEqual([null]);
  });

  it("keeps the login another tab has saved when its own login ends", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.visitor("Swift River Hunter"));
    const store = storeOn(site);
    site.savedToken = NEW_TOKEN;
    await store.endLogin(ANN_TOKEN);
    expect(site.savedToken).toBe(NEW_TOKEN);
    expect(store.getState()).toMatchObject({
      token: null,
      suggestedUsername: "Swift River Hunter",
    });
  });

  it("asks for one free username when the room ends the login before the site answers", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.visitor("Swift River Hunter"));
    const store = storeOn(site);
    await store.runStep(async () => {
      await store.endLogin(ANN_TOKEN);
      return FakeSite.answered("logged_out");
    });
    expect(site.intentTypes()).toEqual(["open_site"]);
    expect(store.getState().suggestedUsername).toBe("Swift River Hunter");
  });

  it("ignores the end of a login it no longer uses", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", null)));
    const store = storeOn(site);
    await store.endLogin(NEW_TOKEN);
    await store.checkLogin(NEW_TOKEN);
    expect(site.intents).toEqual([]);
    expect(store.getState().token).toBe(ANN_TOKEN);
  });

  it("gives up everything it shows but the login when the site goes into maintenance", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", {})));
    const store = storeOn(site);
    await store.refresh();
    site.startMaintenance();
    expect(store.getState()).toMatchObject({ isUnderMaintenance: true, view: null });
    expect(site.savedToken).toBe(ANN_TOKEN);
    expect(site.followerCount()).toBe(0);
  });

  it("notices maintenance from the answer to anything it sends, and shows no rejection", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.rejected("maintenance"));
    const store = storeOn(site);
    await store.joinRoom("Ann", "ABCDEF");
    expect(store.getState()).toMatchObject({ isUnderMaintenance: true, rejection: null });
    expect(site.followerCount()).toBe(0);
  });

  it("goes on as before once the site answers again", async () => {
    const view = siteViewOf("Ann", {});
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(view));
    const store = storeOn(site);
    await store.refresh();
    site.startMaintenance();
    await store.refresh();
    expect(store.getState().isUnderMaintenance).toBe(true);
    site.answerWith(() => FakeSite.view(view));
    await store.refresh();
    expect(store.getState()).toMatchObject({
      isUnderMaintenance: false,
      view,
      roomFarewell: null,
    });
    expect(site.followedAs).toEqual([ANN_TOKEN, ANN_TOKEN]);
    expect(site.followerCount()).toBe(1);
  });
});
