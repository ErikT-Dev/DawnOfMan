import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { accountNamed } from "./accountNamed.ts";
import { latestViewIn } from "./latestViewIn.ts";
import type { RoomConnection } from "./RoomConnection.ts";
import type { SiteContext } from "./SiteContext.ts";

function connectionOf(context: SiteContext, name: string): RoomConnection {
  const { connection } = accountNamed(context, name);
  if (connection === null) {
    throw new Error(`${name} has no connection to the match`);
  }
  return connection;
}

export async function playUntilTurn(
  context: SiteContext,
  players: ReadonlyArray<string>,
  turn: number,
): Promise<void> {
  const connections = players.map((name) => ({ name, connection: connectionOf(context, name) }));
  for (const endTurnNumber of SEATS) {
    const seated = connections.map((player) => ({
      ...player,
      view: latestViewIn(player.connection.messages()),
    }));
    const current = seated[0]?.view?.turn;
    if (current === turn) {
      return;
    }
    const mover = seated.find(({ view }) => view?.seat === current);
    mover?.connection.send(
      JSON.stringify({
        type: "end_turn",
        protocolVersion: PROTOCOL_VERSION,
        token: accountNamed(context, mover.name).token,
        actionId: `given-end-turn-${String(endTurnNumber)}`,
        stateVersion: mover.view?.stateVersion,
      }),
    );
    await Promise.all(
      connections.map(async ({ connection }) =>
        connection.waitFor(
          (messages) => latestViewIn(messages)?.turn !== current,
          "the turn to pass in the given match",
        ),
      ),
    );
  }
  throw new Error(`the given match never reached turn ${String(turn)}`);
}
