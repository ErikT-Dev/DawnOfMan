import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { refreshPlayersOnline } from "./refreshPlayersOnline";

const FREED_PLAYERS_SCHEMA = v.array(v.object({ id: ACCOUNT_ID_SCHEMA }));

export async function refreshFreedPlayers(
  env: Env,
  ...freed: ReadonlyArray<D1Result | undefined>
): Promise<void> {
  const players = freed.flatMap((rows) => v.parse(FREED_PLAYERS_SCHEMA, rows?.results ?? []));
  await refreshPlayersOnline(env, [...new Set(players.map(({ id }) => id))]);
}
