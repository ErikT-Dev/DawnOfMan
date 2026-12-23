import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import { SiteScreens } from "./SiteScreens";
import { SiteStore } from "./SiteStore";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { siteViewOf } from "./testing/siteViewOf";
import { WAITING_ROOM_REFRESH_MS } from "./WAITING_ROOM_REFRESH_MS";

function renderSite(site: FakeSite, onReload = vi.fn(), rooms = new FakeGameRooms()): void {
  render(
    <SiteScreens
      store={new SiteStore(site)}
      gameParts={rooms.parts}
      humanCheck={null}
      onReload={onReload}
    />,
  );
}

describe("SiteScreens", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("asks a player without an account for a username in the lobby", async () => {
    renderSite(new FakeSite(null, () => FakeSite.rejected("unknown_action")));
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Username" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Room code" })).toBeDefined();
  });

  it("fills in a free username that can be used as it is", async () => {
    const site = new FakeSite(null, (intent) =>
      intent.type === "open_site"
        ? FakeSite.visitor("Swift River Hunter")
        : FakeSite.rejected("human_check_failed"),
    );
    renderSite(site);
    expect(await screen.findByDisplayValue("Swift River Hunter")).toBe(
      screen.getByRole("textbox", { name: "Username" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Create room" }));
    await screen.findByRole("alert");
    expect(site.intents.at(-1)).toMatchObject({
      type: "make_guest",
      username: "Swift River Hunter",
    });
  });

  it("keeps an emptied username field empty", async () => {
    renderSite(new FakeSite(null, () => FakeSite.visitor("Swift River Hunter")));
    const field = await screen.findByDisplayValue("Swift River Hunter");
    fireEvent.change(field, { target: { value: "" } });
    expect(screen.getByRole("textbox", { name: "Username" })).toHaveProperty("value", "");
  });

  it("links the rules page from the lobby", async () => {
    renderSite(new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", null))));
    await screen.findByRole("heading", { name: "Lobby" });
    expect(screen.getByRole("link", { name: "Rules" }).getAttribute("href")).toBe("/rules/");
  });

  it("makes a guest and opens the waiting room with the room code on Create room", async () => {
    const site = new FakeSite(null, () => FakeSite.visitor("Swift River Hunter"));
    renderSite(site);
    await screen.findByDisplayValue("Swift River Hunter");
    site.answerWith((intent) =>
      intent.type === "make_guest"
        ? FakeSite.guestMade(siteViewOf("Ann", null))
        : FakeSite.view(siteViewOf("Ann", {})),
    );
    fireEvent.change(await screen.findByRole("textbox", { name: "Username" }), {
      target: { value: "Ann" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create room" }));
    expect(await screen.findByRole("heading", { name: "Waiting room" })).toBeDefined();
    expect(screen.getByRole("definition").textContent).toBe("ABCDEF");
    expect(screen.getByRole("heading", { name: "Players (1 of 2)" })).toBeDefined();
    expect(site.intentTypes()).toEqual(["open_site", "make_guest", "create_room"]);
  });

  it("creates a room for the number of players chosen and shows its places", async () => {
    const site = new FakeSite(ANN_TOKEN, (intent) =>
      intent.type === "create_room"
        ? FakeSite.view(siteViewOf("Ann", { size: intent.size }))
        : FakeSite.view(siteViewOf("Ann", null)),
    );
    renderSite(site);
    const sizes = await screen.findByRole("combobox", { name: "Players" });
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      "2 players",
      "3 players",
      "4 players",
    ]);
    fireEvent.change(sizes, { target: { value: "3" } });
    fireEvent.click(screen.getByRole("button", { name: "Create room" }));
    expect(await screen.findByRole("heading", { name: "Players (1 of 3)" })).toBeDefined();
    expect(site.intents.at(-1)).toMatchObject({ type: "create_room", isPublic: false, size: 3 });
  });

  it("shows a known player their username and sends the code in capitals on Join room", async () => {
    const site = new FakeSite(ANN_TOKEN, (intent) =>
      intent.type === "join_room"
        ? FakeSite.rejected("room_not_found")
        : FakeSite.view(siteViewOf("Ann", null)),
    );
    renderSite(site);
    expect(await screen.findByText("Ann")).toBeDefined();
    expect(screen.queryByRole("textbox", { name: "Username" })).toBeNull();
    fireEvent.change(screen.getByRole("textbox", { name: "Room code" }), {
      target: { value: "zzzzzz" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Join room" }));
    expect((await screen.findByRole("alert")).textContent).toBe("No room has that code.");
    expect(site.intents.at(-1)).toMatchObject({ type: "join_room", code: "ZZZZZZ" });
  });

  it("asks a full room to accept, shows who accepted, and sends yes on Accept", async () => {
    const view = siteViewOf("Ann", {
      players: ["Ann", "Bob"],
      startQuestionEndsAt: 20_000,
      accepted: ["Bob"],
    });
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(view));
    renderSite(site);
    expect(await screen.findByText("The room is full. Accept to start the match.")).toBeDefined();
    const players = screen.getAllByRole("listitem").map((item) => item.textContent);
    expect(players).toEqual(["Ann (you)", "BobAccepted"]);
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    await screen.findByRole("button", { name: "Accept" });
    expect(site.intents.at(-1)).toMatchObject({ type: "answer_start", answer: "yes" });
  });

  it("tells a player who accepted that the others are still to accept", async () => {
    const view = siteViewOf("Ann", {
      players: ["Ann", "Bob"],
      startQuestionEndsAt: 20_000,
      accepted: ["Ann"],
    });
    renderSite(new FakeSite(ANN_TOKEN, () => FakeSite.view(view)));
    expect(
      await screen.findByText("You have accepted. Waiting for the others to accept."),
    ).toBeDefined();
    expect(screen.queryByRole("button", { name: "Accept" })).toBeNull();
  });

  it("tells two players of one name apart after a player changed theirs", async () => {
    const { room, ...account } = siteViewOf("Anna", { players: ["Anna", "Bob"] });
    const players = room?.players.map((player) => ({ ...player, username: "Ann" })) ?? [];
    const view = { ...account, room: room === null ? null : { ...room, players } };
    renderSite(new FakeSite(ANN_TOKEN, () => FakeSite.view(view)));
    expect(await screen.findByText("Ann (you)")).toBeDefined();
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Ann (you)",
      "Ann",
    ]);
  });

  it("asks the site again for the room every few seconds while waiting in it", async () => {
    vi.useFakeTimers();
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", {})));
    renderSite(site);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(site.intents).toHaveLength(1);
    site.answerWith(() => FakeSite.view(siteViewOf("Ann", { players: ["Ann", "Bob"] })));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(WAITING_ROOM_REFRESH_MS);
    });
    expect(site.intentTypes()).toEqual(["open_site", "open_site"]);
    expect(screen.getByRole("heading", { name: "Players (2 of 2)" })).toBeDefined();
  });

  it("does not ask again while the player is in the lobby", async () => {
    vi.useFakeTimers();
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", null)));
    renderSite(site);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(WAITING_ROOM_REFRESH_MS * 3);
    });
    expect(site.intents).toHaveLength(1);
  });

  it("asks for a reload when the site answers with another protocol version", async () => {
    const reload = vi.fn();
    renderSite(new FakeSite(ANN_TOKEN, () => ({ ok: false, error: "outdated" })), reload);
    fireEvent.click(await screen.findByRole("button", { name: "Reload" }));
    expect(reload).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("heading", { name: "Lobby" })).toBeNull();
  });

  it("opens the game screen on the room's connection for a running room", async () => {
    const view = siteViewOf("Ann", { state: "running", players: ["Bob", "Ann"] });
    const rooms = new FakeGameRooms();
    renderSite(new FakeSite(ANN_TOKEN, () => FakeSite.view(view)), vi.fn(), rooms);
    expect(await screen.findByText("Connecting to the match.")).toBeDefined();
    expect(rooms.openedRoomCodes).toEqual(["ABCDEF"]);
    expect(rooms.room.latest().protocols).toEqual(["dawn-of-man", ANN_TOKEN]);
  });
});

