import type { WorkerRequest } from "./WorkerRequest";

export function visitRequests(
  requests: ReadonlyArray<WorkerRequest>,
  until: number,
): ReadonlyArray<WorkerRequest> {
  return requests.filter(({ sentAt }) => sentAt <= until);
}
