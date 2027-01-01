import type { TribeView } from "../shared/TribeView";
import { hasOnlyLastUnit } from "./hasOnlyLastUnit";
import { isHungry } from "./isHungry";

export function mustFeedFirst(tribe: TribeView): boolean {
  return isHungry(tribe) && !hasOnlyLastUnit(tribe);
}
