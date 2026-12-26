import type { ForagingLearning } from "../shared/ForagingLearning";
import type { ForageBonusLine } from "./ForageBonusLine";
import { hexMatchText } from "./hexMatchText";

export function foragingLearningOf({
  hexes,
  connectedTo,
  gain,
  from,
}: ForageBonusLine): ForagingLearning {
  return {
    hexes: hexMatchText(hexes),
    connectedTo: connectedTo === null ? null : hexMatchText(connectedTo),
    gain,
    from,
  };
}
