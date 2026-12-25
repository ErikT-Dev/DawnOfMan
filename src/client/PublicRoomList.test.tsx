import { act, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { PublicRoomView } from "../shared/PublicRoomView";
import { accountIdFor } from "../shared/testing/accountIdFor";
import { PublicRoomList } from "./PublicRoomList";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { openSiteAt } from "./testing/openSiteAt";
import { pressButton } from "./testing/pressButton";
import { siteViewOf } from "./testing/siteViewOf";

const { icon } = siteViewOf("Bob", null);

const ROOMS: ReadonlyArray<PublicRoomView> = [
  {
    code: "ABCDEF",
    size: 4,
    players: [
      { account: accountIdFor("Bob"), username: "Bob", icon },
      { account: accountIdFor("Cid"), username: "Cid", icon },
    ],
  },
  { code: "BCDEFG", size: 2, players: [{ account: accountIdFor("Dee"), username: "Dee", icon }] },
];

function showRooms(rooms: ReadonlyArray<PublicRoomView> | null): void {
  render(<PublicRoomList rooms={rooms} isSending={false} onJoinRoom={vi.fn()} />);
}

describe("the public rooms in the lobby", () => {
  it("show the players in each room and its free places", () => {
    showRooms(ROOMS);
    const list = screen.getByRole("list", { name: "Public rooms" });
    const rooms = within(list)
      .getAllByRole("listitem")
      .map((item) => item.textContent)
      .filter((text) => text.endsWith("Join"));
    expect(rooms).toEqual(["BobCid2 free placesJoin", "Dee1 free placeJoin"]);
    expect(within(list).getByRole("button", { name: "Join Bob, Cid" })).toBeDefined();
  });

  it("say when there are none", () => {
    showRooms([]);
    expect(screen.getByText("No public room has a free place right now.")).toBeDefined();
  });

  it("say when the list has not arrived", () => {
    showRooms(null);
    expect(screen.getByText("Getting the public rooms.")).toBeDefined();
  });

  it("are joined with one click", async () => {
    const site = new FakeSite(ANN_TOKEN, (intent) =>
      FakeSite.view(siteViewOf("Ann", intent.type === "join_room" ? { players: ["Dee"] } : null)),
    );
    openSiteAt("", site);
    await screen.findByRole("heading", { name: "Lobby" });
    act(() => {
      site.sendPublicRooms(ROOMS);
    });

    pressButton("Join Dee");

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Waiting room" })).toBeDefined();
    });
    expect(site.intents.at(-1)).toMatchObject({ type: "join_room", code: "BCDEFG" });
  });
});
