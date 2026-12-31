import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { EVENT_SPOT_NAMES } from "../shared/EVENT_SPOT_NAMES";
import type { EventSpot } from "../shared/EventSpot";
import type { PlayerView } from "../shared/PlayerView";
import { EVENT_NOTES } from "./EVENT_NOTES";
import { EVENT_SPOT_TEXTS } from "./EVENT_SPOT_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

function openWithEvents(events: PlayerView["events"]): void {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, { ...sampleView(1), events });
}

function spotButton(spot: EventSpot): HTMLElement {
  const spots = screen.getByRole("list", { name: "Event spots" });
  return within(spots).getByRole("button", { name: new RegExp(`^${spot}`, "u") });
}

function openEvent(spot: EventSpot): HTMLElement {
  fireEvent.click(spotButton(spot));
  return screen.getByRole("dialog", { name: "Events" });
}

function largePicturesShown(): ReadonlyArray<string | null> {
  return screen
    .getAllByRole("presentation")
    .map((picture) => picture.getAttribute("src"))
    .filter((source) => source?.startsWith("/event-icons/large/") === true);
}

function columnTexts(window: HTMLElement): ReadonlyArray<string> {
  return within(window)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.closest("li")?.textContent ?? "");
}

describe("the Events window", () => {
  it.each(EVENT_SPOT_NAMES)("opens from %s and names it as the one opened", (spot) => {
    openWithEvents(["Meadows", "Forest", "Waterbody"]);
    const headings = within(openEvent(spot)).getAllByRole("heading", { level: 3 });
    expect(headings.map((heading) => heading.textContent)).toEqual(
      EVENT_SPOT_NAMES.map((name) => (name === spot ? `${name}, the event you opened` : name)),
    );
  });

  it("shows what every event does, where it happens now, and which one counts", () => {
    openWithEvents(["Meadows", "Forest", "Waterbody"]);
    const window = openEvent("Plenty");
    const texts = columnTexts(window);
    for (const [index, spot] of EVENT_SPOT_NAMES.entries()) {
      expect(texts[index]).toContain(
        `${["Meadows", "Forest", "Waterbody"][index] ?? ""}Happens on these tiles now${EVENT_SPOT_TEXTS[spot].join("")}`,
      );
    }
    expect(window.textContent).toContain(EVENT_NOTES.join(""));
  });

  it("says that an event with an empty card happens nowhere", () => {
    openWithEvents(["Empty", "Forest", "Empty"]);
    const [first, second, third] = columnTexts(openEvent("Easy going"));
    expect(first).toContain("Nowhere nowThe card is empty");
    expect(second).not.toContain("Nowhere now");
    expect(third).toContain("Nowhere nowThe card is empty");
  });

  it("loads the large pictures only while it is open", () => {
    openWithEvents(["Meadows", "Forest", "Waterbody"]);
    expect(largePicturesShown()).toEqual([]);
    openEvent("Inhospitable");
    expect(largePicturesShown()).toHaveLength(EVENT_SPOT_NAMES.length);
  });

  it("marks its event in the top bar as open until Escape closes it", () => {
    openWithEvents(["Meadows", "Forest", "Waterbody"]);
    openEvent("Easy going");
    expect(spotButton("Easy going").getAttribute("aria-expanded")).toBe("true");
    expect(spotButton("Plenty").getAttribute("aria-expanded")).toBe("false");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(spotButton("Easy going").getAttribute("aria-expanded")).toBe("false");
  });
});
