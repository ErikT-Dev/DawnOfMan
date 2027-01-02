import type { OwnPiece } from "../src/shared/OwnPiece";
import type { PlayerView } from "../src/shared/PlayerView";
import type { UnitActionType } from "../src/shared/UnitActionType";

export function unitThatCan(view: PlayerView, action: UnitActionType): OwnPiece | undefined {
  const { pieces, actionChecks } = view.own;
  const able = actionChecks.units.filter(({ actions }) =>
    actions.some((offered) => offered.action === action && offered.check.kind === "possible"),
  );
  return pieces.find(({ kind, at }) => kind === "unit" && able.some(({ unit }) => unit === at));
}
