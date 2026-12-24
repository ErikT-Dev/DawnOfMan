import type { WorkerRequest } from "./WorkerRequest";

export function waitingRequestsPerMinute(
  requests: ReadonlyArray<WorkerRequest>,
  until: number,
): number {
  const connection = requests.findIndex(({ kind }) => kind === "connect_to_room");
  const connectedAt = requests[connection]?.sentAt;
  if (connectedAt === undefined || connectedAt >= until) {
    throw new Error("The waiting room opened no connection to the room.");
  }
  const whileWaiting = requests.slice(connection + 1).filter(({ sentAt }) => sentAt <= until);
  return (whileWaiting.length * 60_000) / (until - connectedAt);
}
