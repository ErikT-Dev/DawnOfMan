import { randomUUID } from "node:crypto";
import { accountNamed } from "./accountNamed.ts";
import { clientMessageForStep } from "./clientMessageForStep.ts";
import { forgetConnection } from "./forgetConnection.ts";
import type { GameStep } from "./GameStep.ts";
import { latestViewIn } from "./latestViewIn.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { readSavedMatch } from "./readSavedMatch.ts";
import { replyAfter } from "./replyAfter.ts";
import type { RoomConnection } from "./RoomConnection.ts";
import type { SentStep } from "./SentStep.ts";
import { sentStepsOf } from "./sentStepsOf.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteContext } from "./SiteContext.ts";

type MatchStep = { readonly as: string; readonly tab: number; readonly step: GameStep };

type SentMatchStep = Omit<MatchStep, "step"> & { readonly step: SentStep };

type PlayerInMatch = { readonly roomId: string; readonly account: string };

async function playerInMatch(
  context: SiteContext,
  name: string,
  { code }: RoomConnection,
): Promise<PlayerInMatch> {
  const [room] = await readRoomRows(context.server, "code = ?1", code);
  const account = room?.players.find(({ username }) => username === name)?.account;
  if (room === undefined || account === undefined) {
    throw new Error(`${name} does not play in the room ${code}`);
  }
  return { roomId: room.id, account };
}

async function currentStateVersion(
  context: SiteContext,
  connection: RoomConnection,
  { roomId, account }: PlayerInMatch,
): Promise<number> {
  const { players } = await readSavedMatch(context.server, roomId);
  const stateVersion = players.find((player) => player.account === account)?.stateVersion ?? 0;
  await connection.waitFor(
    (messages) => latestViewIn(messages)?.stateVersion === stateVersion,
    "the current view of a player before their step",
  );
  return stateVersion;
}

async function isConnected(
  context: SiteContext,
  { roomId, account }: PlayerInMatch,
): Promise<boolean> {
  const env = await context.server.getWorker<SiteBindings>().getEnv();
  return (await env.ROOMS.getByName(roomId).connectedAccounts()).includes(account);
}

async function sendMatchStep(
  context: SiteContext,
  { as: name, tab, step }: SentMatchStep,
): Promise<string> {
  const account = accountNamed(context, name);
  const { connection, token } = account;
  if (connection?.tab !== tab || token === null) {
    throw new Error(`${name} has no connection to the room in tab ${String(tab)}`);
  }
  const player = await playerInMatch(context, name, connection);
  const stateVersion = await currentStateVersion(context, connection, player);
  const sentAt = connection.messages().length;
  connection.send(
    clientMessageForStep(step, {
      token,
      actionId: step.action_id ?? randomUUID(),
      stateVersion,
      pieces: latestViewIn(connection.messages())?.own.pieces ?? [],
    }),
  );
  const reply = await replyAfter(connection, sentAt, `the reply to ${step.action} of ${name}`);
  if (reply !== "accepted" && !(await isConnected(context, player))) {
    await forgetConnection(context, account, connection);
  }
  return reply;
}

export async function playMatchStep(
  context: SiteContext,
  { step, ...player }: MatchStep,
): Promise<string> {
  let reply = "accepted";
  for (const sent of sentStepsOf(step)) {
    reply = await sendMatchStep(context, { ...player, step: sent });
    if (reply !== "accepted") {
      return reply;
    }
  }
  return reply;
}
