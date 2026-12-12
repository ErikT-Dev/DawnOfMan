import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ReloadRequest } from "./ReloadRequest";

describe("ReloadRequest", () => {
  it("asks the player to reload the page and reloads on the button", () => {
    const reload = vi.fn();
    render(<ReloadRequest onReload={reload} />);
    expect(screen.getByRole("alert")).toBeDefined();
    expect(screen.getByRole("heading", { name: "Dawn of Man has been updated." })).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Reload" }));
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
