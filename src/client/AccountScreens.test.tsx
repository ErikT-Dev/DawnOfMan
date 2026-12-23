import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteView } from "../shared/SiteView";
import { REASON_TEXTS } from "./REASON_TEXTS";
import type { SiteAnswer } from "./SiteAnswer";
import { SiteScreens } from "./SiteScreens";
import { SiteStore } from "./SiteStore";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { ANN_TOKEN, FakeSite, NEW_TOKEN } from "./testing/FakeSite";
import { siteViewOf } from "./testing/siteViewOf";

const REGISTERED_ANN: SiteView = { ...siteViewOf("Ann", null), isRegistered: true };

function openSiteAt(hash: string, site: FakeSite): void {
  window.location.hash = hash;
  render(
    <SiteScreens
      store={new SiteStore(site)}
      gameParts={new FakeGameRooms().parts}
      humanCheck={null}
      onReload={vi.fn()}
    />,
  );
}

function visitorSite(answer: (intent: SiteIntent) => SiteAnswer): FakeSite {
  return new FakeSite(null, (intent) =>
    intent.type === "open_site" ? FakeSite.visitor("Swift River Hunter") : answer(intent),
  );
}

function siteOfAnn(view: SiteView, answer: (intent: SiteIntent) => SiteAnswer): FakeSite {
  return new FakeSite(ANN_TOKEN, (intent) =>
    intent.type === "open_site" ? FakeSite.view(view) : answer(intent),
  );
}

