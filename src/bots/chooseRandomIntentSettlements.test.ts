import { describe, expect, it } from "vitest";
import { NO_LEARNINGS } from "../shared/NO_LEARNINGS";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { sampleCardsView } from "../shared/testing/sampleCardsView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { abilityIntents } from "./abilityIntents";
import { attackIntents } from "./attackIntents";
import { domesticateIntents } from "./domesticateIntents";
import { forageIntents } from "./forageIntents";
import { settlementIntents } from "./settlementIntents";
import { traditionIntents } from "./traditionIntents";

const RICH = {
  food: 9,
  health: 9,
  action: 6,
  influence: 6,
  resources: {
    Opportunity: 6,
    Skill: 6,
    Culture: 6,
    Morale: 6,
    Production: 3,
    Idea: 0,
    Birth: 3,
  },
} as const;

function hexAt(at: HexKey, overrides: Partial<FaceUpHexView> = {}): FaceUpHexView {
  return {
    kind: "face_up",
    at,
    hex: 2,
    land: "Meadows",
    forage: "Food",
    extra: "Mushrooms",
    effect: { Food: 3 },
    exhaustedBy: null,
    isRecovered: false,
    eventSpots: [],
    needsPlentyChoice: false,
    ...overrides,
  };
}

function viewOf(hexes: ReadonlyArray<FaceUpHexView>, tribes: ReadonlyArray<TribeView>): PlayerView {
  return {
    seat: 1,
    stateVersion: 1,
    round: 1,
    season: "summer",
    turn: 1,
    hexes,
    tribes,
    ...sampleCardsView(),
    waitingChoice: null,
    own: { domesticationRange: 0, hexes: [], learnings: NO_LEARNINGS },
  };
}

const TWO_HUMANS = sampleTribe(1, ["0,0", "1,0"], { ...RICH, unlocked: ["settlement", "village"] });

describe("the bots' settlement intents", () => {
  it("builds a settlement on a food hex with a neighbouring Human as the helper", () => {
    const view = viewOf([hexAt("0,0"), hexAt("1,0", { forage: "Skill" })], [TWO_HUMANS]);
    expect(settlementIntents(view, TWO_HUMANS)).toEqual([
      { type: "build", at: "0,0", helper: "1,0" },
    ]);
  });

  it("upgrades its own settlement and rebuilds a lost level elsewhere", () => {
    const tribe = {
      ...TWO_HUMANS,
      settlements: [{ level: "settlement", at: "1,0" }],
      lostSettlements: ["city"],
    } as const;
    const view = viewOf([hexAt("0,0"), hexAt("1,0")], [tribe]);
    expect(settlementIntents(view, tribe)).toEqual([
      { type: "rebuild", at: "0,0", helper: "1,0", level: "city" },
      { type: "upgrade", at: "1,0", helper: "0,0" },
    ]);
  });

  it("builds nothing next to another tribe's village or without the cost", () => {
    const other = sampleTribe(2, [], { settlements: [{ level: "village", at: "-1,1" }] });
    const view = viewOf([hexAt("0,0"), hexAt("1,0")], [TWO_HUMANS, other]);
    const poor = { ...TWO_HUMANS, resources: { ...RICH.resources, Culture: 3 } };
    expect(settlementIntents(viewOf([hexAt("0,0"), hexAt("1,0")], [poor]), poor)).toEqual([]);
    expect(settlementIntents(view, TWO_HUMANS)).toEqual([
      { type: "build", at: "1,0", helper: "0,0" },
    ]);
  });

  it("domesticates the animals of the Herds hex its Human stands on", () => {
    const tribe = sampleTribe(1, ["0,0"], { ...RICH, unlocked: ["domestication"] });
    const view = viewOf([hexAt("0,0", { extra: "Herds" })], [tribe]);
    expect(domesticateIntents(view, tribe)).toEqual([
      { type: "domesticate", kind: "animals", unit: "0,0", at: "0,0" },
    ]);
  });

  it("adopts traditions and receives spirit guidance it can pay for", () => {
    const tribe = sampleTribe(1, ["0,0"], {
      ...RICH,
      resources: { ...RICH.resources, Culture: 5 },
      upkeepLevel: 0,
    });
    const intents = traditionIntents(tribe);
    expect(intents).toContainEqual({
      type: "adopt_tradition",
      tradition: "Choose home terrain",
      at: "0,0",
    });
    expect(intents).toContainEqual({ type: "adopt_tradition", tradition: "Better storage" });
    expect(intents).not.toContainEqual({ type: "adopt_tradition", tradition: "Free recovery" });
    expect(intents).toContainEqual({ type: "receive_spirit_guidance", number: 1 });
    expect(intents).not.toContainEqual({ type: "receive_spirit_guidance", number: 3 });
  });

  it("adopts no tradition once its upkeep level costs something", () => {
    const tribe = sampleTribe(1, ["0,0"], { ...RICH, upkeepLevel: 1 });
    expect(traditionIntents(tribe).map(({ type }) => type)).not.toContain("adopt_tradition");
  });

  it("turns one of its settlement hexes into Birth with Permanent Home", () => {
    const tribe = sampleTribe(1, [], {
      settlements: [{ level: "settlement", at: "2,0" }],
      abilities: [{ kind: "settlement_hex", tech: "Permanent Home", text: "", usesLeft: 1 }],
    });
    expect(abilityIntents(viewOf([], [tribe]), tribe)).toEqual([
      { type: "use_ability", tech: "Permanent Home", at: "2,0" },
    ]);
  });

  it("attacks another tribe's empty settlement with a take or destroy choice", () => {
    const warrior = {
      kind: "Warrior",
      at: "0,0",
      movesUsed: 0,
      isTapped: false,
      isNew: false,
    } as const;
    const tribe = sampleTribe(1, [], { ...RICH, strengthInEffect: 2, units: [warrior] });
    const other = sampleTribe(2, [], { settlements: [{ level: "settlement", at: "1,0" }] });
    const view = viewOf([hexAt("0,0"), hexAt("1,0", { needsPlentyChoice: true })], [tribe, other]);
    expect(attackIntents(view, tribe)).toEqual([
      { type: "attack", from: "0,0", to: "1,0", settlement: "destroy", choice: "Opportunity" },
    ]);
  });

  it("names Plenty's choice when it forages a hex that needs one", () => {
    const tribe = sampleTribe(1, ["0,0"], RICH);
    const view = viewOf([hexAt("0,0", { hex: 5, needsPlentyChoice: true })], [tribe]);
    expect(forageIntents(view, tribe)).toEqual([{ type: "forage", at: "0,0", choice: "Health" }]);
  });
});
