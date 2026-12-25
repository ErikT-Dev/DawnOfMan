import type { Seat } from "../../src/shared/Seat.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function tokenOfSeat(run: SimulationRun, seat: Seat): string {
  const account = run.memory.room.players.find((player) => player.seat === seat)?.account;
  return [...run.tokens].find(([, owner]) => owner === account)?.[0] ?? "";
}
