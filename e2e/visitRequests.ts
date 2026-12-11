import type { WorkerRequest } from "./WorkerRequest";

const ROOM_INTENTS = ["create_room", "join_room"];

function isWaitingRoomRefresh(request: WorkerRequest, roomIntentAt: number | undefined): boolean {
  return (
    request.kind === "open_site" && roomIntentAt !== undefined && request.sentAt > roomIntentAt
  );
}

export function visitRequests(
  requests: ReadonlyArray<WorkerRequest>,
  until: number,
): ReadonlyArray<WorkerRequest> {
  const roomIntentAt = requests.find(({ kind }) => ROOM_INTENTS.includes(kind))?.sentAt;
  return requests.filter(
    (request) => request.sentAt <= until && !isWaitingRoomRefresh(request, roomIntentAt),
  );
}
