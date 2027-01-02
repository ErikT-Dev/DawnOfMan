import { beginMorning } from "../../src/rules/beginMorning.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { GivenTribe } from "../../src/rules/GivenTribe.ts";
import { hexDistance } from "../../src/rules/hexDistance.ts";
import type { PlayerCount } from "../../src/rules/PlayerCount.ts";
import type { HexKey } from "../../src/shared/HexKey.ts";
import { SETTLED_START } from "./SETTLED_START.ts";
import { STOCKED_TRIBE } from "./STOCKED_TRIBE.ts";

type Home = {
  readonly food: HexKey;
  readonly beside: HexKey;
};

function homesOn(dealt: GameState): ReadonlyArray<Home> {
  const taken = dealt.tribes.slice(2).flatMap(({ units }) => units.map(({ at }) => at));
  const free = dealt.hexes.filter(
    ({ at, isFaceUp, land }) =>
      isFaceUp && land !== "Sea" && land !== "Mountain Belt" && !taken.includes(at),
  );
  return free
    .filter(({ forage }) => forage === "Food")
    .flatMap((food) =>
      free
        .filter(({ at }) => hexDistance(at, food.at) === 1)
        .map(({ at }) => ({ food: food.at, beside: at })),
    );
}

function twoHomesOn(dealt: GameState): readonly [Home, Home] | undefined {
  const homes = homesOn(dealt);
  for (const first of homes) {
    const second = homes.find(({ food, beside }) =>
      [food, beside].every((at) => at !== first.food && at !== first.beside),
    );
    if (second !== undefined) {
      return [first, second];
    }
  }
  return undefined;
}

function settledTribe({ food, beside }: Home): GivenTribe {
  return {
    units: [{ at: food }, { at: beside }],
    unlocked: STOCKED_TRIBE.unlocked,
    upgrades: SETTLED_START.upgrades,
    resources: SETTLED_START.resources,
    resourceLimit: STOCKED_TRIBE.resourceLimit,
  };
}

export function settledStartFor(players: PlayerCount, seed: number): GameState {
  const homes = twoHomesOn(createStateFromGiven({ players, seed }));
  if (homes === undefined) {
    return settledStartFor(players, seed + 1);
  }
  const [first, second] = homes;
  return beginMorning(
    createStateFromGiven({
      players,
      seed,
      tribes: {
        1: {
          ...settledTribe(first),
          settlements: [{ level: SETTLED_START.levelOnTheMap, at: first.food }],
          cards: [SETTLED_START.cardWithAChoiceLeft],
        },
        2: {
          ...settledTribe(second),
          lostSettlements: [SETTLED_START.lostLevel],
          cards: [SETTLED_START.cardToCopy],
        },
      },
    }),
  );
}
