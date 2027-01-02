import type { ActionCheck } from "../../shared/ActionCheck";
import type { PlayerView } from "../../shared/PlayerView";
import type { RefusalReason } from "../../shared/RefusalReason";

export function withActionsRefused(view: PlayerView, reason: RefusalReason): PlayerView {
  const check: ActionCheck = { kind: "refused", reason };
  const checks = view.own.actionChecks;
  return {
    ...view,
    own: {
      ...view.own,
      actionChecks: {
        units: checks.units.map((unit) => ({
          ...unit,
          canAct: false,
          actions: unit.actions.map((action) => ({ ...action, check })),
        })),
        exhaust: check,
        recover: check,
        endTurn: check,
        undo: check,
        takeCards: checks.takeCards.map((card) => ({ ...card, check })),
        stealCards: checks.stealCards.map((card) => ({ ...card, check })),
        discover: check,
        master: check,
        traditions: checks.traditions.map((tradition) => ({ ...tradition, check })),
        spiritGuidances: checks.spiritGuidances.map((guidance) => ({ ...guidance, check })),
        influenceToCraft: check,
        experienceBoxes: checks.experienceBoxes.map((box) => ({ ...box, check })),
        clearMarks: check,
        trades: checks.trades.map(({ with: partner, checksByResourcesTaken }) => ({
          with: partner,
          checksByResourcesTaken: checksByResourcesTaken.map(() => check),
        })),
        abilities: checks.abilities.map((ability) => ({ ...ability, check })),
      },
    },
  };
}
