import { accountsIn } from "./accountsIn";
import { isContinuing } from "./isContinuing";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import type { SettledRoom } from "./SettledRoom";

export class SavedGameNews {
  private latestWaiting: string | null = null;

  constructor(private readonly env: Env) {}

  async tell({ room, hasMatchClosed }: SettledRoom): Promise<void> {
    if (room === null || (room.state !== "saved" && !isContinuing(room))) {
      return;
    }
    const waiting = JSON.stringify(accountsIn(room));
    const isNews = !hasMatchClosed && waiting !== this.latestWaiting;
    this.latestWaiting = waiting;
    if (isNews) {
      await refreshPlayersOnline(this.env, accountsIn({ players: room.matchPlayers ?? [] }));
    }
  }
}
