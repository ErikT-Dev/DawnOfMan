import { accountNamed } from "./accountNamed.ts";
import { forgetConnection } from "./forgetConnection.ts";
import { SITE_TABS } from "./SITE_TABS.ts";
import type { SiteContext } from "./SiteContext.ts";

const TAB_OF_THE_MATCH = 1;

export async function disconnectAccount(
  context: SiteContext,
  name: string,
  tab: number,
): Promise<void> {
  const account = accountNamed(context, name);
  const connection = tab === TAB_OF_THE_MATCH ? account.connection : null;
  const wasSiteOpen = await SITE_TABS.close({ name, tab });
  if (connection === null && !wasSiteOpen) {
    throw new Error(`${name} has no connection to close in tab ${String(tab)}`);
  }
  if (connection !== null) {
    connection.close();
    await forgetConnection(context, account, connection);
  }
}
