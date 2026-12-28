import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { paidCostOf } from "./paidCostOf.ts";

const LEAST_HEALTH_AFTER_PAYING = 1;

export function findPaymentProblems(
  before: GameState,
  after: GameState,
  action: GameAction,
): ReadonlyArray<InvariantFinding> {
  const paid = paidCostOf(before, action);
  const payerAfter = after.tribes.find(({ seat }) => seat === paid?.payer.seat);
  if (paid === null || payerAfter === undefined) {
    return [];
  }
  const { payer, healthPrice, missingFood } = paid;
  const healthPaid = payer.health - payerAfter.health;
  const problems = [
    ...(healthPaid > 0 && payerAfter.health < LEAST_HEALTH_AFTER_PAYING
      ? [`has ${String(payerAfter.health)} Health after paying`]
      : []),
    ...(healthPaid > healthPrice + missingFood
      ? [`paid ${String(healthPaid - healthPrice)} Health for ${String(missingFood)} missing Food`]
      : []),
  ];
  return problems.map((problem) => ({
    id: "payments-leave-health",
    problem: `seat ${String(payer.seat)} ${problem} (${action.type})`,
  }));
}
