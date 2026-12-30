import type { ActionCheck } from "../../shared/ActionCheck";
import type { PlayerView } from "../../shared/PlayerView";
import type { RefusalReason } from "../../shared/RefusalReason";

export function withActionsRefused(view: PlayerView, reason: RefusalReason): PlayerView {
  const check: ActionCheck = { kind: "refused", reason };
  const { units, trades, ...checks } = view.own.actionChecks;
  return {
    ...view,
    own: {
      ...view.own,
      actionChecks: {
        ...checks,
        units: units.map((unit) => ({
          ...unit,
          canAct: false,
          actions: unit.actions.map((action) => ({ ...action, check })),
        })),
        exhaust: check,
        recover: check,
        endTurn: check,
        trades: trades.map((trade) => ({ ...trade, check })),
      },
    },
  };
}
