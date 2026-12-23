import type { PlayersOnline } from "./PlayersOnline";

const NAME_OF_THE_ONE_LIST = "site";

export function playersOnlineStub(env: Env): DurableObjectStub<PlayersOnline> {
  return env.PLAYERS_ONLINE.getByName(NAME_OF_THE_ONE_LIST);
}
