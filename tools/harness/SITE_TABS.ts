import type { TestHarness } from "wrangler";
import { openSiteSocket } from "./openSiteSocket.ts";
import type { SiteSocket } from "./SiteSocket.ts";

const PLAYERS_ONLINE_PATH = "/api/players-online/connect";

type SiteTab = { readonly name: string; readonly tab: number };

const openTabs = new Map<string, SiteSocket>();

function keyOf({ name, tab }: SiteTab): string {
  return JSON.stringify([name, tab]);
}

async function openVisitor(server: TestHarness, token: string | null = null): Promise<SiteSocket> {
  const socket = await openSiteSocket(server, PLAYERS_ONLINE_PATH, token);
  await socket.waitFor((messages) => messages.length > 0, "the list of players online");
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

async function open(server: TestHarness, tab: SiteTab, token: string | null): Promise<void> {
  await close(tab);
  openTabs.set(keyOf(tab), await openVisitor(server, token));
}

async function closeAll(): Promise<void> {
  const sockets = [...openTabs.values()];
  openTabs.clear();
  await Promise.all(sockets.map(closeSocket));
}

async function latestList(server: TestHarness): Promise<string> {
  const visitor = await openVisitor(server);
  const list = visitor.messages().at(-1) ?? "";
  await Promise.all(
    [...openTabs].map(async ([key, socket]) =>
      socket.waitFor((messages) => messages.at(-1) === list, `the current list in the tab ${key}`),
    ),
  );
  await closeSocket(visitor);
  return list;
}

export const SITE_TABS = { open, close, closeAll, latestList };
