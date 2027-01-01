import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../../hosts/testing/sampleView";
import { EVENT_SPOT_NAMES } from "../../shared/EVENT_SPOT_NAMES";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleTribe } from "../../shared/testing/sampleTribe";
import { hexBoardsOf } from "./hexBoardsOf";
import { hexBoardSvg } from "./hexBoardSvg";
import { MapBoardList } from "./MapBoardList";
import { badgePaintingNameOf } from "./paintings/badgePaintingNameOf";
import { boardLayersOf } from "./paintings/boardLayersOf";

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
  eventSpot: null,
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

  it("draws a brush stroke behind an improved amount only", () => {
    const [forest, meadows] = hexBoardsOf(viewWithImprovedForest(), "0,0");
    const improved = forest === undefined ? "" : hexBoardSvg(forest);
    const plain = meadows === undefined ? "" : hexBoardSvg(meadows);
    expect(improved).toContain(">+4</text>");
    expect(improved).toContain(">-1</text>");
    expect(improved.match(/<polygon /gu)).toHaveLength(3);
    expect(plain.match(/<polygon /gu)).toHaveLength(1);
  });

  it("puts four amounts in two rows, larger than one row has room for", () => {
    const [forest] = hexBoardsOf(viewWithImprovedForest(), null);
    const amounts = (["Idea", "Production", "Skill", "Culture"] as const).map((name) => ({
      name,
      amount: -1,
      isImproved: false,
    }));
    function rowsOf(count: number): ReadonlyArray<string | undefined> {
      const svg =
        forest === undefined ? "" : hexBoardSvg({ ...forest, amounts: amounts.slice(0, count) });
      return [...svg.matchAll(/<g transform="translate\(\S+ (\d+)\) scale/gu)].map(([, y]) => y);
    }
    expect(rowsOf(3)).toEqual(["88"]);
    expect(rowsOf(4)).toEqual(["74", "96"]);
  });

  it("paints the selection and the food type tech around a board, together when both hold", () => {
    const view = viewWithImprovedForest();
    const [selectedForest] = hexBoardsOf(view, "0,0");
    const [forest, meadows] = hexBoardsOf(view, null);
    const layers = [selectedForest, forest, meadows].map((board) =>
      board === undefined ? [] : boardLayersOf(board),
    );
    expect(layers).toEqual([
      ["board-blue", "board-edge-selected-tech"],
      ["board-blue", "board-edge-tech"],
      ["board-red"],
    ]);
  });

  it("paints the event's border under the board", () => {
    const [, meadows] = hexBoardsOf(viewWithImprovedForest(), null);
    const layers = EVENT_SPOT_NAMES.map((eventSpot) =>
      meadows === undefined ? [] : boardLayersOf({ ...meadows, eventSpot }),
    );
    expect(layers).toEqual([
      ["board-event-inhospitable", "board-red"],
      ["board-event-easy-going", "board-red"],
      ["board-event-plenty", "board-red"],
    ]);
  });

  it("paints a tapped badge on its own stone", () => {
    expect(badgePaintingNameOf(true, 2)).toBe("badge-tapped-red");
    expect(badgePaintingNameOf(false, 2)).toBe("badge-red");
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
        "you have a discovery for its food type; blue Settlement; blue Human; selected",
      "Warrior in Meadows: Grains, forage Food; foraging gives +3 Food; red Warrior, tapped",
    ]);
  });
});
