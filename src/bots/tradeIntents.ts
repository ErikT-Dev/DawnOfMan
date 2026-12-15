import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { stepsBetween } from "./stepsBetween";

const REWARD_SHARE = 0.5;

function humanPlaces(tribe: TribeView): ReadonlyArray<HexKey> {
  return tribe.units.filter((unit) => unit.kind === "Human").map((unit) => unit.at);
}

function isNextTo(tribe: TribeView, other: TribeView): boolean {
  const others = humanPlaces(other);
  return tribe.units.some(
    (unit) => unit.kind === "Human" && others.some((at) => stepsBetween(unit.at, at) <= 1),
  );
}

function rewardsTaken(tribe: TribeView, random: () => number): ReadonlyArray<Resource> {
  return tribe.tradeResources
    .filter(() => random() < REWARD_SHARE)
    .slice(0, Math.max(0, tribe.influence));
}

export function tradeIntents(
  view: PlayerView,
  tribe: TribeView,
  random: () => number,
): ReadonlyArray<GameIntent> {
  if (!tribe.unlocked.includes("trade") || tribe.action < 1) {
    return [];
  }
  const gain = tribe.food < tribe.foodLimit ? "Food" : "Action";
  const resources = rewardsTaken(tribe, random);
  return view.tribes
    .filter((other) => other.seat !== tribe.seat && !tribe.tradedWith.includes(other.seat))
    .filter((other) => isNextTo(tribe, other))
    .map((other): GameIntent =>
      resources.length === 0
        ? { type: "trade", with: other.seat, gain }
        : { type: "trade", with: other.seat, gain, resources },
    );
}
