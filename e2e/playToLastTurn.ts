import type { APIRequestContext } from "@playwright/test";
import * as v from "valibot";
import { createSeededRng } from "../src/rules/createSeededRng";
import type { GameState } from "../src/rules/GameState";
import type { PlayerCount } from "../src/rules/PlayerCount";
import { ACCOUNT_ID_SCHEMA } from "../src/server/ACCOUNT_ID_SCHEMA";
import { createRoomMatch } from "../src/server/createRoomMatch";
import type { RoomMatch } from "../src/server/RoomMatch";
import type { Seat } from "../src/shared/Seat";
import { MatchConnection } from "./MatchConnection";
import { nextBotStep } from "./nextBotStep";
import type { Player } from "./Player";
import { readRoomState } from "./readRoomState";
import { sessionTokenOf } from "./sessionTokenOf";

const BOT_SEED = 1;

type SeatedPlayer = {
  readonly player: Player;
  readonly connection: MatchConnection;
  readonly seat: Seat;
  readonly stateVersion: number;
};

function isLastTurn({ decks, deckInPlay, tribes, turn }: GameState): boolean {
  const isLastDeckEmpty = deckInPlay === decks.length - 1 && decks[deckInPlay]?.length === 0;
  return isLastDeckEmpty && turn === tribes.at(-1)?.seat;
}

async function seatPlayer(player: Player, code: string): Promise<SeatedPlayer> {
  const { page } = player;
  const connection = new MatchConnection(page.url(), code, await sessionTokenOf(page));
  const { seat, stateVersion } = await connection.firstView();
  return { player, connection, seat, stateVersion };
}

function roomMatchOf(state: GameState, seated: ReadonlyArray<SeatedPlayer>): RoomMatch {
  const seats = seated.map(({ seat, player }) => ({
    seat,
    account: v.parse(ACCOUNT_ID_SCHEMA, player.username),
  }));
  const room = createRoomMatch(state, seats);
  const players = room.players.map((player, index) => ({
    ...player,
    stateVersion: seated[index]?.stateVersion ?? player.stateVersion,
  }));
  return { ...room, players };
}

async function playBotsToLastTurn(
  start: RoomMatch,
  seated: ReadonlyArray<SeatedPlayer>,
): Promise<Player> {
  const random = createSeededRng(BOT_SEED);
  const now = Date.now();
  let room = start;
  let previous: MatchConnection | null = null;
  for (;;) {
    const step = nextBotStep(room, random, now);
    const acting = seated.find(({ seat }) => seat === step.player.seat);
    if (acting === undefined) {
      throw new Error(`nobody sits on seat ${String(step.player.seat)}`);
    }
    if (previous !== acting.connection) {
      await previous?.untilAllAccepted();
      previous = acting.connection;
    }
    if (step.intent.type === "end_turn" && isLastTurn(room.state)) {
      await acting.connection.untilAllAccepted();
      return acting.player;
    }
    acting.connection.send(step.intent, step.player.stateVersion);
    room = step.room;
  }
}

export async function playToLastTurn(
  players: ReadonlyArray<Player> & { readonly length: PlayerCount },
  code: string,
  request: APIRequestContext,
): Promise<Player> {
  const seated = await Promise.all(players.map(async (player) => seatPlayer(player, code)));
  const { state } = await readRoomState(request, code, players.length);
  const last = await playBotsToLastTurn(roomMatchOf(state, seated), seated);
  for (const { connection, player } of seated) {
    connection.close();
    await player.page.getByRole("button", { name: "Take it back" }).click();
  }
  return last;
}
