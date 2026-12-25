import { DurableObject } from "cloudflare:workers";
import type { AccountId } from "../shared/AccountId";
import { findOnlinePlayer } from "./findOnlinePlayer";
import { isOpen } from "./isOpen";
import { LatestMessage } from "./LatestMessage";
import type { OpenTab } from "./OpenTab";
import { openTabOf } from "./openTabOf";
import { playersOnlineMessage } from "./playersOnlineMessage";
import { publicRoomsMessage } from "./publicRoomsMessage";
import { sendSavedGames } from "./sendSavedGames";
import { tokenFromSocketProtocols } from "./tokenFromSocketProtocols";
import { UpdateQueue } from "./UpdateQueue";

const POLICY_VIOLATION_CODE = 1008;

const TAB_OF_A_VISITOR: OpenTab = { token: null, player: null };

export class PlayersOnline extends DurableObject<Env> {
  private readonly updates = new UpdateQueue();
  private readonly playersOnline = new LatestMessage();
  private readonly publicRooms = new LatestMessage();

  async refreshPlayers(accounts: ReadonlyArray<AccountId>): Promise<void> {
    await this.refreshTabs((account) => accounts.includes(account));
    await this.updates.afterEarlier(async () => {
      for (const account of accounts) {
        await sendSavedGames(this.env.DB, account, this.tabsOf(account));
      }
    });
  }

  async refreshEveryone(): Promise<void> {
    await this.refreshTabs(() => true);
  }

  async refreshPublicRooms(): Promise<void> {
    await this.updates.afterEarlier(async () => this.sendPublicRooms());
  }

  override async fetch(request: Request): Promise<Response> {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected a WebSocket", { status: 400 });
    }
    const token = tokenFromSocketProtocols(request);
    const { 0: client, 1: server } = new WebSocketPair();
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(TAB_OF_A_VISITOR);
    await this.updates.afterEarlier(async () => {
      const player = await findOnlinePlayer(this.env.DB, token);
      server.serializeAttachment(player === null ? TAB_OF_A_VISITOR : { token, player });
      this.sendListTo(server);
      if (player !== null) {
        await sendSavedGames(this.env.DB, player.account, [server]);
      }
      await this.sendPublicRoomsTo(server);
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
    await this.updates.afterEarlier(async () => {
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

  private openConnections(closing: WebSocket | null): ReadonlyArray<WebSocket> {
    return this.ctx
      .getWebSockets()
      .filter((connection) => connection !== closing && isOpen(connection));
  }

  private tabsOf(account: AccountId): ReadonlyArray<WebSocket> {
    return this.openConnections(null).filter(
      (connection) => openTabOf(connection).player?.account === account,
    );
  }

  private sendListTo(newcomer: WebSocket): void {
    if (!this.sendChangedList(null)) {
      this.playersOnline.sendAgainTo(newcomer);
    }
  }

  private sendChangedList(closing: WebSocket | null): boolean {
    const connections = this.openConnections(closing);
    return this.playersOnline.sendIfChanged(
      playersOnlineMessage(connections.map(openTabOf)),
      connections,
    );
  }

  private async sendPublicRoomsTo(newcomer: WebSocket): Promise<void> {
    if (this.publicRooms.isKnown()) {
      this.publicRooms.sendAgainTo(newcomer);
    } else {
      await this.sendPublicRooms();
    }
  }

  private async sendPublicRooms(): Promise<void> {
    if (this.openConnections(null).length === 0) {
      this.publicRooms.forget();
      return;
    }
    try {
      const message = await publicRoomsMessage(this.env.DB);
      this.publicRooms.sendIfChanged(message, this.openConnections(null));
    } catch (error) {
      this.publicRooms.forget();
      console.error("The public rooms could not be read.", error);
    }
  }
}
