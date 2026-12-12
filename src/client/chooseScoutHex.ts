import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { nextScoutStep } from "./nextScoutStep";
import type { ScoutChoice } from "./ScoutChoice";
import type { ScoutPlan } from "./ScoutPlan";

export function chooseScoutHex(view: PlayerView, plan: ScoutPlan, at: HexKey): ScoutChoice | null {
  const step = nextScoutStep(view, plan);
  if (!step.hexes.includes(at)) {
    return null;
  }
  if (step.kind === "move_onto") {
    return {
      kind: "send",
      intent: { type: "scout", unit: plan.unit, reveal: plan.reveal, moveTo: at },
    };
  }
  return { kind: "plan", plan: { ...plan, reveal: [...plan.reveal, at] } };
}
