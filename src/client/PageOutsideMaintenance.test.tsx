import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { SiteStatus } from "../hosts/SiteStatus";
import { PageOutsideMaintenance } from "./PageOutsideMaintenance";
import { pressButton } from "./testing/pressButton";

function openPage(answers: ReadonlyArray<SiteStatus>): void {
  const left = [...answers];
  async function readStatus(): Promise<SiteStatus> {
    return Promise.resolve(left.shift() ?? "open");
  }
  render(
    <PageOutsideMaintenance readStatus={readStatus}>
      <p>The page itself</p>
    </PageOutsideMaintenance>,
  );
}

describe("a page outside the game", () => {
  it("shows the maintenance message in its place until the site is open again", async () => {
    openPage(["closed", "closed", "unreachable", "open"]);
    await screen.findByRole("heading", { name: "Dawn of Man is closed for maintenance." });
    expect(screen.queryByText("The page itself")).toBeNull();
    pressButton("Try again");
    await screen.findByText(/It is still closed/u);
    pressButton("Try again");
    await screen.findByText(/could not be reached/u);
    pressButton("Try again");
    await screen.findByText("The page itself");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it.each(["open", "unreachable"] as const)("opens when the site is %s", async (status) => {
    openPage([status]);
    expect(await screen.findByText("The page itself")).toBeDefined();
  });
});
