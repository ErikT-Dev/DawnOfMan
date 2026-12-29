import { PLAYER_COLOURS } from "../../../shared/PLAYER_COLOURS";
import type { Seat } from "../../../shared/Seat";
import type { UnitKind } from "../../../shared/UnitKind";
import type { UnitView } from "../../../shared/UnitView";

const STANDING_NAMES = {
  Human: "human",
  Warrior: "warrior",
  Leader: "leader",
} as const satisfies Readonly<Record<UnitKind, string>>;

export function unitPaintingNameOf(
  { kind, isTapped }: Pick<UnitView, "kind" | "isTapped">,
  seat: Seat,
): string {
  const name = STANDING_NAMES[kind];
  return `${isTapped ? `${name}-tapped` : name}-${PLAYER_COLOURS[seat]}`;
}
