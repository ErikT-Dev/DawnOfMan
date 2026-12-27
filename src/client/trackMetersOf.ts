import type { TribeView } from "../shared/TribeView";
import { ofLimit } from "./ofLimit";
import type { TrackMeter } from "./TrackMeter";

function meter(name: TrackMeter["name"], filled: number, limit: number): TrackMeter {
  return { name, value: ofLimit(filled, limit), filled, limit };
}

export function trackMetersOf(tribe: TribeView): ReadonlyArray<TrackMeter> {
  return [
    meter("Food", tribe.food, tribe.foodLimit),
    meter("Health", tribe.health, tribe.healthLimit),
  ];
}
