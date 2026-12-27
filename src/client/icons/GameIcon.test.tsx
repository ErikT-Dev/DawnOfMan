import { readdirSync, readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EXTRA_TYPES } from "../../shared/EXTRA_TYPES";
import { GAME_ICON_NAMES } from "./GAME_ICON_NAMES";
import { GameIcon } from "./GameIcon";
import { iconFileName } from "./iconFileName";

const ICON_FOLDER = "src/client/icons";

function iconFilesInFolder(): ReadonlyArray<string> {
  return readdirSync(ICON_FOLDER).filter((file) => file.endsWith(".svg"));
}

describe("GameIcon", () => {
  it.each(GAME_ICON_NAMES)(
    "draws the %s icon as a vector image with its accessible name",
    (name) => {
      render(<GameIcon name={name} label={`${name} icon`} tone="own-light" />);
      const icon = screen.getByRole("img", { name: `${name} icon` });
      expect(icon.tagName.toLowerCase()).toBe("svg");
      expect(icon.getAttribute("viewBox")).toBe("0 0 24 24");
      expect(icon.innerHTML).toContain("<path ");
    },
  );

  it("hides an icon without a label from assistive technology", () => {
    render(
      <button type="button">
        <GameIcon name="Food" label={null} tone="own-light" />
        Forage
      </button>,
    );
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByRole("button", { name: "Forage" })).toBeDefined();
  });

  it("draws a resource in its own colour, light on panels and dark on paper", () => {
    render(<GameIcon name="Skill" label="Skill on a panel" tone="own-light" />);
    render(<GameIcon name="Skill" label="Skill on paper" tone="own-dark" />);
    expect(screen.getByRole("img", { name: "Skill on a panel" }).style.color).toBe(
      "var(--colour-resource-skill)",
    );
    expect(screen.getByRole("img", { name: "Skill on paper" }).style.color).toBe(
      "var(--colour-resource-skill-dark)",
    );
  });

  it("draws a piece in the colour of what surrounds it", () => {
    render(<GameIcon name="Warrior" label="Warrior" tone="own-light" />);
    render(<GameIcon name="Food" label="Food in the text colour" tone="current" />);
    expect(screen.getByRole("img", { name: "Warrior" }).style.color).toBe("");
    expect(screen.getByRole("img", { name: "Food in the text colour" }).style.color).toBe("");
  });

  it.each(EXTRA_TYPES)("draws %s in full colour with a dark outline, on any ground", (name) => {
    render(<GameIcon name={name} label={name} tone="own-light" />);
    const icon = screen.getByRole("img", { name });
    expect(icon.style.color).toBe("");
    expect(icon.innerHTML).toContain('stroke="#2a1a10"');
    expect(icon.innerHTML).not.toContain("currentColor");
  });

  it("keeps exactly one drawing file for every icon", () => {
    const expectedFiles = GAME_ICON_NAMES.map(iconFileName).toSorted();
    expect(iconFilesInFolder().toSorted()).toEqual(expectedFiles);
  });

  it.each(iconFilesInFolder())(
    "draws %s with paths only, never with an embedded or linked picture",
    (file) => {
      const drawing = readFileSync(`${ICON_FOLDER}/${file}`, "utf8");
      expect(drawing).toMatch(
        /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 24 24">/,
      );
      expect(drawing).not.toMatch(/<image|href=|url\(|data:/);
    },
  );
});
