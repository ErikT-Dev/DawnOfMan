import type { GameState } from "../../src/rules/GameState";
import type { MapHex } from "../../src/rules/MapHex";
import { withPiecesNumbered } from "../../src/rules/withPiecesNumbered";
import type { MapExhibit } from "./MapExhibit";

function hexesOf(
  hexes: ReadonlyArray<MapHex>,
  exhibits: ReadonlyArray<MapExhibit>,
): ReadonlyArray<MapHex> {
  return exhibits.reduce<ReadonlyArray<MapHex>>((placed, { at, name, land, extra }) => {
    const found = hexes.find(
      (hex) =>
        hex.land === land &&
        (extra === null || hex.extra === extra) &&
        !placed.some((other) => other.hex === hex.hex),
    );
    if (found === undefined) {
      throw new Error(`the map has no tile for ${name}`);
    }
    return [...placed, { ...found, at, isFaceUp: true }];
  }, []);
}

export function matchWithExhibits(
  state: GameState,
  exhibits: ReadonlyArray<MapExhibit>,
): GameState {
  const tribes = state.tribes.map((tribe) => {
    const pieces = exhibits.filter(({ seat }) => seat === tribe.seat).map((shown) => shown.pieces);
    return {
      ...tribe,
      ...withPiecesNumbered(
        pieces.flatMap(({ units = [] }) => units),
        pieces.flatMap(({ settlements = [] }) => settlements),
      ),
      domesticated: pieces.flatMap(({ domesticated = [] }) => domesticated),
    };
  });
  return { ...state, hexes: hexesOf(state.hexes, exhibits), tribes };
}
