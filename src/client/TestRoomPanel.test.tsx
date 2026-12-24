import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { TestRoomFailure } from "../hosts/TestRoomFailure";
import { fillField } from "./testing/fillField";
import { pressButton } from "./testing/pressButton";
import { TestRoomPanel } from "./TestRoomPanel";

describe("the test room page", () => {
  it("asks for the secret and the size, says why a request failed and goes on when one succeeds", async () => {
    const answers: Array<TestRoomFailure | null> = ["wrong_secret", "already_busy", null];
    const onRequest = vi.fn(async () => Promise.resolve(answers.shift() ?? null));
    const onCreated = vi.fn();
    render(<TestRoomPanel isLoggedIn onRequest={onRequest} onCreated={onCreated} />);
    fillField("The site's secret", "a-secret");
    fireEvent.change(screen.getByLabelText("Players"), { target: { value: "4" } });

    pressButton("Create test room");
    expect(await screen.findByText("That is not the site's secret.")).toBeDefined();
    pressButton("Create test room");
    expect(await screen.findByText("You are already in a room or a match.")).toBeDefined();
    expect(onCreated).not.toHaveBeenCalled();
    pressButton("Create test room");

    await vi.waitFor(() => {
      expect(onCreated).toHaveBeenCalledOnce();
    });
    expect(onRequest.mock.calls).toEqual(Array.from({ length: 3 }, () => ["a-secret", 4]));
  });

  it("sends someone without an account to the lobby", () => {
    render(<TestRoomPanel isLoggedIn={false} onRequest={vi.fn()} onCreated={vi.fn()} />);
    expect(screen.queryByLabelText("The site's secret")).toBeNull();
    expect(screen.getByRole("link", { name: "To the lobby" }).getAttribute("href")).toBe("/");
  });
});
