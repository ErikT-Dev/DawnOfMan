import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HumanCheck } from "./HumanCheck";
import { HumanCheckDesk } from "./HumanCheckDesk";
import { SiteScreens } from "./SiteScreens";
import { SiteStore } from "./SiteStore";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { openSiteAt } from "./testing/openSiteAt";
import { pressButton } from "./testing/pressButton";
import { siteViewOf } from "./testing/siteViewOf";

const MESSAGE = { name: "Dawn of Man is closed for maintenance." };
const ANN_IN_LOBBY = FakeSite.view(siteViewOf("Ann", null));

function startMaintenanceOn(site: FakeSite): void {
  act(() => {
    site.startMaintenance();
  });
}

describe("the site under maintenance", () => {
  it("shows the message in place of an open page, and the site again once it is over", async () => {
    const site = new FakeSite(ANN_TOKEN, () => ANN_IN_LOBBY);
    openSiteAt("", site);
    await screen.findByRole("heading", { name: "Lobby" });
    startMaintenanceOn(site);
    expect(screen.getByRole("heading", MESSAGE)).toBeDefined();
    expect(screen.queryByRole("heading", { name: "Lobby" })).toBeNull();
    pressButton("Try again");
    await screen.findByText(/It is still closed/u);
    site.answerWith(() => ({ ok: false, error: "unreachable" }));
    pressButton("Try again");
    await screen.findByText(/could not be reached/u);
    site.answerWith(() => ANN_IN_LOBBY);
    pressButton("Try again");
    await screen.findByRole("heading", { name: "Lobby" });
    expect(screen.queryByRole("heading", MESSAGE)).toBeNull();
  });

  it.each(["", "#sign-up", "#log-in"])("shows the message to a visitor at %j", async (hash) => {
    openSiteAt(hash, new FakeSite(null, () => FakeSite.rejected("maintenance")));
    expect(await screen.findByRole("heading", MESSAGE)).toBeDefined();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("asks for a reload when the site was updated during maintenance", async () => {
    const site = new FakeSite(ANN_TOKEN, () => FakeSite.rejected("maintenance"));
    openSiteAt("", site);
    await screen.findByRole("heading", MESSAGE);
    site.answerWith(() => ({ ok: false, error: "outdated" }));
    pressButton("Try again");
    expect(await screen.findByRole("button", { name: "Reload" })).toBeDefined();
  });

  it("gives up a human check that was open, so the site can be tried again", async () => {
    const site = new FakeSite(ANN_TOKEN, () => ANN_IN_LOBBY);
    const desk = new HumanCheckDesk();
    const store = new SiteStore({
      post: site.post,
      tokens: site.tokens,
      followSiteLists: site.followSiteLists,
      askHumanCheck: desk.ask,
    });
    render(
      <SiteScreens
        store={store}
        gameParts={new FakeGameRooms().parts}
        humanCheck={<HumanCheck desk={desk} openWidget={vi.fn()} />}
        onReload={vi.fn()}
      />,
    );
    fireEvent.click(await screen.findByRole("button", { name: "Create room" }));
    await vi.waitFor(() => {
      expect(desk.openCheckNumber()).not.toBeNull();
    });
    startMaintenanceOn(site);
    await vi.waitFor(() => {
      expect(store.getState().isSending).toBe(false);
    });
    site.answerWith(() => ANN_IN_LOBBY);
    pressButton("Try again");
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
  });
});
