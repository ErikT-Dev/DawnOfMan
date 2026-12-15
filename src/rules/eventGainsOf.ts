import type { HexEffect } from "../shared/HexEffect";
import { techEffectsOf } from "./techEffectsOf";
import type { TechEvent } from "./TechEvent";
import type { Tribe } from "./Tribe";

export function eventGainsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
  event: TechEvent,
): ReadonlyArray<HexEffect> {
  return techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "event_gain" && effect.event === event ? [effect.gain] : [],
  );
}
