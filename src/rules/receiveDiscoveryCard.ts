import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import { eventGainsOf } from "./eventGainsOf";
import { gainHexEffects } from "./gainHexEffects";
import type { Tribe } from "./Tribe";

export function receiveDiscoveryCard(
  tribe: Tribe,
  card: number,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  const holding = { ...tribe, cards: [...tribe.cards, { card, discovered: [], mastered: [], chosen: {} }] };
  return gainHexEffects(holding, eventGainsOf(tribe, "receive_card"), makeRoom);
}
