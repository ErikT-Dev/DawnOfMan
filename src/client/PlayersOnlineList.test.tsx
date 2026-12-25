import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PlayerIcon } from "../shared/PlayerIcon";
import { accountIdFor } from "../shared/testing/accountIdFor";
import { PlayersOnlineList } from "./PlayersOnlineList";

const ICON: PlayerIcon = { picture: "owl", color: "#ffffff", background: "#1a1a1a" };

describe("the players online", () => {
  it("shows each player's name and status, and how many there are", () => {
    render(
      <PlayersOnlineList
        players={[
          { account: accountIdFor("Ann"), username: "Ann", icon: ICON, status: "online" },
          { account: accountIdFor("Bob"), username: "Bob", icon: ICON, status: "in_a_match" },
        ]}
      />,
    );
    const list = screen.getByRole("list", { name: "Players online (2)" });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["AnnOnline", "BobIn a match"]);
  });

  it("says when nobody is logged in, and when the list has not arrived", () => {
    const { rerender } = render(<PlayersOnlineList players={[]} />);
    expect(screen.getByText("Nobody is logged in right now.")).toBeDefined();
    rerender(<PlayersOnlineList players={null} />);
    expect(screen.getByText("Getting the list.")).toBeDefined();
  });
});
