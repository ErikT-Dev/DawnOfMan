import { createMatch } from "../rules/createMatch";
import { PLAYER_COUNTS } from "../rules/PLAYER_COUNTS";
import { REAL_CLOCK_SCALE } from "../rules/REAL_CLOCK_SCALE";
import type { Seat } from "../shared/Seat";
import { SEATS } from "../shared/SEATS";
import type { AccountId } from "../shared/AccountId";
import { createRoomMatch } from "./createRoomMatch";
import type { MatchSetup } from "./MatchSetup";
import type { RoomMatch } from "./RoomMatch";

type StartedMatch = {
  readonly setup: MatchSetup;
  readonly room: RoomMatch;
};

function seatAt(index: number): Seat {
  const seat = SEATS[index];
  if (seat === undefined) {
    throw new Error(`there is no seat ${String(index + 1)}`);
  }
  return seat;
}

function accountAt(accounts: ReadonlyArray<AccountId>, joiner: number): AccountId {
  const account = accounts[joiner];
  if (account === undefined) {
    throw new Error(`there is no player ${String(joiner + 1)} in the room`);
  }
  return account;
}

export function startRoomMatch(
  accounts: ReadonlyArray<AccountId>,
  seed: number,
  startedAt: number,
  clockScale: number = REAL_CLOCK_SCALE,
): StartedMatch {
  const players = PLAYER_COUNTS.find((count) => count === accounts.length);
  if (players === undefined) {
    throw new Error(`a match cannot start with ${String(accounts.length)} players`);
  }
  const { state, turnOrder } = createMatch(players, seed, startedAt, clockScale);
  const seats = turnOrder.map((joiner, index) => ({
    seat: seatAt(index),
    account: accountAt(accounts, joiner),
  }));
  return { setup: { seats, startedAt, clockScale }, room: createRoomMatch(state, seats) };
}
