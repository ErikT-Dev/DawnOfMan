import type { CreateTiles } from "../shared/CreateTiles";
import { CONQUEST_CHOICES } from "../shared/CONQUEST_CHOICES";
import { DOMESTICATIONS } from "../shared/DOMESTICATIONS";
import type { DomesticationTiles } from "../shared/DomesticationTiles";
import type { HexKey } from "../shared/HexKey";
import type { RebuildHelpers } from "../shared/RebuildHelpers";
import type { Seat } from "../shared/Seat";
import type { UnitTileChoices } from "../shared/UnitTileChoices";
import { buildSettlement } from "./buildSettlement";
import { createHuman } from "./createHuman";
import { distinctValues } from "./distinctValues";
import { domesticate } from "./domesticate";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { hexNeighbours } from "./hexNeighbours";
import { moveUnit } from "./moveUnit";
import { ownNeighboursOf } from "./ownNeighboursOf";
import { prepareAttack } from "./prepareAttack";
import { startScouting } from "./startScouting";
import type { Tribe } from "./Tribe";

function canAttack(state: GameState, by: Seat, from: HexKey, to: HexKey): boolean {
  return [{}, ...CONQUEST_CHOICES.map((settlement) => ({ settlement }))].some(
    (conquest) => prepareAttack(state, { type: "attack", by, from, to, ...conquest }).ok,
  );
}

function createTilesOf(
  state: GameState,
  by: Seat,
  unit: HexKey,
  partner: HexKey,
): ReadonlyArray<CreateTiles> {
  const at = distinctValues([...hexNeighbours(unit), ...hexNeighbours(partner)]).filter(
    (place) => createHuman(state, { type: "create", by, parents: [unit, partner], at: place }).ok,
  );
  return at.length === 0 ? [] : [{ partner, at }];
}

function domesticationTilesOf(
  state: GameState,
  by: Seat,
  unit: HexKey,
  places: ReadonlyArray<HexKey>,
): ReadonlyArray<DomesticationTiles> {
  return DOMESTICATIONS.flatMap((kind) => {
    const at = places.filter(
      (place) => domesticate(state, { type: "domesticate", by, receivedAt: 0, kind, unit, at: place }).ok,
    );
    return at.length === 0 ? [] : [{ kind, at }];
  });
}

export function unitTileChoicesOf(
  state: GameState,
  tribe: Tribe,
  unit: HexKey,
  discovered: ReadonlyArray<HexKey>,
  domesticationRange: number,
): UnitTileChoices {
  const by = tribe.seat;
  const neighbours = hexNeighbours(unit);
  const partners = ownNeighboursOf(tribe, unit);
  const rebuild = tribe.lostSettlements.flatMap((level): ReadonlyArray<RebuildHelpers> => {
    const helpers = partners.filter(
      (helper) => buildSettlement(state, { type: "rebuild", by, receivedAt: 0, at: unit, helper, level }).ok,
    );
    return helpers.length === 0 ? [] : [{ level, helpers }];
  });
  return {
    unit,
    move: neighbours.filter((to) => moveUnit(state, { type: "move", by, from: unit, to }).ok),
    scout: neighbours.filter((at) => startScouting(state, { type: "start_scouting", by, unit, at }).ok),
    attack: neighbours.filter((to) => canAttack(state, by, unit, to)),
    create: partners.flatMap((partner) => createTilesOf(state, by, unit, partner)),
    buildHelpers: partners.filter(
      (helper) => buildSettlement(state, { type: "build", by, receivedAt: 0, at: unit, helper }).ok,
    ),
    upgradeHelpers: partners.filter(
      (helper) => buildSettlement(state, { type: "upgrade", by, receivedAt: 0, at: unit, helper }).ok,
    ),
    rebuild,
    domesticate: domesticationTilesOf(
      state,
      by,
      unit,
      discovered.filter((place) => hexDistance(unit, place) <= domesticationRange),
    ),
  };
}
