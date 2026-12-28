import { siteFailureText } from "./siteFailureText.ts";
import type { SiteRequest } from "./SiteRequest.ts";
import { switchOffByHandText } from "./switchOffByHandText.ts";

export async function switchMaintenanceOff(
  askSite: SiteRequest,
  say: (line: string) => void,
): Promise<boolean> {
  const answer = await askSite({ isUnderMaintenance: false });
  if (answer.ok && !answer.value.isUnderMaintenance) {
    say("Maintenance is off: the site is open.");
    return true;
  }
  const reason = answer.ok
    ? "the live site answers that it is still on."
    : siteFailureText(answer.error);
  say(`MAINTENANCE IS STILL ON, as far as is known: ${reason}`);
  say(switchOffByHandText());
  return false;
}
