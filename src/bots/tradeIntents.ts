import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { stepsBetween } from "./stepsBetween";

function humanPlaces(tribe: TribeView): ReadonlyArray<HexKey> {
  return tribe.units.filter((unit) => unit.kind === "Human").map((unit) => unit.at);
}

function isNextTo(tribe: TribeView, other: TribeView): boolean {
  const others = humanPlaces(other);
  return tribe.units.some(
    (unit) => unit.kind === "Human" && others.some((at) => stepsBetween(unit.at, at) <= 1),
  );
}

export function tradeIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (!tribe.unlocked.includes("trade") || tribe.action < 1) {
    return [];
  }
  const gain = tribe.food < tribe.foodLimit ? "Food" : "Action";
  return view.tribes
    .filter((other) => other.seat !== tribe.seat && !tribe.tradedWith.includes(other.seat))
    .filter((other) => isNextTo(tribe, other))
    .map((other): GameIntent => ({ type: "trade", with: other.seat, gain }));
}
