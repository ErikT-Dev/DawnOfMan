import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { refreshPlayersOnline } from "./refreshPlayersOnline";

const FREED_PLAYERS_SCHEMA = v.array(v.object({ id: ACCOUNT_ID_SCHEMA }));

export async function refreshFreedPlayers(env: Env, freed: D1Result | undefined): Promise<void> {
  const players = v.parse(FREED_PLAYERS_SCHEMA, freed?.results ?? []);
  await refreshPlayersOnline(
    env,
    players.map(({ id }) => id),
  );
}
