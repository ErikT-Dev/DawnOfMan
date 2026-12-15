import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";

export function discoverOptionsOf(
  tech: CardTech,
  gatheringOptions: ReadonlyArray<string>,
): ReadonlyArray<string> {
  return tech.effect === GATHERING_EFFECT ? gatheringOptions : choiceOptionsOf(tech.effect);
}
