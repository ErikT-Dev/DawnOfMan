import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { pickOne } from "./pickOne";

function makeRoomAnswer(tribe: TribeView, random: () => number): GameIntent {
  const held = RESOURCES.filter((resource) => tribe.resources[resource] > 0);
  const makeRoom = pickOne([...held, undefined], random);
  return makeRoom === undefined ? { type: "make_room" } : { type: "make_room", makeRoom };
}

export function answerWaitingChoice(
  view: PlayerView,
  tribe: TribeView | undefined,
  random: () => number,
): GameIntent | undefined {
  const choice = view.waitingChoice;
  if (choice === null || choice.by !== view.seat || tribe === undefined) {
    return undefined;
  }
  switch (choice.kind) {
    case "make_room":
      return makeRoomAnswer(tribe, random);
    case "lose_unit": {
      const unit = pickOne(tribe.units, random);
      return unit === undefined ? undefined : { type: "lose_unit", at: unit.at };
    }
    case "escape": {
      const path = pickOne(choice.paths, random);
      return path === undefined ? undefined : { type: "escape", path };
    }
  }
}
