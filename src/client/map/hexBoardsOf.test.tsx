import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../../hosts/testing/sampleView";
import type { EventSpot } from "../../shared/EventSpot";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleTribe } from "../../shared/testing/sampleTribe";
import { hexBoardsOf } from "./hexBoardsOf";
import { hexBoardSvg } from "./hexBoardSvg";
import { MapBoardList } from "./MapBoardList";
import { pieceBadgeSvg } from "./pieceBadgeSvg";

const SEA: FaceUpHexView = {
  kind: "face_up",
  at: "2,0",
  hex: 70,
  land: "Sea",
  forage: "Food",
  extra: "Waterbody",
  effect: { Food: 2 },
  exhaustedBy: null,
  isRecovered: false,
  eventSpots: [],
  needsPlentyChoice: false,
};

function viewWithImprovedForest(): PlayerView {
  const view = sampleView(1);
  return {
    ...view,
    hexes: [
      ...view.hexes.map((hex) =>
        hex.at === "0,0" && hex.kind === "face_up"
          ? { ...hex, effect: { Food: 3, Culture: -1 } }
          : hex,
      ),
      SEA,
      { kind: "face_down", at: "0,1" },
    ],
    tribes: [
      sampleTribe(1, ["0,0"], { settlements: [{ level: "settlement", at: "0,0" }] }),
      {
        ...sampleTribe(2, ["1,0"]),
        units: [{ kind: "Warrior", at: "1,0", movesUsed: 1, isTapped: true, isNew: false }],
      },
    ],
    own: {
      ...view.own,
      hexes: [
        { at: "0,0", effect: { Food: 4, Culture: -1 }, hasFoodTypeTech: true },
        { at: "1,0", effect: { Food: 3 }, hasFoodTypeTech: false },
        { at: "2,0", effect: { Food: 2 }, hasFoodTypeTech: false },
      ],
    },
  };
}

