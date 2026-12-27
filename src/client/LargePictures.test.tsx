import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { largePicturePlace } from "./largePicturePlace";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openDiscoveries } from "./testing/openDiscoveries";
import { openGameScreen } from "./testing/openGameScreen";

const LARGE = { name: "Fire Control, shown large" };

function openCardOfFire(): HTMLElement {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, { ...sampleView(1), cardRow: [25] });
  openDiscoveries();
  return screen.getByRole("button", { name: "Picture of Fire Control" });
}

describe("the large picture of a tech", () => {
  it("is loaded only while the tech is pointed at", () => {
    openCardOfFire();
    expect(screen.queryByRole("img", LARGE)).toBeNull();
    fireEvent.mouseEnter(screen.getByText("Fire Control"));
    expect(screen.getByRole("img", LARGE).getAttribute("src")).toBe(
      "/tech-pictures/large/fire-control.webp",
    );
    fireEvent.mouseLeave(screen.getByText("Fire Control"));
    expect(screen.queryByRole("img", LARGE)).toBeNull();
  });

  it("shows while the keyboard is on the tech", () => {
    const picture = openCardOfFire();
    fireEvent.focus(picture);
    expect(screen.getByRole("img", LARGE)).toBeDefined();
    fireEvent.blur(picture);
    expect(screen.queryByRole("img", LARGE)).toBeNull();
  });

  it("stands beside the tech where there is most room and stays on the screen", () => {
    const small = { width: 1280, height: 720 };
    const left = largePicturePlace({ left: 100, right: 440, top: 20, bottom: 60 }, small);
    expect(left).toEqual({ left: 452, top: 12, width: 640 });
    const middle = largePicturePlace({ left: 480, right: 810, top: 340, bottom: 380 }, small);
    expect(middle).toEqual({ left: 12, top: 205, width: 456 });
    const right = largePicturePlace({ left: 830, right: 1170, top: 660, bottom: 700 }, small);
    expect(right).toEqual({ left: 178, top: 273, width: 640 });
  });
});
