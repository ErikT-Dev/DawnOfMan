import type { GameAction } from "../../src/rules/GameAction.ts";
import type { SharedView } from "../../src/rules/SharedView.ts";
import { sharedViewOf } from "../../src/rules/sharedViewOf.ts";
import { viewFor } from "../../src/rules/viewFor.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import { findScoringProblems } from "./findScoringProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { isSameData } from "./isSameData.ts";

function withoutHexes(shared: SharedView): SharedView {
  return { ...shared, hexes: [] };
}

function isPlainlyChanged({ state: before }: RoomMatch, { state: after }: RoomMatch): boolean {
  return (
    before.turn !== after.turn ||
    before.tribes.some((tribe, index) => {
      const later = after.tribes[index];
      return (
        later?.seat === tribe.seat && (later.action !== tribe.action || later.food !== tribe.food)
      );
    })
  );
}

function versionsWithoutChange(
  before: RoomMatch,
  after: RoomMatch,
): ReadonlyArray<InvariantFinding> {
  const moved = after.players.filter(
    ({ seat, stateVersion }) =>
      before.players.find((player) => player.seat === seat)?.stateVersion !== stateVersion,
  );
  if (moved.length === 0 || isPlainlyChanged(before, after)) {
    return [];
  }
  const sharedBefore = sharedViewOf(before.state);
  const sharedAfter = sharedViewOf(after.state);
  if (!isSameData(withoutHexes(sharedBefore), withoutHexes(sharedAfter))) {
    return [];
  }
  return moved.flatMap(({ seat, stateVersion }) => {
    const earlier = before.players.find((player) => player.seat === seat)?.stateVersion;
    const isSeenChange = !isSameData(
      viewFor(before.state, seat, 0, sharedBefore),
      viewFor(after.state, seat, 0, sharedAfter),
    );
    return isSeenChange
      ? []
      : [
          {
            id: "state-version-moves-only-when-seen",
            problem: `seat ${String(seat)}'s state version moved from ${String(earlier)} to ${String(stateVersion)} without a change to its view`,
          },
        ];
  });
}

function versionsOf(room: RoomMatch): ReadonlyArray<number> {
  return room.players.map(({ stateVersion }) => stateVersion);
}

function changesByRejectedStep(
  before: RoomMatch,
  after: RoomMatch,
): ReadonlyArray<InvariantFinding> {
  const isUnchanged =
    isSameData(before.state, after.state) && isSameData(versionsOf(before), versionsOf(after));
  return isUnchanged
    ? []
    : [
        {
          id: "rejected-steps-change-nothing",
          problem: "a step that was not accepted changed the match",
        },
      ];
}

function hexesTurnedFaceDown(before: RoomMatch, after: RoomMatch): ReadonlyArray<InvariantFinding> {
  return before.state.hexes
    .filter(({ isFaceUp }) => isFaceUp)
    .filter(({ at }) => !after.state.hexes.some((hex) => hex.at === at && hex.isFaceUp))
    .map(({ at }) => ({
      id: "face-up-stays-face-up",
      problem: `the face-up hex ${at} turned face down`,
    }));
}

export function findStepProblems(
  before: RoomMatch,
  after: RoomMatch,
  accepted: GameAction["type"] | null,
): ReadonlyArray<InvariantFinding> {
  return [
    ...versionsWithoutChange(before, after),
    ...hexesTurnedFaceDown(before, after),
    ...findScoringProblems(before.state, after.state, accepted),
    ...(accepted !== null ? [] : changesByRejectedStep(before, after)),
  ];
}
