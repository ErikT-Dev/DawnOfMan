import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteView } from "../shared/SiteView";
import type { SiteViewMessage } from "../shared/SiteViewMessage";

export function siteViewMessage(view: SiteView): SiteViewMessage {
  return { type: "site_view", protocolVersion: PROTOCOL_VERSION, view };
}
