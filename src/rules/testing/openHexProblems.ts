import { HARD_TO_CROSS_EXTRAS } from "../../shared/HARD_TO_CROSS_EXTRAS";
import type { HexKey } from "../../shared/HexKey";
import { eventSpotOf } from "../eventSpotOf";
import type { GameState } from "../GameState";
import { hexNeighbours } from "../hexNeighbours";
import { LANDS_NO_UNIT_ENTERS } from "../LANDS_NO_UNIT_ENTERS";

function couldBeOpened(state: GameState, from: HexKey): ReadonlyArray<HexKey> {
  const around = hexNeighbours(from);
  const usable = state.hexes.filter(
    (hex) => around.includes(hex.at) && !LANDS_NO_UNIT_ENTERS.includes(hex.land),
  );
  const standingOn = state.hexes.find((hex) => hex.at === from);
  const isStartHardToCross =
    standingOn !== undefined && HARD_TO_CROSS_EXTRAS.includes(standingOn.extra);
  const enterable = usable.filter(
    (hex) =>
      eventSpotOf(state.events, hex) !== "Inhospitable" &&
      !(isStartHardToCross && HARD_TO_CROSS_EXTRAS.includes(hex.extra)),
  );
  return (enterable.length > 0 ? enterable : usable).map((hex) => hex.at);
}

export function openHexProblems(state: GameState): ReadonlyArray<string> {
  const units = state.tribes.flatMap((tribe) => tribe.units.map((unit) => unit.at));
  const faceUp = state.hexes.filter((hex) => hex.isFaceUp).map((hex) => hex.at);
  const opened = faceUp.filter((at) => !units.includes(at));
  return [
    units.every((at) => faceUp.includes(at)) ? "" : "a start hex is face down",
    opened.length === units.length ? "" : `${String(opened.length)} more hexes face up`,
    ...units.map((from) => {
      const openedNextToUnit = opened.filter((at) => hexNeighbours(from).includes(at));
      const allowed = couldBeOpened(state, from);
      return openedNextToUnit.length === 1 && openedNextToUnit.every((at) => allowed.includes(at))
        ? ""
        : `${openedNextToUnit.join(" ")} opened next to ${from}`;
    }),
  ].filter((problem) => problem !== "");
}