describe("hexBoardsOf", () => {
  it("gives every face-up hex a board except Sea and Mountain Belt", () => {
    const boards = hexBoardsOf(viewWithImprovedForest(), null);
    expect(boards.map(({ at }) => at)).toEqual(["0,0", "1,0"]);
  });

  it("shows the player's own amounts and marks the ones their learnings improve", () => {
    const [forest] = hexBoardsOf(viewWithImprovedForest(), null);
    expect(forest?.extra).toBe("Mushrooms");
    expect(forest?.working).toBe("Food");
    expect(forest?.amounts).toEqual([
      { name: "Food", amount: 4, isImproved: true },
      { name: "Culture", amount: -1, isImproved: false },
    ]);
    expect(forest?.hasFoodTypeTech).toBe(true);
  });

  it("colours a board by the occupying player with a badge for each piece", () => {
    const [forest, meadows] = hexBoardsOf(viewWithImprovedForest(), null);
    expect(forest?.occupant).toBe(1);
    expect(forest?.badges).toEqual([
      { piece: "Settlement", isTapped: false },
      { piece: "Human", isTapped: false },
    ]);
    expect(meadows?.occupant).toBe(2);
    expect(meadows?.badges).toEqual([{ piece: "Warrior", isTapped: true }]);
  });

  it("counts a domestication as its tribe's piece on a board and names it", () => {
    const view = viewWithImprovedForest();
    const domesticatedView: PlayerView = {
      ...view,
      tribes: view.tribes.map((tribe) =>
        tribe.seat === 2 ? { ...tribe, domesticated: [{ kind: "animals", at: "2,0" }] } : tribe,
      ),
      hexes: view.hexes.map((hex) =>
        hex.at === "2,0" && hex.kind === "face_up" ? { ...hex, land: "Meadows" } : hex,
      ),
    };
    const boards = hexBoardsOf(domesticatedView, "2,0");
    const herds = boards.find((board) => board.at === "2,0");
    expect(herds?.occupant).toBe(2);
    expect(herds?.badges).toEqual([]);
    expect(herds?.isHighlighted).toBe(false);
    render(<MapBoardList view={domesticatedView} boards={boards} />);
    expect(screen.getByText(/red pen of animals/u)).toBeTruthy();
  });

  it("does not highlight the player's own domestication when its hex is selected", () => {
    const view = viewWithImprovedForest();
    const ownDomesticationView: PlayerView = {
      ...view,
      tribes: view.tribes.map((tribe) =>
        tribe.seat === view.seat
          ? { ...tribe, domesticated: [{ kind: "animals", at: "2,0" }] }
          : tribe,
      ),
      hexes: view.hexes.map((hex) =>
        hex.at === "2,0" && hex.kind === "face_up" ? { ...hex, land: "Meadows" } : hex,
      ),
    };
    const herds = hexBoardsOf(ownDomesticationView, "2,0").find((board) => board.at === "2,0");
    expect(ownDomesticationView.turn).toBe(ownDomesticationView.seat);
    expect(herds?.occupant).toBe(ownDomesticationView.seat);
    expect(herds?.isHighlighted).toBe(false);
  });

  it("names every tribe's domestication on one hex", () => {
    const view = viewWithImprovedForest();
    const sharedView: PlayerView = {
      ...view,
      tribes: view.tribes.map((tribe) => ({
        ...tribe,
        domesticated: [{ kind: "animals", at: "2,0" }],
      })),
      hexes: view.hexes.map((hex) =>
        hex.at === "2,0" && hex.kind === "face_up" ? { ...hex, land: "Meadows" } : hex,
      ),
    };
    render(<MapBoardList view={sharedView} boards={hexBoardsOf(sharedView, null)} />);
    expect(screen.getByText(/blue pen of animals; red pen of animals/u)).toBeTruthy();
  });

  it("highlights the selected piece only during the player's own turn", () => {
    const view = viewWithImprovedForest();
    expect(hexBoardsOf(view, "0,0")[0]?.isHighlighted).toBe(true);
    expect(hexBoardsOf(view, "1,0")[1]?.isHighlighted).toBe(false);
    expect(hexBoardsOf({ ...view, turn: 2 }, "0,0")[0]?.isHighlighted).toBe(false);
    const settlementAlone = {
      ...view,
      tribes: [
        sampleTribe(1, [], { settlements: [{ level: "village" as const, at: "0,0" as const }] }),
      ],
    };
    expect(hexBoardsOf(settlementAlone, "0,0")[0]?.isHighlighted).toBe(true);
  });

  it("draws improved amounts and the food type tech in green on the board picture", () => {
    const [forest, meadows] = hexBoardsOf(viewWithImprovedForest(), "0,0");
    const improved = forest === undefined ? "" : hexBoardSvg(forest);
    const plain = meadows === undefined ? "" : hexBoardSvg(meadows);
    expect(improved).toContain(">+4</text>");
    expect(improved).toContain(">-1</text>");
    expect(improved.match(/<rect [^>]*rx="7"/gu)).toHaveLength(1);
    expect(plain.match(/<rect [^>]*rx="7"/gu)).toBeNull();
  });

  it("draws the selection frame and the food type tech border together on a selected board", () => {
    const view = viewWithImprovedForest();
    const borders = /<rect [^>]*fill="none"/gu;
    const [selectedForest, meadows] = hexBoardsOf(view, "0,0");
    const [forest] = hexBoardsOf(view, "1,0");
    expect(
      selectedForest === undefined ? null : hexBoardSvg(selectedForest).match(borders),
    ).toHaveLength(2);
    expect(forest === undefined ? null : hexBoardSvg(forest).match(borders)).toHaveLength(1);
    expect(meadows === undefined ? null : hexBoardSvg(meadows).match(borders)).toHaveLength(1);
  });

  it("draws a bottom border with the colour of every event under the board", () => {
    const view = viewWithImprovedForest();
    const [forest] = hexBoardsOf(view, null);
    const shades = /<linearGradient /gu;
    function shadesWith(eventSpots: ReadonlyArray<EventSpot>): number {
      return forest === undefined
        ? 0
        : [...hexBoardSvg({ ...forest, eventSpots }).matchAll(shades)].length;
    }
    expect(shadesWith([])).toBe(0);
    expect(shadesWith(["Plenty"])).toBe(1);
    expect(shadesWith(["Inhospitable", "Easy going"])).toBe(2);
  });

  it("draws a tapped badge with a dashed ring", () => {
    expect(pieceBadgeSvg({ piece: "Warrior", isTapped: true }, 2)).toContain("stroke-dasharray");
    expect(pieceBadgeSvg({ piece: "Warrior", isTapped: false }, 2)).not.toContain(
      "stroke-dasharray",
    );
  });

  it("describes every board in a text the map's readers can find", () => {
    const view = viewWithImprovedForest();
    render(<MapBoardList view={view} boards={hexBoardsOf(view, "0,0")} />);
    const list = screen.getByRole("list", { name: "Boards on the map" });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual([
      "Human and settlement in Forest: Mushrooms, forage Food; foraging gives +4 Food (improved), -1 Culture; " +
        "you have a tech for its food type; blue Settlement; blue Human; selected",
      "Warrior in Meadows: Grains, forage Food; foraging gives +3 Food; red Warrior, tapped",
    ]);
  });
});
