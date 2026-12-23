import type { ChangeIconIntent } from "../shared/ChangeIconIntent";
import { hasEnoughIconContrast } from "../shared/hasEnoughIconContrast";
import { PLAYER_ICON_PICTURES } from "../shared/PLAYER_ICON_PICTURES";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { SiteReply } from "../shared/SiteReply";
import { changeProfile } from "./changeProfile";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

export async function changeIcon(
  env: Env,
  account: StoredAccount,
  { icon: { picture: wantedPicture, color, background } }: ChangeIconIntent,
): Promise<SiteReply> {
  const picture = PLAYER_ICON_PICTURES.find((known) => known === wantedPicture);
  if (picture === undefined) {
    return rejectedMessage(null, "unknown_icon");
  }
  const icon: PlayerIcon = { picture, color, background };
  if (!hasEnoughIconContrast(icon)) {
    return rejectedMessage(null, "icon_colors_too_alike");
  }
  const rejection = await changeProfile(env.DB, account.id, {
    kind: "icon",
    value: JSON.stringify(icon),
  });
  if (rejection !== null) {
    return rejectedMessage(null, rejection);
  }
  await refreshPlayersOnline(env, [account.id]);
  return siteViewMessage(await siteViewOf(env.DB, { ...account, icon }));
}
