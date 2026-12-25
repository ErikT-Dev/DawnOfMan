import type { AccountId } from "../shared/AccountId";
import type { DayActions } from "./DayActions";
import { forgetAbsences } from "./forgetAbsences";
import { forgetMatch } from "./forgetMatch";
import type { MatchSetup } from "./MatchSetup";
import { newSeed } from "./newSeed";
import type { RoomMatch } from "./RoomMatch";
import { saveNewMatch } from "./saveNewMatch";
import { startRoomMatch } from "./startRoomMatch";

export function saveStartedMatch(
  storage: DurableObjectStorage,
  accounts: ReadonlyArray<AccountId>,
  clockScale: number,
  dayActions: DayActions,
): { readonly setup: MatchSetup; readonly room: RoomMatch } {
  const { sql } = storage;
  const seed = newSeed();
  const { setup, room } = startRoomMatch(accounts, seed, Date.now(), clockScale);
  const { state: game, players } = room;
  storage.transactionSync(() => {
    forgetMatch(sql);
    forgetAbsences(sql);
    saveNewMatch(sql, seed, setup, { game, players, dayActions });
  });
  return { setup, room: { ...room, dayActions } };
}
