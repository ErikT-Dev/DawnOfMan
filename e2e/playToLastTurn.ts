import type { APIRequestContext } from "@playwright/test";
import type { GameState } from "../src/rules/GameState";
import type { PlayerCount } from "../src/rules/PlayerCount";
import type { MatchMoment } from "./MatchMoment";
import type { Player } from "./Player";
import { playUntil } from "./playUntil";

const MORE_STEPS_THAN_A_MATCH_HAS = 20_000;

function isLastTurn({ decks, deckInPlay, tribes, turn }: GameState): boolean {
  const isLastDeckEmpty = deckInPlay === decks.length - 1 && decks[deckInPlay]?.length === 0;
  return isLastDeckEmpty && turn === tribes.at(-1)?.seat;
}

const END_OF_THE_LAST_TURN: MatchMoment<true> = {
  find: ({ before, intent }) =>
    intent.type === "end_turn" && isLastTurn(before.state) ? true : null,
  staysPossible: () => true,
  mostSteps: MORE_STEPS_THAN_A_MATCH_HAS,
};

export async function playToLastTurn(
  players: ReadonlyArray<Player> & { readonly length: PlayerCount },
  code: string,
  request: APIRequestContext,
): Promise<Player> {
  const { player } = await playUntil({ players, code, request }, END_OF_THE_LAST_TURN);
  return player;
}
