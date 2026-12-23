import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { SiteStore } from "./SiteStore";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { FakeSite } from "./testing/FakeSite";
import { siteViewOf } from "./testing/siteViewOf";

const LARGER_SCREEN_HEADING = "Dawn of Man needs a larger screen.";
const LARGER_SCREEN_TEXT = "Please use a browser window at least 1280 pixels wide.";

function setWindowWidth(width: number): void {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(min-width: 1280px)" && width >= 1280,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

function renderApp(): void {
  const site = new FakeSite(null, () => FakeSite.view(siteViewOf("Ann", null)));
  render(
    <App
      siteStore={new SiteStore(site)}
      gameParts={new FakeGameRooms().parts}
      humanCheck={null}
      onReload={vi.fn()}
    />,
  );
}

describe("App", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the game name as the page heading from 1280 pixels wide", () => {
    setWindowWidth(1280);
    renderApp();
    expect(screen.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeDefined();
    expect(screen.queryByText(LARGER_SCREEN_TEXT)).toBeNull();
  });

  it("shows only the larger screen message under 1280 pixels wide", () => {
    setWindowWidth(1279);
    renderApp();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(LARGER_SCREEN_HEADING);
    expect(screen.getByText(LARGER_SCREEN_TEXT)).toBeDefined();
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });
});
