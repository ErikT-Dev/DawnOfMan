import type { UnitKind } from "../../shared/UnitKind";
import type { UnitView } from "../../shared/UnitView";

const STANDING_NAMES = {
  Human: "human",
  Warrior: "warrior",
  Leader: "leader",
} as const satisfies Readonly<Record<UnitKind, string>>;

type StandingName = (typeof STANDING_NAMES)[UnitKind];
type UnitModelName = StandingName | `${StandingName}-tapped`;

export function unitModelNameOf({
  kind,
  isTapped,
}: Pick<UnitView, "kind" | "isTapped">): UnitModelName {
  const name = STANDING_NAMES[kind];
  return isTapped ? `${name}-tapped` : name;
}
