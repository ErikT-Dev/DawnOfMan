import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { ScoutStep } from "./ScoutStep";

export function scoutIntentFor(step: ScoutStep, at: HexKey): GameIntent | null {
  if (!step.hexes.includes(at)) {
    return null;
  }
  switch (step.kind) {
    case "first_hex":
      return { type: "start_scouting", unit: step.unit, at };
    case "next_hex":
      return { type: "uncover", at };
    case "move_onto":
      return { type: "finish_scouting", moveTo: at };
  }
}
