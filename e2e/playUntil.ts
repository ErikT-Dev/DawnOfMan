import { expect, type APIRequestContext } from "@playwright/test";
import * as v from "valibot";
import type { GameState } from "../src/rules/GameState";
import type { PlayerCount } from "../src/rules/PlayerCount";
import { ACCOUNT_ID_SCHEMA } from "../src/shared/ACCOUNT_ID_SCHEMA";
import { createRoomMatch } from "../src/server/createRoomMatch";
import type { RoomMatch } from "../src/server/RoomMatch";
import type { Seat } from "../src/shared/Seat";
import type { BotStep } from "./BotStep";
import { MatchConnection } from "./MatchConnection";
import type { MatchMoment } from "./MatchMoment";
import { planUntil } from "./planUntil";
import type { Player } from "./Player";
import { readRoomState } from "./readRoomState";
import { sessionTokenOf } from "./sessionTokenOf";

type SeatedPlayer = {
  readonly player: Player;
  readonly connection: MatchConnection;
  readonly seat: Seat;
  readonly stateVersion: number;
};

type OpenMatch = {
  readonly players: ReadonlyArray<Player> & { readonly length: PlayerCount };
  readonly code: string;
  readonly request: APIRequestContext;
};

type Reached<Found> = {
  readonly player: Player;
  readonly found: Found;
};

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

function playerToAct(seated: ReadonlyArray<SeatedPlayer>, { player }: BotStep): SeatedPlayer {
  const acting = seated.find(({ seat }) => seat === player.seat);
  if (acting === undefined) {
    throw new Error(`nobody sits on seat ${String(player.seat)}`);
  }
  return acting;
}

async function sendSteps(
  steps: ReadonlyArray<BotStep>,
  seated: ReadonlyArray<SeatedPlayer>,
): Promise<void> {
  let previous: MatchConnection | null = null;
  for (const step of steps) {
    const { connection } = playerToAct(seated, step);
    if (previous !== connection) {
      await previous?.untilAllAccepted();
      previous = connection;
    }
    connection.send(step.intent, step.player.stateVersion);
  }
  await previous?.untilAllAccepted();
}

export async function playUntil<Found>(
  { players, code, request }: OpenMatch,
  moment: MatchMoment<Found>,
): Promise<Reached<Found>> {
  const seated = await Promise.all(players.map(async (player) => seatPlayer(player, code)));
  const { state } = await readRoomState(request, code, players.length);
  const { steps, last, found } = planUntil(roomMatchOf(state, seated), moment);
  await sendSteps(steps, seated);
  for (const { connection, player } of seated) {
    connection.close();
    await player.page.getByRole("button", { name: "Take it back" }).click();
  }
  const { player } = playerToAct(seated, last);
  await expect(player.page.getByText("Your turn", { exact: true })).toBeVisible();
  return { player, found };
}
