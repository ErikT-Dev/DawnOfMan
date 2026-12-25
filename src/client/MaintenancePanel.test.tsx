import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { MaintenanceAnswer } from "../hosts/MaintenanceAnswer";
import type { MaintenanceFailure } from "../hosts/MaintenanceFailure";
import type { MaintenanceSwitch } from "../shared/MaintenanceSwitch";
import { MaintenancePanel } from "./MaintenancePanel";
import type { MaintenanceRequests } from "./MaintenanceRequests";
import { fillField } from "./testing/fillField";
import { pressButton } from "./testing/pressButton";

const ON = { isUnderMaintenance: true };
const OFF = { isUnderMaintenance: false };
const WRONG_SECRET: MaintenanceAnswer = { ok: false, error: "wrong_secret" };

function stateOf({ isUnderMaintenance }: MaintenanceSwitch, openRooms: number): MaintenanceAnswer {
  const matches = { inProgress: openRooms, testMatchesInProgress: 0 };
  return { ok: true, value: { isUnderMaintenance, ...matches, openRooms } };
}

function openPanel(
  answers: ReadonlyArray<MaintenanceAnswer>,
  passFailure: MaintenanceFailure | null = null,
): ReadonlyArray<ReadonlyArray<unknown>> {
  const left = [...answers];
  const ask = vi.fn<MaintenanceRequests["ask"]>(async () =>
    Promise.resolve(left.shift() ?? WRONG_SECRET),
  );
  render(
    <MaintenancePanel requests={{ ask, takePass: async () => Promise.resolve(passFailure) }} />,
  );
  fillField("The site's secret", "a-secret");
  pressButton("Show the state");
  return ask.mock.calls;
}

describe("the maintenance page", () => {
  it("shows nothing but the reason without the site's secret", async () => {
    openPanel([WRONG_SECRET]);
    expect(await screen.findByText("That is not the site's secret.")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Switch maintenance on" })).toBeNull();
  });

  it("switches maintenance on, closing rooms until none is open, and off again", async () => {
    const asked = openPanel([
      stateOf(OFF, 41),
      stateOf(ON, 21),
      stateOf(ON, 1),
      stateOf(ON, 0),
      stateOf(OFF, 0),
    ]);
    await screen.findByRole("heading", { name: "Maintenance is off" });
    expect(screen.getAllByText("41")).toHaveLength(2);
    pressButton("Switch maintenance on");
    await screen.findByText("Every room is closed.");
    expect(screen.queryByRole("button", { name: "Close the open rooms" })).toBeNull();
    pressButton("Switch maintenance off");
    await screen.findByRole("heading", { name: "Maintenance is off" });
    expect(asked).toEqual([null, ON, ON, ON, OFF].map((wanted) => ["a-secret", wanted]));
  });

  it("stops when rooms stay open, says how many, and can go on closing them", async () => {
    const stuck = Array.from({ length: 4 }, () => stateOf(ON, 2));
    const asked = openPanel([stateOf(OFF, 2), ...stuck, stateOf(ON, 0)]);
    await screen.findByRole("heading", { name: "Maintenance is off" });
    pressButton("Switch maintenance on");
    await screen.findByText("Still open: 2 rooms.");
    expect(asked).toHaveLength(5);
    pressButton("Close the open rooms");
    expect(await screen.findByText("Every room is closed.")).toBeDefined();
  });

  it("keeps the last state when the site cannot be reached halfway", async () => {
    openPanel([stateOf(OFF, 30), stateOf(ON, 10), { ok: false, error: "unreachable" }]);
    await screen.findByRole("heading", { name: "Maintenance is off" });
    pressButton("Switch maintenance on");
    expect((await screen.findByRole("alert")).textContent).toContain("could not be reached");
    expect(screen.getByRole("heading", { name: "Maintenance is on" })).toBeDefined();
    expect(screen.getByText("Still open: 10 rooms.")).toBeDefined();
  });

  it("lets this browser use the site during maintenance", async () => {
    openPanel([stateOf(ON, 0)]);
    await screen.findByRole("heading", { name: "Maintenance is on" });
    pressButton("Use the site in this browser");
    const link = await screen.findByRole("link", { name: "To the lobby" });
    expect(link.getAttribute("href")).toBe("/");
  });

  it("says why this browser cannot use the site", async () => {
    openPanel([stateOf(ON, 0)], "unreachable");
    await screen.findByRole("heading", { name: "Maintenance is on" });
    pressButton("Use the site in this browser");
    expect((await screen.findByRole("alert")).textContent).toContain("could not be reached");
    expect(screen.queryByRole("link", { name: "To the lobby" })).toBeNull();
  });
});
