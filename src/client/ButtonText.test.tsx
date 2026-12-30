import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ButtonText } from "./ButtonText";

function plainPartOf(text: string): string | undefined {
  const { unmount } = render(
    <button type="button">
      <ButtonText text={text} />
    </button>,
  );
  expect(screen.getByRole("button").textContent).toBe(text);
  const plainPart = screen.queryByText(
    (content, part) => part?.classList.value.includes("figures") === true,
  );
  const plainText = plainPart?.textContent;
  unmount();
  return plainText;
}

describe("ButtonText", () => {
  it("keeps a text without an amount in the hand of the button", () => {
    expect(plainPartOf("Build a settlement")).toBeUndefined();
  });

  it("shows costs and amounts in the plain font", () => {
    expect(plainPartOf("Scout: -1 Health")).toBe("-1 Health");
    expect(plainPartOf("Take · -1 Influence")).toBe("-1 Influence");
    expect(plainPartOf("Forage the land: 2 Food and 1 Health")).toBe("2 Food and 1 Health");
  });
});