describe("SiteScreens when the login of a match tab has ended", () => {
  const RUNNING = siteViewOf("Ann", { state: "running", players: ["Bob", "Ann"] });

  async function openMatch(): Promise<{
    readonly site: FakeSite;
    readonly rooms: FakeGameRooms;
  }> {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(RUNNING));
    const rooms = new FakeGameRooms();
    renderSite(site, vi.fn(), rooms);
    await screen.findByText("Connecting to the match.");
    act(() => {
      rooms.room.open();
    });
    return { site, rooms };
  }

  async function failTries(rooms: FakeGameRooms, count: number): Promise<void> {
    for (let failed = 0; failed < count; failed += 1) {
      await act(async () => {
        rooms.room.runRetries();
        rooms.room.dropConnection();
        await Promise.resolve();
      });
    }
  }

  function loggedOut(site: FakeSite): void {
    site.answerWith((intent) =>
      "token" in intent
        ? FakeSite.rejected("not_logged_in")
        : FakeSite.visitor("Swift River Hunter"),
    );
  }

  it("shows the logged-out lobby at once when the room says so, and tries no more", async () => {
    const { site, rooms } = await openMatch();
    loggedOut(site);
    act(() => {
      rooms.room.dropConnection(LOGGED_OUT_CODE);
    });
    expect(await screen.findByDisplayValue("Swift River Hunter")).toBeDefined();
    expect(site.savedToken).toBeNull();
    expect(site.intentTypes()).toEqual(["open_site", "open_site"]);
    expect(rooms.room.retries).toEqual([]);
    expect(rooms.room.opened).toHaveLength(1);
  });

  it("asks the site after three failed tries when the tab missed it, and tries no more", async () => {
    const { site, rooms } = await openMatch();
    loggedOut(site);
    act(() => {
      rooms.room.dropConnection();
    });
    await failTries(rooms, 2);
    expect(site.intents).toHaveLength(1);
    await failTries(rooms, 1);
    expect(await screen.findByDisplayValue("Swift River Hunter")).toBeDefined();
    const opened = rooms.room.opened.length;
    rooms.room.runRetries();
    expect(rooms.room.opened).toHaveLength(opened);
    expect(site.intents).toHaveLength(3);
  });

  it("keeps trying without a site notice while offline, then notices the ended login", async () => {
    const { site, rooms } = await openMatch();
    site.answerWith(() => ({ ok: false, error: "unreachable" }));
    act(() => {
      rooms.room.dropConnection();
    });
    await failTries(rooms, 10);
    expect(rooms.room.retries).toHaveLength(1);
    expect(screen.getByText("The connection was lost. Reconnecting.")).toBeDefined();
    expect(screen.queryByRole("alert")).toBeNull();
    loggedOut(site);
    await failTries(rooms, 1);
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
  });

  it("stays in the match and keeps trying when the login still holds", async () => {
    const { site, rooms } = await openMatch();
    act(() => {
      rooms.room.dropConnection();
    });
    await failTries(rooms, 10);
    expect(site.savedToken).toBe(ANN_TOKEN);
    expect(rooms.room.retries).toHaveLength(1);
    expect(screen.getByText("The connection was lost. Reconnecting.")).toBeDefined();
  });
});