function fill(label: string, value: string): void {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function press(name: string): void {
  fireEvent.click(screen.getByRole("button", { name }));
}

describe("the account screens", () => {
  afterEach(() => {
    window.location.hash = "";
  });

  it("offers a visitor to log in and to sign up", async () => {
    openSiteAt(
      "",
      visitorSite(() => FakeSite.rejected("unknown_action")),
    );
    await screen.findByRole("heading", { name: "Lobby" });
    expect(screen.getByRole("link", { name: "Log in" }).getAttribute("href")).toBe("#log-in");
    expect(screen.getByRole("link", { name: "Sign up" }).getAttribute("href")).toBe("#sign-up");
  });

  it("offers a guest to sign up in the waiting room but not to log in", async () => {
    openSiteAt(
      "",
      siteOfAnn(siteViewOf("Ann", {}), () => FakeSite.rejected("unknown_action")),
    );
    await screen.findByRole("heading", { name: "Waiting room" });
    expect(screen.getByRole("link", { name: "Sign up" })).toBeDefined();
    expect(screen.queryByRole("link", { name: "Log in" })).toBeNull();
  });

  it("offers a registered user neither", async () => {
    openSiteAt(
      "",
      siteOfAnn(REGISTERED_ANN, () => FakeSite.rejected("unknown_action")),
    );
    await screen.findByRole("heading", { name: "Lobby" });
    expect(screen.queryByRole("link", { name: "Sign up" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Log in" })).toBeNull();
  });

  it("signs a visitor up and names the address and the spam folder", async () => {
    const site = visitorSite(() => FakeSite.loggedIn(REGISTERED_ANN));
    openSiteAt("#sign-up", site);
    await screen.findByDisplayValue("Swift River Hunter");
    fill("Username", "Ann");
    fill("Email address", "ann@example.com");
    fill("Password", "hunter-gatherer");
    press("Sign up");
    await screen.findByRole("heading", { name: "Confirm your email address" });
    expect(screen.getByText("ann@example.com")).toBeDefined();
    expect(screen.getByText(/spam folder/u)).toBeDefined();
    expect(site.savedToken).toBe(NEW_TOKEN);
    expect(site.intents.at(-1)).toEqual({
      type: "sign_up",
      protocolVersion: PROTOCOL_VERSION,
      username: "Ann",
      email: "ann@example.com",
      password: "hunter-gatherer",
      humanCheck: "human-1",
    });
    press("Back to the lobby");
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
  });

  it("signs a guest up under the name they have, with their login", async () => {
    const site = siteOfAnn(siteViewOf("Ann", null), () => FakeSite.view(REGISTERED_ANN));
    openSiteAt("#sign-up", site);
    await screen.findByDisplayValue("Ann");
    press("Sign up");
    await screen.findByRole("heading", { name: "Confirm your email address" });
    expect(site.intents.at(-1)).toMatchObject({ token: ANN_TOKEN, username: "Ann" });
    expect(site.savedToken).toBe(ANN_TOKEN);
  });

  it("keeps what was typed when a signup is refused, and forgets the refusal on leaving", async () => {
    openSiteAt(
      "#sign-up",
      visitorSite(() => FakeSite.rejected("username_taken")),
    );
    await screen.findByRole("heading", { name: "Sign up" });
    fill("Email address", "ann@example.com");
    press("Sign up");
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.username_taken);
    expect(screen.getByLabelText("Email address")).toHaveProperty("value", "ann@example.com");
    press("Back to the lobby");
    await screen.findByRole("heading", { name: "Lobby" });
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("keeps the match open behind the signup of a guest", async () => {
    const view = siteViewOf("Ann", { state: "running", players: ["Ann", "Bob"] });
    openSiteAt(
      "#sign-up",
      siteOfAnn(view, () => FakeSite.view({ ...view, isRegistered: true })),
    );
    await screen.findByRole("heading", { name: "Sign up" });
    const match = screen.getByText("Connecting to the match.");
    press("Sign up");
    await screen.findByRole("heading", { name: "Confirm your email address" });
    expect(screen.getByText("Connecting to the match.")).toBe(match);
    press("Back to the match");
    await waitFor(() => {
      expect(screen.queryByRole("heading", { name: "Confirm your email address" })).toBeNull();
    });
  });

  it("logs in without a human check and opens the lobby", async () => {
    const site = visitorSite(() => FakeSite.loggedIn(REGISTERED_ANN));
    openSiteAt("#log-in", site);
    await screen.findByRole("heading", { name: "Log in" });
    fill("Username or email address", "Ann");
    fill("Password", "hunter-gatherer");
    press("Log in");
    await screen.findByRole("heading", { name: "Lobby" });
    expect(site.intents.at(-1)).toEqual({
      type: "log_in",
      protocolVersion: PROTOCOL_VERSION,
      usernameOrEmail: "Ann",
      password: "hunter-gatherer",
    });
  });

  it("passes the human check and sends the login again when the server asks for it", async () => {
    const site = visitorSite((intent) =>
      "humanCheck" in intent
        ? FakeSite.rejected("login_failed")
        : FakeSite.rejected("human_check_failed"),
    );
    openSiteAt("#log-in", site);
    await screen.findByRole("heading", { name: "Log in" });
    press("Log in");
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.login_failed);
    expect(site.intentTypes()).toEqual(["open_site", "log_in", "log_in"]);
    expect(site.intents.at(-1)).toMatchObject({ humanCheck: "human-1" });
  });

  it("tells a guest to log out before logging in to another account", async () => {
    openSiteAt(
      "#log-in",
      siteOfAnn(siteViewOf("Ann", null), () => FakeSite.rejected("unknown_action")),
    );
    expect(await screen.findByText(/log out first/u)).toBeDefined();
    expect(screen.queryByLabelText("Password")).toBeNull();
  });

  it("shows the typed password only when asked to", async () => {
    openSiteAt(
      "#log-in",
      visitorSite(() => FakeSite.rejected("unknown_action")),
    );
    await screen.findByRole("heading", { name: "Log in" });
    expect(screen.getByLabelText("Password")).toHaveProperty("type", "password");
    fireEvent.click(screen.getByRole("checkbox", { name: "Show the password" }));
    expect(screen.getByLabelText("Password")).toHaveProperty("type", "text");
  });

  it("asks for a reset link with a human check and names the spam folder", async () => {
    const site = visitorSite(() => FakeSite.answered("reset_requested"));
    openSiteAt("#forgotten-password", site);
    await screen.findByRole("heading", { name: "Forgotten password" });
    fill("Email address", "ann@example.com");
    press("Send the link");
    await screen.findByRole("heading", { name: "Look in your email" });
    expect(screen.getByText(/spam folder/u)).toBeDefined();
    expect(site.intents.at(-1)).toMatchObject({
      type: "request_reset",
      email: "ann@example.com",
      humanCheck: "human-1",
    });
  });

  it("confirms the address only on the button and drops the link from the address bar", async () => {
    const site = visitorSite(() => FakeSite.answered("email_confirmed"));
    openSiteAt("#confirm=a1b2", site);
    await screen.findByRole("heading", { name: "Confirm your email address" });
    expect(site.intentTypes()).toEqual(["open_site"]);
    press("Confirm my address");
    await screen.findByRole("heading", { name: "Your email address is confirmed" });
    expect(site.intents.at(-1)).toMatchObject({ type: "confirm_email", linkToken: "a1b2" });
    expect(window.location.hash).toBe("#email-confirmed");
  });

  it.each([
    ["#confirm=a1b2", "Confirm my address"],
    ["#reset=a1b2", "Set the password and log in"],
  ])("shows its own screen for an expired link %s", async (hash, button) => {
    openSiteAt(
      hash,
      visitorSite(() => FakeSite.rejected("link_expired")),
    );
    fireEvent.click(await screen.findByRole("button", { name: button }));
    expect(
      await screen.findByRole("heading", { name: "This link has expired or was already used" }),
    ).toBeDefined();
    expect(screen.queryByRole("button", { name: button })).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("warns a guest that a reset ends the guest account here, then logs the guest out", async () => {
    const site = siteOfAnn(siteViewOf("Swift Guest", null), (intent) =>
      intent.type === "log_out"
        ? FakeSite.answered("logged_out")
        : FakeSite.loggedIn(REGISTERED_ANN),
    );
    openSiteAt("#reset=a1b2", site);
    await screen.findByRole("heading", { name: "Set a new password" });
    expect(screen.getByText("Swift Guest")).toBeDefined();
    expect(screen.getByText(/cannot get back into the guest account/u)).toBeDefined();
    fill("New password", "new-password-1");
    press("Set the password and log in");
    await screen.findByRole("heading", { name: "Lobby" });
    expect(site.intents.slice(1)).toEqual([
      {
        type: "reset_password",
        protocolVersion: PROTOCOL_VERSION,
        linkToken: "a1b2",
        password: "new-password-1",
      },
      { type: "log_out", protocolVersion: PROTOCOL_VERSION, token: ANN_TOKEN },
    ]);
    expect(site.savedToken).toBe(NEW_TOKEN);
  });

  it("keeps the guest and the link when the new password is refused", async () => {
    const site = siteOfAnn(siteViewOf("Swift Guest", null), () =>
      FakeSite.rejected("password_invalid"),
    );
    openSiteAt("#reset=a1b2", site);
    fireEvent.click(await screen.findByRole("button", { name: "Set the password and log in" }));
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.password_invalid);
    expect(site.intentTypes()).toEqual(["open_site", "reset_password"]);
    expect(site.savedToken).toBe(ANN_TOKEN);
  });

  it("opens a link followed while the site is already open", async () => {
    openSiteAt(
      "",
      visitorSite(() => FakeSite.rejected("unknown_action")),
    );
    await screen.findByRole("heading", { name: "Lobby" });
    act(() => {
      window.location.hash = "#reset=a1b2";
    });
    expect(await screen.findByRole("heading", { name: "Set a new password" })).toBeDefined();
  });
});
