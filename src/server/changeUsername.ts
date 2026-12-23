import type { ChangeUsernameIntent } from "../shared/ChangeUsernameIntent";
import type { SiteReply } from "../shared/SiteReply";
import { changeProfile } from "./changeProfile";
import { isValidUsername } from "./isValidUsername";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

export async function changeUsername(
  env: Env,
  account: StoredAccount,
  { username }: ChangeUsernameIntent,
): Promise<SiteReply> {
  if (!isValidUsername(username)) {
    return rejectedMessage(null, "username_invalid");
  }
  const rejection = await changeProfile(env.DB, account.id, { kind: "username", value: username });
  if (rejection !== null) {
    return rejectedMessage(null, rejection);
  }
  await refreshPlayersOnline(env, [account.id]);
  return siteViewMessage(await siteViewOf(env.DB, { ...account, username }));
}
