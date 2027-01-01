import * as v from "valibot";
import type { DriverSession } from "../../kit/tools/harness-runner/DriverSession.ts";
import type { ScenarioStep } from "../../kit/tools/harness-runner/ScenarioStep.ts";
import { stepKindOf } from "../../kit/tools/harness-runner/stepKindOf.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { createRoomMatch } from "../../src/server/createRoomMatch.ts";
import { handleRoomMessage } from "../../src/server/handleRoomMessage.ts";
import { makeDueTimeOuts } from "../../src/server/makeDueTimeOuts.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { RoomSeat } from "../../src/server/RoomSeat.ts";
import type { ViewDelivery } from "../../src/server/ViewDelivery.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";
import { clientMessageForStep } from "./clientMessageForStep.ts";
import { GIVEN_LEFT_SCHEMA } from "./GIVEN_LEFT_SCHEMA.ts";
import { GIVEN_MATCH_SCHEMA } from "./GIVEN_MATCH_SCHEMA.ts";
import { matchValueForThen } from "./matchValueForThen.ts";
import { readGameStep } from "./readGameStep.ts";
import type { SentStep } from "./SentStep.ts";
import { sentStepsOf } from "./sentStepsOf.ts";
import { viewsForThen } from "./viewsForThen.ts";
import { WAIT_STEP_SCHEMA } from "./WAIT_STEP_SCHEMA.ts";
import { withPlayersGone } from "./withPlayersGone.ts";

const ACCOUNT_ID_SCHEMA = v.pipe(v.string(), v.brand("AccountId"));
const FORGED_TOKEN = "forged-token";
const AWAY_SCHEMA = v.optional(v.array(v.picklist(SEATS)), []);
const MS_PER_SECOND = 1000;
const SESSION_STARTED_AT = 0;

function tokenOf(seat: Seat): string {
  return `token-${String(seat)}`;
}

function memberOn(seat: Seat): RoomSeat {
  return { seat, account: v.parse(ACCOUNT_ID_SCHEMA, `account-${String(seat)}`) };
}

function isMatchUnchanged(before: RoomMatch, after: RoomMatch): boolean {
  return (
    JSON.stringify([before.state, before.players]) === JSON.stringify([after.state, after.players])
  );
}

function describeReply(reply: ServerMessage | undefined): unknown {
  return reply?.type === "rejected" ? reply.reason : reply?.type;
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
    case "view":
      return viewsForThen(views, now, expected);
    default:
      return matchValueForThen(room.state, now, field, expected);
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

function tokenFor(step: SentStep, seat: Seat, seats: ReadonlyArray<Seat>): string {
  switch (step.token) {
    case "own":
      return tokenOf(seat);
    case "forged":
      return FORGED_TOKEN;
    case "other":
      return tokenOf(seats.find((other) => other !== seat) ?? seat);
  }
}

function givenStateOf(given: Readonly<Record<string, unknown>>): GameState {
  return withPlayersGone(
    createStateFromGiven(v.parse(GIVEN_MATCH_SCHEMA, given)),
    v.parse(GIVEN_LEFT_SCHEMA, given).left,
    SESSION_STARTED_AT,
  );
}

export function startGameSession(given: Readonly<Record<string, unknown>>): DriverSession {
  const state = givenStateOf(given);
  const seats = state.tribes.map((tribe) => tribe.seat);
  const members = seats.map(memberOn);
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

  function isSentAndAccepted(step: SentStep): boolean {
    const seat = step.by ?? room.state.turn;
    messagesSent += 1;
    const raw = clientMessageForStep(step, {
      token: tokenFor(step, seat, seats),
      actionId: step.action_id ?? `message-${String(messagesSent)}`,
      stateVersion: views.get(seat)?.stateVersion ?? 0,
      pieces: views.get(seat)?.own.pieces ?? [],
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
    return outcome.reply.type !== "rejected";
  }

  seats.forEach((seat) => {
    sentStepsOf({ ...readGameStep("resync"), by: seat }).every(isSentAndAccepted);
  });
  lastReply = undefined;

  return {
    runStep: (step: ScenarioStep) => {
      if (stepKindOf(step) === "wait") {
        wait(step);
      } else {
        sentStepsOf(readGameStep(step)).every(isSentAndAccepted);
      }
    },
    readThen: (field, expected) =>
      readMatchThen({ room, views, now, addedLog, lastReply }, field, expected),
    problems: () => problems,
  };
}
