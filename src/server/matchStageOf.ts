import type { MatchStage } from "./MatchStage";
import type { RoomMemory } from "./RoomMemory";

export function matchStageOf(memory: RoomMemory | null): MatchStage {
  if (memory === null) {
    return "none";
  }
  const { winners, closedAt } = memory.room.state;
  if (winners !== null) {
    return "over";
  }
  return closedAt === null ? "running" : "closed";
}
