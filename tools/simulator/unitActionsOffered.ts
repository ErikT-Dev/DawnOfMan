import { hexNeighbours } from "../../src/rules/hexNeighbours.ts";
import { CONQUEST_CHOICES } from "../../src/shared/CONQUEST_CHOICES.ts";
import { DOMESTICATIONS } from "../../src/shared/DOMESTICATIONS.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import type { HexKey } from "../../src/shared/HexKey.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { PLENTY_CHOICES } from "../../src/shared/PLENTY_CHOICES.ts";
import type { PlentyChoice } from "../../src/shared/PlentyChoice.ts";
import { SETTLEMENT_LEVELS } from "../../src/shared/SETTLEMENT_LEVELS.ts";
import type { UnitActionCheck } from "../../src/shared/UnitActionCheck.ts";
import type { OfferedAction } from "./OfferedAction.ts";

type OwnPlaces = {
  readonly helpers: ReadonlyArray<HexKey>;
  readonly discovered: ReadonlyArray<HexKey>;
};

const EVENT_CHOICES: ReadonlyArray<{ readonly choice?: PlentyChoice }> = [
  {},
  ...PLENTY_CHOICES.map((choice) => ({ choice })),
];

function intentsOf(
  at: HexKey,
  offered: UnitActionCheck,
  { helpers, discovered }: OwnPlaces,
): ReadonlyArray<GameIntent> {
  const beside = hexNeighbours(at);
  switch (offered.action) {
    case "move":
      return beside.map((to) => ({ type: "move", from: at, to }));
    case "scout":
      return beside.map((to) => ({ type: "start_scouting", unit: at, at: to }));
    case "forage":
      return EVENT_CHOICES.map((chosen) => ({ type: "forage", at, ...chosen }));
    case "hunt":
    case "train":
      return [{ type: offered.action, at }];
    case "attack":
      return beside.flatMap((to) =>
        EVENT_CHOICES.map((chosen) => ({ type: "attack", from: at, to, ...chosen }) as const),
      );
    case "attack_settlement":
      return beside.flatMap((to) =>
        CONQUEST_CHOICES.flatMap((settlement) =>
          EVENT_CHOICES.map(
            (chosen) => ({ type: "attack", from: at, to, settlement, ...chosen }) as const,
          ),
        ),
      );
    case "create":
      return helpers.flatMap((partner) =>
        [...beside, ...hexNeighbours(partner)].map(
          (to) => ({ type: "create", parents: [at, partner], at: to }) as const,
        ),
      );
    case "build":
    case "upgrade": {
      const type = offered.action;
      return helpers.map((helper) => ({ type, at, helper }));
    }
    case "rebuild": {
      const levels = offered.level === null ? SETTLEMENT_LEVELS : [offered.level];
      return helpers.flatMap((helper) =>
        levels.map((level) => ({ type: "rebuild", at, helper, level }) as const),
      );
    }
    case "domesticate":
      return DOMESTICATIONS.flatMap((kind) =>
        discovered.map((to) => ({ type: "domesticate", kind, unit: at, at: to }) as const),
      );
  }
}

export function unitActionsOffered(
  view: PlayerView,
  unit: HexKey,
  actions: ReadonlyArray<UnitActionCheck>,
): ReadonlyArray<OfferedAction> {
  const places = {
    helpers: view.own.actionChecks.units.flatMap((own) => (own.unit === unit ? [] : [own.unit])),
    discovered: view.hexes.filter(({ kind }) => kind === "face_up").map(({ at }) => at),
  };
  return actions.map((offered) => ({
    name: `${offered.action} by ${unit}`,
    check: offered.check,
    intents: intentsOf(unit, offered, places),
  }));
}
