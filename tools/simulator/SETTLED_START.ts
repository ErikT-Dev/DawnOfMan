import type { HeldCard } from "../../src/shared/HeldCard.ts";
import type { Resource } from "../../src/shared/Resource.ts";
import type { SettlementLevel } from "../../src/shared/SettlementLevel.ts";
import type { UpgradeKind } from "../../src/shared/UpgradeKind.ts";

type SettledStart = {
  readonly resources: Readonly<Partial<Record<Resource, number>>>;
  readonly upgrades: Readonly<Partial<Record<UpgradeKind, number>>>;
  readonly levelOnTheMap: SettlementLevel;
  readonly lostLevel: SettlementLevel;
  readonly cardWithAChoiceLeft: HeldCard;
  readonly cardToCopy: HeldCard;
};

export const SETTLED_START: SettledStart = {
  resources: { Production: 3, Culture: 6 },
  upgrades: { Action: 1, Influence: 2 },
  levelOnTheMap: "settlement",
  lostLevel: "settlement",
  cardWithAChoiceLeft: { card: 16, discovered: ["Gathering"], mastered: [], chosen: {} },
  cardToCopy: { card: 5, discovered: ["Berry Eating"], mastered: [], chosen: {} },
};
