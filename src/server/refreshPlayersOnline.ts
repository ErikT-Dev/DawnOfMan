import type { AccountId } from "../shared/AccountId";
import { playersOnlineStub } from "./playersOnlineStub";

export async function refreshPlayersOnline(
  env: Env,
  accounts: ReadonlyArray<AccountId>,
): Promise<void> {
  try {
    await playersOnlineStub(env).refreshPlayers(accounts);
  } catch (error) {
    console.error("The list of players online did not refresh.", error);
  }
}
