import type { WorkerRequest } from "./WorkerRequest";

export function refreshesPerMinute(
  requests: ReadonlyArray<WorkerRequest>,
  from: number,
  until: number,
): number {
  const refreshes = requests.filter(
    ({ kind, sentAt }) => kind === "open_site" && sentAt > from && sentAt <= until,
  );
  return (refreshes.length * 60_000) / (until - from);
}
