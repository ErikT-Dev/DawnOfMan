import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatText } from "./StatText";
import { statTextParts } from "./statTextParts";

function iconsIn(text: string): ReadonlyArray<readonly [string, string | null]> {
  return statTextParts(text).map((part) => [part.text, part.icon] as const);
}

describe("StatText", () => {
  it("puts each icon before the amount of its stat", () => {
    expect(iconsIn("Pay 2 Food or -1 Skill")).toEqual([
      ["Pay ", null],
      ["2 Food", "Food"],
      [" or ", null],
      ["-1 Skill", "Skill"],
    ]);
  });

  it("knows a stat in small letters, in the plural and by its longer names", () => {
    expect(iconsIn("1 victory point")).toEqual([["1 victory point", "Victory points"]]);
    expect(iconsIn("End points")).toEqual([["End points", null]]);
    expect(iconsIn("Upkeep level")).toEqual([["Upkeep level", "Upkeep"]]);
    expect(iconsIn("Mastered ages")).toEqual([["Mastered ages", "Age"]]);
    expect(iconsIn("2 Ideas")).toEqual([["2 Ideas", "Idea"]]);
    expect(iconsIn("+1 craft")).toEqual([["+1 craft", "Craft"]]);
    expect(iconsIn("5 experience")).toEqual([["5 experience", "Experience"]]);
    expect(iconsIn("Leafy Greens")).toEqual([["Leafy Greens", "Leafy Greens"]]);
  });

  it("takes neither a land nor a part of a word for a stat", () => {
    expect(iconsIn("Village in Mountain Belt")).toEqual([["Village in Mountain Belt", null]]);
    expect(iconsIn("Spiderweb damage")).toEqual([["Spiderweb damage", null]]);
    expect(iconsIn("next to Mountain")).toEqual([
      ["next to ", null],
      ["Mountain", "Mountain"],
    ]);
  });

  it("takes no part of a tech's name for a stat, and no action in general", () => {
    expect(iconsIn("From Storing Food, Idea of Deity")).toEqual([
      ["From ", null],
      ["Storing Food", null],
      [", ", null],
      ["Idea of Deity", null],
    ]);
    expect(iconsIn("units of the kind that action needs")).toEqual([
      ["units of the kind that action needs", null],
    ]);
    expect(iconsIn("Taking back your last action.")).toEqual([
      ["Taking back your last action.", null],
    ]);
    expect(iconsIn("Took back 1 action")).toEqual([["Took back 1 action", null]]);
    expect(iconsIn("-1 Action")).toEqual([["-1 Action", "Action"]]);
  });

  it("keeps the words as they are and hides its icons from screen readers", () => {
    const { container } = render(<StatText text="Pay 3 Victory points" tone="own-light" />);
    expect(container.textContent).toBe("Pay 3 Victory points");
    expect(container.innerHTML).toContain('aria-hidden="true"');
    expect(container.innerHTML).toContain("var(--colour-stat-victory-points)");
  });
});
