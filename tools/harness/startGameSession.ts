import * as v from "valibot";
import type { DriverSession } from "../../kit/tools/harness-runner/DriverSession.ts";
import type { ScenarioStep } from "../../kit/tools/harness-runner/ScenarioStep.ts";
import { stepKindOf } from "../../kit/tools/harness-runner/stepKindOf.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import { createRoomMatch } from "../../src/server/createRoomMatch.ts";
import { handleRoomMessage } from "../../src/server/handleRoomMessage.ts";
import { makeDueTimeOuts } from "../../src/server/makeDueTimeOuts.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { MapHex } from "../../src/rules/MapHex.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { RoomSeat } from "../../src/server/RoomSeat.ts";
import type { ViewDelivery } from "../../src/server/ViewDelivery.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import type { WaitingChoice } from "../../src/shared/WaitingChoice.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";
import { decksForThen } from "./decksForThen.ts";
import { clientMessageForStep } from "./clientMessageForStep.ts";
import type { GameStep } from "./GameStep.ts";
import { GIVEN_MATCH_SCHEMA } from "./GIVEN_MATCH_SCHEMA.ts";
import { hexesForThen } from "./hexesForThen.ts";
import { liveTribeViewsOf } from "./liveTribeViewsOf.ts";
import { readGameStep } from "./readGameStep.ts";
import { tribesForThen } from "./tribesForThen.ts";
import { viewsForThen } from "./viewsForThen.ts";
import { WAIT_STEP_SCHEMA } from "./WAIT_STEP_SCHEMA.ts";

const ACCOUNT_ID_SCHEMA = v.pipe(v.string(), v.brand("AccountId"));
const FORGED_TOKEN = "forged-token";
const AWAY_SCHEMA = v.optional(v.array(v.picklist(SEATS)), []);
const MS_PER_SECOND = 1000;
const SESSION_STARTED_AT = 0;

function tokenOf(seat: Seat): string {
  return `token-${String(seat)}`;
}

function isMatchUnchanged(before: RoomMatch, after: RoomMatch): boolean {
  return (
    JSON.stringify([before.state, before.players]) === JSON.stringify([after.state, after.players])
  );
}

function describeReply(reply: ServerMessage | undefined): unknown {
  return reply?.type === "rejected" ? reply.reason : reply?.type;
}

function mapHexForThen(hex: MapHex): Readonly<Record<string, unknown>> {
  return {
    at: hex.at,
    face_down: !hex.isFaceUp,
    hex: hex.hex,
    land: hex.land,
    forage: hex.forage,
    exhausted_by: hex.exhaustedBy ?? "none",
    recovered: hex.isRecovered,
  };
}

function pendingForThen(choice: WaitingChoice | null): unknown {
  return choice === null ? "none" : { kind: choice.kind, by: choice.by };
}

function stateValuesForThen(state: GameState): Readonly<Record<string, unknown>> {
  return {
    round: state.round,
    turn: state.turn,
    pending: pendingForThen(state.waitingChoice),
    deck_in_play: state.deckInPlay,
    cards_taken: state.cardsTaken,
    card_row: state.cardRow,
    discards: state.discards,
    events: state.events,
    event_deck: state.eventDeck,
    game_over: state.winners !== null,
    winners: state.winners ?? [],
  };
}

function readMatchThen(
  {
    room,
    views,
    now,
    addedLog,
    lastReply,
  }: {
    readonly room: RoomMatch;
    readonly views: ReadonlyMap<number, PlayerView>;
    readonly now: number;
    readonly addedLog: ReadonlyArray<string>;
    readonly lastReply: ServerMessage | undefined;
  },
  field: string,
  expected: unknown,
): unknown {
  switch (field) {
    case "rejected":
      return describeReply(lastReply);
    case "log":
      return addedLog;
    case "tribes":
      return tribesForThen(liveTribeViewsOf(room.state, now), expected);
    case "hexes":
      return hexesForThen(room.state.hexes, expected, mapHexForThen);
    case "view":
      return viewsForThen(views, now, expected);
    case "decks":
      return decksForThen(room.state.decks, expected);
    default: {
      const values = stateValuesForThen(room.state);
      if (!(field in values)) {
        throw new Error(`the game driver does not handle then ${field} yet`);
      }
      return values[field];
    }
  }
}

function accountOfToken(
  members: ReadonlyArray<RoomSeat>,
  token: string,
): RoomSeat["account"] | null {
  return members.find((member) => tokenOf(member.seat) === token)?.account ?? null;
}

function keepViews(views: Map<number, PlayerView>, deliveries: ReadonlyArray<ViewDelivery>): void {
  deliveries.forEach(({ seat, message }) => views.set(seat, message.view));
}

function tokenFor(step: GameStep, seat: Seat, seats: ReadonlyArray<Seat>): string {
  switch (step.token) {
    case "own":
      return tokenOf(seat);
    case "forged":
      return FORGED_TOKEN;
    case "other":
      return tokenOf(seats.find((other) => other !== seat) ?? seat);
  }
}

export function startGameSession(given: Readonly<Record<string, unknown>>): DriverSession {
  const state = createStateFromGiven(v.parse(GIVEN_MATCH_SCHEMA, given));
  const seats = state.tribes.map((tribe) => tribe.seat);
  const members = seats.map((seat) => ({
    seat,
    account: v.parse(ACCOUNT_ID_SCHEMA, `account-${String(seat)}`),
  }));
  let room: RoomMatch = { ...createRoomMatch(state, members), awaySeats: v.parse(AWAY_SCHEMA, given["away"]) };
  const views = new Map<number, PlayerView>();
  const problems: Array<string> = [];
  const addedLog: Array<string> = [];
  let lastReply: ServerMessage | undefined;
  let messagesSent = 0;
  let now = SESSION_STARTED_AT;

  function wait(step: ScenarioStep): void {
    now += v.parse(WAIT_STEP_SCHEMA, step).seconds * MS_PER_SECOND;
    makeDueTimeOuts(room, now).forEach((timeOut) => {
      room = timeOut.room;
      keepViews(views, timeOut.views);
      addedLog.push(timeOut.accepted?.action.type ?? "none");
    });
  }

  function send(step: GameStep): void {
    const seat = step.by ?? room.state.turn;
    messagesSent += 1;
    const raw = clientMessageForStep(step, {
      token: tokenFor(step, seat, seats),
      actionId: step.action_id ?? `message-${String(messagesSent)}`,
      stateVersion: views.get(seat)?.stateVersion ?? 0,
    });
    const before = room;
    const outcome = handleRoomMessage(room, raw, (token) => accountOfToken(members, token), now);
    room = outcome.room;
    lastReply = outcome.reply;
    keepViews(views, outcome.views);
    if (outcome.reply.type === "view") {
      views.set(outcome.reply.view.seat, outcome.reply.view);
    }
    if (outcome.reply.type === "rejected" && !isMatchUnchanged(before, room)) {
      problems.push(`the rejected message ${raw} changed the match`);
    }
  }

  seats.forEach((seat) => {
    send({ ...readGameStep("resync"), by: seat });
  });
  lastReply = undefined;

  return {
    runStep: (step: ScenarioStep) => {
      if (stepKindOf(step) === "wait") {
        wait(step);
      } else {
        send(readGameStep(step));
      }
    },
    readThen: (field, expected) =>
      readMatchThen({ room, views, now, addedLog, lastReply }, field, expected),
    problems: () => problems,
  };
}
