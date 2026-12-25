import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { OwnEmail } from "../shared/OwnEmail";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteView } from "../shared/SiteView";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { fillField } from "./testing/fillField";
import { openSiteAt } from "./testing/openSiteAt";
import { pressButton } from "./testing/pressButton";
import { siteOfAnn } from "./testing/siteOfAnn";
import { siteViewOf } from "./testing/siteViewOf";

const GUEST = siteViewOf("Ann", null);

const LOGIN = { protocolVersion: PROTOCOL_VERSION, token: ANN_TOKEN };

function registered(email: Partial<OwnEmail> = {}): SiteView {
  return {
    ...GUEST,
    isRegistered: true,
    email: { address: "ann@example.com", isConfirmed: true, pending: null, ...email },
  };
}

async function settingsList(): Promise<HTMLElement> {
  return screen.findByRole("list", { name: "Account settings" });
}

describe("the account settings", () => {
  afterEach(() => {
    window.location.hash = "";
  });

  it("show a guest the username, the icon, signing up and logging out", async () => {
    openSiteAt(
      "#account-settings",
      siteOfAnn(GUEST, () => FakeSite.rejected("unknown_action")),
    );
    const list = await settingsList();
    expect(within(list).getByText("Ann")).toBeDefined();
    expect(within(list).getByText("Owl")).toBeDefined();
    expect(
      within(list)
        .getAllByRole("link")
        .map((link) => link.textContent),
    ).toEqual(["Ann", "Change username", "Change icon", "Sign up", "Log out"]);
  });

  it.each([
    ["a confirmed address", {}, "ann@example.com (confirmed)", false],
    ["an address to confirm", { isConfirmed: false }, "ann@example.com (not confirmed)", true],
    ["a new address that waits", { pending: "new@x.org" }, "ann@example.com (confirmed)", true],
    [
      "no address",
      { address: null, isConfirmed: false },
      "Your account has no email address.",
      false,
    ],
  ])("show a registered user %s", async (shown, email, text, canSendAgain) => {
    openSiteAt(
      "#account-settings",
      siteOfAnn(registered(email), () => FakeSite.rejected("unknown_action")),
    );
    expect(within(await settingsList()).getByText(text)).toBeDefined();
    expect(screen.queryByRole("button", { name: "Send the link again" }) !== null).toBe(
      canSendAgain,
    );
    expect(screen.getByRole("link", { name: "Delete account" })).toBeDefined();
  });

  it("send the confirmation again and say so", async () => {
    const view = registered({ pending: "new@x.org" });
    const site = siteOfAnn(view, () => FakeSite.view(view));
    openSiteAt("#account-settings", site);
    await settingsList();
    expect(screen.getByText("new@x.org")).toBeDefined();
    pressButton("Send the link again");
    expect(await screen.findByText("A new link is on its way.")).toBeDefined();
    expect(site.intents.at(-1)).toEqual({ ...LOGIN, type: "resend_confirmation" });
    site.answerWith(() => FakeSite.rejected("email_limit_reached"));
    pressButton("Send the link again");
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.email_limit_reached);
    expect(screen.queryByText("A new link is on its way.")).toBeNull();
  });

  it("read the address again when the player comes back after confirming it elsewhere", async () => {
    const site = siteOfAnn(registered({ isConfirmed: false }), () =>
      FakeSite.rejected("unknown_action"),
    );
    openSiteAt("#account-settings", site);
    await settingsList();
    site.answerWith(() => FakeSite.view(registered()));
    fireEvent(document, new Event("visibilitychange"));
    expect(await screen.findByText("ann@example.com (confirmed)")).toBeDefined();
  });

  it("change the username and keep what was typed when it is refused", async () => {
    const site = siteOfAnn(GUEST, () => FakeSite.rejected("username_taken"));
    openSiteAt("#change-username", site);
    await screen.findByDisplayValue("Ann");
    fillField("Username", "Bea");
    pressButton("Change username");
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.username_taken);
    expect(screen.getByDisplayValue("Bea")).toBeDefined();
    site.answerWith(() => FakeSite.view({ ...GUEST, username: "Bea" }));
    pressButton("Change username");
    expect(within(await settingsList()).getByText("Bea")).toBeDefined();
    expect(site.intents.at(-1)).toEqual({ ...LOGIN, type: "change_username", username: "Bea" });
  });

  it("change the picture and both colours of the icon", async () => {
    const icon = { picture: "wolf-head", color: "#ffee00", background: "#102030" } as const;
    const site = siteOfAnn(GUEST, () => FakeSite.view({ ...GUEST, icon }));
    openSiteAt("#change-icon", site);
    await screen.findByRole("heading", { name: "Change icon" });
    expect(screen.getAllByRole("radio")).toHaveLength(32);
    expect(screen.getByRole("radio", { name: "Owl" })).toHaveProperty("checked", true);
    fireEvent.click(screen.getByRole("radio", { name: "Wolf head" }));
    fillField("Picture colour", icon.color);
    fillField("Background colour", icon.background);
    pressButton("Change icon");
    expect(within(await settingsList()).getByText("Wolf head")).toBeDefined();
    expect(site.intents.at(-1)).toEqual({ ...LOGIN, type: "change_icon", icon });
  });

  it("change the address after the human check and show the one that waits", async () => {
    const site = siteOfAnn(registered(), () => FakeSite.view(registered({ pending: "new@x.org" })));
    openSiteAt("#change-email", site);
    await screen.findByRole("heading", { name: "Change email address" });
    fillField("New email address", "new@x.org");
    pressButton("Change email address");
    expect(within(await settingsList()).getByText("new@x.org")).toBeDefined();
    expect(site.intents.at(-1)).toEqual({
      ...LOGIN,
      type: "change_email",
      email: "new@x.org",
      humanCheck: "human-1",
    });
  });

  it("send no new address when the player cancels the human check", async () => {
    const site = siteOfAnn(registered(), () => FakeSite.rejected("unknown_action"));
    site.humanCheckAnswer = { kind: "cancelled" };
    openSiteAt("#change-email", site);
    await screen.findByRole("heading", { name: "Change email address" });
    pressButton("Change email address");
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Change email address" })).toHaveProperty(
        "disabled",
        false,
      );
    });
    expect(site.intentTypes()).toEqual(["open_site"]);
  });

  it("warn a guest before logging out, then open the lobby with a new name", async () => {
    const site = siteOfAnn(GUEST, () => FakeSite.answered("logged_out"));
    openSiteAt("#log-out", site);
    expect(await screen.findByText(/cannot get back into this account/u)).toBeDefined();
    expect(site.intentTypes()).toEqual(["open_site"]);
    pressButton("Log out for good");
    expect(await screen.findByDisplayValue("Swift River Hunter")).toBeDefined();
    expect(site.intents[1]).toEqual({ ...LOGIN, type: "log_out" });
    expect(site.savedToken).toBeNull();
    expect(screen.getByRole("link", { name: "Log in" })).toBeDefined();
  });

  it("tell a registered user that their seat stays when they log out", async () => {
    openSiteAt(
      "#log-out",
      siteOfAnn(registered(), () => FakeSite.answered("logged_out")),
    );
    expect(await screen.findByText(/You keep your seat/u)).toBeDefined();
    pressButton("Log out");
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
  });

  it("delete the account only with its password", async () => {
    const site = siteOfAnn(registered(), () => FakeSite.rejected("password_wrong"));
    openSiteAt("#delete-account", site);
    await screen.findByRole("heading", { name: "Delete account" });
    fillField("Password", "hunter-gatherer");
    pressButton("Delete my account");
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.password_wrong);
    expect(site.savedToken).toBe(ANN_TOKEN);
    site.answerWith((intent) =>
      intent.type === "open_site" ? FakeSite.visitor("New Name") : FakeSite.answered("logged_out"),
    );
    pressButton("Delete my account");
    expect(await screen.findByDisplayValue("New Name")).toBeDefined();
    expect(site.intents[2]).toEqual({
      ...LOGIN,
      type: "delete_account",
      password: "hunter-gatherer",
    });
    expect(site.savedToken).toBeNull();
  });

  it("pass the human check and ask again to delete the account when the server wants it", async () => {
    const site = siteOfAnn(registered(), (intent) =>
      "humanCheck" in intent
        ? FakeSite.rejected("password_wrong")
        : FakeSite.rejected("human_check_failed"),
    );
    openSiteAt("#delete-account", site);
    await screen.findByRole("heading", { name: "Delete account" });
    fillField("Password", "wrong-password");
    pressButton("Delete my account");
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.password_wrong);
    expect(site.intents.slice(-2)).toEqual([
      { ...LOGIN, type: "delete_account", password: "wrong-password" },
      { ...LOGIN, type: "delete_account", password: "wrong-password", humanCheck: "human-1" },
    ]);
  });

  it.each(["#change-email", "#delete-account"])(
    "show a guest who opens %s the settings",
    async (hash) => {
      openSiteAt(
        hash,
        siteOfAnn(GUEST, () => FakeSite.rejected("unknown_action")),
      );
      expect(await settingsList()).toBeDefined();
    },
  );

  it("ask a visitor to log in", async () => {
    openSiteAt("#account-settings", new FakeSite(null, () => FakeSite.visitor("Swift Name")));
    expect(await screen.findByRole("heading", { name: "You are not logged in" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Log in" })).toBeDefined();
  });

  it("say so when the account cannot be read", async () => {
    openSiteAt(
      "#account-settings",
      new FakeSite(ANN_TOKEN, () => ({ ok: false, error: "unreachable" })),
    );
    expect(await screen.findByText(/could not be opened/u)).toBeDefined();
  });

  it("lead back from a change to the settings and from there to the lobby", async () => {
    openSiteAt(
      "#change-username",
      siteOfAnn(GUEST, () => FakeSite.rejected("unknown_action")),
    );
    fireEvent.click(await screen.findByRole("button", { name: "Back to the settings" }));
    await settingsList();
    pressButton("Back to the lobby");
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
  });
});
