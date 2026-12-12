import { createMatch } from "../rules/createMatch";
import { createSeededRng } from "../rules/createSeededRng";
import { PLAYER_COUNTS } from "../rules/PLAYER_COUNTS";
import type { Rng } from "../rules/Rng";
import type { Seat } from "../shared/Seat";
import { SEATS } from "../shared/SEATS";
import type { AccountId } from "./AccountId";
import { createRoomMatch } from "./createRoomMatch";
import type { MatchSetup } from "./MatchSetup";
import type { RoomMatch } from "./RoomMatch";

type StartedMatch = {
  readonly setup: MatchSetup;
  readonly room: RoomMatch;
};

function inDrawnOrder(accounts: ReadonlyArray<AccountId>, rng: Rng): ReadonlyArray<AccountId> {
  return accounts.reduce<ReadonlyArray<AccountId>>((drawn, account) => {
    const place = Math.floor(rng() * (drawn.length + 1));
    return [...drawn.slice(0, place), account, ...drawn.slice(place)];
  }, []);
}

function seatAt(index: number): Seat {
  const seat = SEATS[index];
  if (seat === undefined) {
    throw new Error(`there is no seat ${String(index + 1)}`);
  }
  return seat;
}

export function startRoomMatch(accounts: ReadonlyArray<AccountId>, seed: number): StartedMatch {
  const players = PLAYER_COUNTS.find((count) => count === accounts.length);
  if (players === undefined) {
    throw new Error(`a match cannot start with ${String(accounts.length)} players`);
  }
  const seats = inDrawnOrder(accounts, createSeededRng(seed)).map((account, index) => ({
    seat: seatAt(index),
    account,
  }));
  return { setup: { seats }, room: createRoomMatch(createMatch(players), seats) };
}
