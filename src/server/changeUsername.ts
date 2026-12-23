import type { ChangeUsernameIntent } from "../shared/ChangeUsernameIntent";
import type { SiteReply } from "../shared/SiteReply";
import { changeProfile } from "./changeProfile";
import { isValidUsername } from "./isValidUsername";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

export async function changeUsername(
  db: D1Database,
  account: StoredAccount,
  { username }: ChangeUsernameIntent,
): Promise<SiteReply> {
  if (!isValidUsername(username)) {
    return rejectedMessage(null, "username_invalid");
  }
  const rejection = await changeProfile(db, account.id, { kind: "username", value: username });
  return rejection === null
    ? siteViewMessage(await siteViewOf(db, { ...account, username }))
    : rejectedMessage(null, rejection);
}
