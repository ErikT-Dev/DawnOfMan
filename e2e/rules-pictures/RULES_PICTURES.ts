import type { GameState } from "../../src/rules/GameState";
import { islandMatch } from "../islandMatch";
import { LAND_EXHIBITS } from "./LAND_EXHIBITS";
import type { MapExhibit } from "./MapExhibit";
import { matchWithExhibits } from "./matchWithExhibits";
import { SETTLEMENT_EXHIBITS } from "./SETTLEMENT_EXHIBITS";
import { UNIT_EXHIBITS } from "./UNIT_EXHIBITS";

type RulesPicture = {
  readonly file: string;
  readonly matchFrom: (state: GameState) => GameState;
  readonly named: ReadonlyArray<MapExhibit>;
  readonly stepsIn: number;
};

function pictureOfExhibits(
  file: string,
  named: ReadonlyArray<MapExhibit>,
  stepsIn: number,
): RulesPicture {
  return { file, matchFrom: (state) => matchWithExhibits(state, named), named, stepsIn };
}

export const RULES_PICTURES: ReadonlyArray<RulesPicture> = [
  { file: "island.jpg", matchFrom: islandMatch, named: [], stepsIn: 0 },
  pictureOfExhibits("terrains.jpg", LAND_EXHIBITS, 1),
  pictureOfExhibits("units.jpg", UNIT_EXHIBITS, 3),
  pictureOfExhibits("settlements.jpg", SETTLEMENT_EXHIBITS, 3),
];
