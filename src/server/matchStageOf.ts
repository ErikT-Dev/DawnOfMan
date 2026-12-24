import type { MatchStage } from "./MatchStage";
import type { RoomMemory } from "./RoomMemory";

export function matchStageOf(memory: RoomMemory | null): MatchStage {
  if (memory === null) {
    return "none";
  }
  return memory.room.state.winners === null ? "running" : "over";
}
