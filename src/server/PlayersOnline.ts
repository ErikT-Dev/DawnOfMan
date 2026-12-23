import { DurableObject } from "cloudflare:workers";
import type { AccountId } from "./AccountId";
import { findOnlinePlayer } from "./findOnlinePlayer";
import { isOpen } from "./isOpen";
import type { OpenTab } from "./OpenTab";
import { openTabOf } from "./openTabOf";
import { playersOnlineMessage } from "./playersOnlineMessage";
import { tokenFromSocketProtocols } from "./tokenFromSocketProtocols";

const POLICY_VIOLATION_CODE = 1008;

const TAB_OF_A_VISITOR: OpenTab = { token: null, player: null };

export class PlayersOnline extends DurableObject<Env> {
  private latestUpdate: Promise<void> = Promise.resolve();
  private latestList: string | null = null;

  async refreshPlayers(accounts: ReadonlyArray<AccountId>): Promise<void> {
    await this.refreshTabs((account) => accounts.includes(account));
  }

  async refreshEveryone(): Promise<void> {
    await this.refreshTabs(() => true);
  }

  override async fetch(request: Request): Promise<Response> {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected a WebSocket", { status: 400 });
    }
    const token = tokenFromSocketProtocols(request);
    const { 0: client, 1: server } = new WebSocketPair();
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(TAB_OF_A_VISITOR);
    await this.afterEarlierUpdates(async () => {
      const player = await findOnlinePlayer(this.env.DB, token);
      server.serializeAttachment(player === null ? TAB_OF_A_VISITOR : { token, player });
      this.sendListTo(server);
    });
    return new Response(null, { status: 101, webSocket: client });
  }

  override webSocketMessage(connection: WebSocket): void {
    connection.close(POLICY_VIOLATION_CODE, "no_messages_expected");
    this.sendChangedList(connection);
  }

  override webSocketClose(connection: WebSocket): void {
    connection.close();
    this.sendChangedList(connection);
  }

  override webSocketError(connection: WebSocket): void {
    this.sendChangedList(connection);
  }

  private async refreshTabs(isConcerned: (account: AccountId) => boolean): Promise<void> {
    await this.afterEarlierUpdates(async () => {
      for (const connection of this.openConnections(null)) {
        const { token, player } = openTabOf(connection);
        if (player !== null && isConcerned(player.account)) {
          const current = await findOnlinePlayer(this.env.DB, token);
          connection.serializeAttachment(
            current === null ? TAB_OF_A_VISITOR : { token, player: current },
          );
        }
      }
      this.sendChangedList(null);
    });
  }

  private async afterEarlierUpdates(update: () => Promise<void>): Promise<void> {
    const earlier = this.latestUpdate;
    const updating = (async (): Promise<void> => {
      await Promise.allSettled([earlier]);
      await update();
    })();
    this.latestUpdate = updating;
    await updating;
  }

  private openConnections(closing: WebSocket | null): ReadonlyArray<WebSocket> {
    return this.ctx
      .getWebSockets()
      .filter((connection) => connection !== closing && isOpen(connection));
  }

  private sendListTo(newcomer: WebSocket): void {
    if (!this.sendChangedList(null) && this.latestList !== null && isOpen(newcomer)) {
      newcomer.send(this.latestList);
    }
  }

  private sendChangedList(closing: WebSocket | null): boolean {
    const connections = this.openConnections(closing);
    const list = JSON.stringify(playersOnlineMessage(connections.map(openTabOf)));
    if (list === this.latestList) {
      return false;
    }
    this.latestList = list;
    for (const connection of connections) {
      connection.send(list);
    }
    return true;
  }
}
