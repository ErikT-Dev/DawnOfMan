import type { PlayerView } from "../shared/PlayerView";
import { faceDownNeighbours } from "./faceDownNeighbours";
import { hexNeighbours } from "./hexNeighbours";
import type { ScoutPlan } from "./ScoutPlan";
import type { ScoutStep } from "./ScoutStep";

export function nextScoutStep(view: PlayerView, plan: ScoutPlan): ScoutStep {
  const [first] = plan.reveal;
  if (first === undefined) {
    return { kind: "first_hex", hexes: faceDownNeighbours(view, plan.unit) };
  }
  const seconds = faceDownNeighbours(view, first, plan.reveal);
  if (plan.reveal.length === 1 && seconds.length > 0) {
    return { kind: "second_hex", hexes: seconds };
  }
  const unitNeighbours = hexNeighbours(plan.unit);
  return { kind: "move_onto", hexes: plan.reveal.filter((at) => unitNeighbours.includes(at)) };
}
