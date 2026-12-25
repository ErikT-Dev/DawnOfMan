import type { AccountId } from "../shared/AccountId";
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
): { readonly setup: MatchSetup; readonly room: RoomMatch } {
  const { sql } = storage;
  const seed = newSeed();
  const { setup, room } = startRoomMatch(accounts, seed, Date.now(), clockScale);
  storage.transactionSync(() => {
    forgetMatch(sql);
    forgetAbsences(sql);
    saveNewMatch(sql, seed, setup, { game: room.state, players: room.players });
  });
  return { setup, room };
}
