import { expect, it } from "vitest";
import { browserFindPanelMemory } from "./browserFindPanelMemory";

it("remembers in the browser whether Find on the map was closed", () => {
  const memory = browserFindPanelMemory(window.localStorage);
  expect(memory.isClosed()).toBe(false);
  memory.keepClosed(true);
  expect(browserFindPanelMemory(window.localStorage).isClosed()).toBe(true);
  memory.keepClosed(false);
  expect(memory.isClosed()).toBe(false);
});
