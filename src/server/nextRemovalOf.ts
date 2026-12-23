import type { Absence } from "./Absence";
import { AWAY_IN_WAITING_ROOM_MS } from "./AWAY_IN_WAITING_ROOM_MS";
import { START_QUESTION_LASTS_MS } from "./START_QUESTION_LASTS_MS";
import type { StoredRoom } from "./StoredRoom";
import type { WaitingRoomRemoval } from "./WaitingRoomRemoval";

export function nextRemovalOf(
  { askedAt }: Pick<StoredRoom, "askedAt">,
  absences: ReadonlyArray<Absence>,
): WaitingRoomRemoval | null {
  const removals: ReadonlyArray<WaitingRoomRemoval> = [
    ...absences.map(({ account, awayAt }) => ({
      kind: "away" as const,
      at: awayAt + AWAY_IN_WAITING_ROOM_MS,
      account,
    })),
    ...(askedAt === null
      ? []
      : [{ kind: "start_not_accepted" as const, at: askedAt + START_QUESTION_LASTS_MS }]),
  ];
  return removals.reduce<WaitingRoomRemoval | null>(
    (first, removal) => (first === null || removal.at < first.at ? removal : first),
    null,
  );
}
