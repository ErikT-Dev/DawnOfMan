import { pickAtRandom } from "../../src/rules/pickAtRandom.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { intentStep } from "./intentStep.ts";
import { orderNamedWrongly } from "./orderNamedWrongly.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { StepContext } from "./StepContext.ts";

const WRONG_ORDER_SHARE = 0.25;

export function reorderStep(context: StepContext): SimulatedStep | undefined {
  const { rng } = context;
  const seat = pickAtRandom(
    context.seats.filter((held) => (context.heldViews.get(held)?.own.pieces.length ?? 0) > 1),
    rng,
  );
  if (seat === undefined) {
    return undefined;
  }
  const order = context.heldViews.get(seat)?.own.pieces.map(({ id }) => id) ?? [];
  const dragged = pickAtRandom(order.slice(1), rng) ?? 0;
  const isWrong = rng() < WRONG_ORDER_SHARE;
  return intentStep(
    context,
    {
      seat,
      token: context.tokenOf(seat),
      protocolVersion: PROTOCOL_VERSION,
      stateVersionShift: 0,
    },
    {
      type: "change_order",
      order: isWrong
        ? orderNamedWrongly(order, rng)
        : [dragged, ...order.filter((id) => id !== dragged)],
    },
    isWrong ? " (not each piece once)" : "",
  );
}
