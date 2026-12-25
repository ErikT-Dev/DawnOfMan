import type { TestHarness } from "wrangler";
import type { SiteListMessage } from "../../src/shared/SiteListMessage.ts";
import { latestListIn, type SiteListOfType } from "./latestListIn.ts";
import { openSiteSocket } from "./openSiteSocket.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteSocket } from "./SiteSocket.ts";

const PLAYERS_ONLINE_PATH = "/api/players-online/connect";

type SiteTab = { readonly name: string; readonly tab: number };

type Visitor = Pick<SiteAccount, "token" | "cookie">;

const UNKNOWN_VISITOR: Visitor = { token: null, cookie: null };

const openTabs = new Map<string, SiteSocket>();

function keyOf({ name, tab }: SiteTab): string {
  return JSON.stringify([name, tab]);
}

async function openVisitor(server: TestHarness, visitor = UNKNOWN_VISITOR): Promise<SiteSocket> {
  const socket = await openSiteSocket(server, PLAYERS_ONLINE_PATH, visitor);
  await socket.waitFor((messages) => latestListIn(messages, "public_rooms") !== null, "the lists of the site");
  return socket;
}

async function closeSocket(socket: SiteSocket): Promise<void> {
  socket.close();
  await socket.closed;
}

async function close(tab: SiteTab): Promise<boolean> {
  const socket = openTabs.get(keyOf(tab));
  openTabs.delete(keyOf(tab));
  await (socket === undefined ? undefined : closeSocket(socket));
  return socket !== undefined;
}

async function open(server: TestHarness, tab: SiteTab, account: Visitor): Promise<void> {
  await close(tab);
  openTabs.set(keyOf(tab), await openVisitor(server, account));
}

async function closeAll(): Promise<void> {
  const sockets = [...openTabs.values()];
  openTabs.clear();
  await Promise.all(sockets.map(closeSocket));
}

async function latestList<T extends SiteListMessage["type"]>(
  server: TestHarness,
  type: T,
): Promise<SiteListOfType<T>> {
  const visitor = await openVisitor(server);
  const list = latestListIn(visitor.messages(), type);
  if (list === null) {
    throw new Error(`the site sent no ${type}`);
  }
  const current = JSON.stringify(list);
  await Promise.all(
    [...openTabs].map(async ([key, socket]) =>
      socket.waitFor(
        (messages) => JSON.stringify(latestListIn(messages, type)) === current,
        `the current ${type} in the tab ${key}`,
      ),
    ),
  );
  await closeSocket(visitor);
  return list;
}

export const SITE_TABS = { open, close, closeAll, latestList };
