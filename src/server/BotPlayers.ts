import { createSeededRng } from "../rules/createSeededRng";
import type { GameState } from "../rules/GameState";
import { isOutOfTime } from "../rules/isOutOfTime";
import { scaledMs } from "../rules/scaledMs";
import { BOT_ACTIONS_PER_ALARM_RUN } from "./BOT_ACTIONS_PER_ALARM_RUN";
import { BOT_PAUSE_MS } from "./BOT_PAUSE_MS";
import { botToActIn } from "./botToActIn";
import { makeBotActions } from "./makeBotActions";
import { newSeed } from "./newSeed";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

export class BotPlayers {
  private readonly random = createSeededRng(newSeed());
  private nextActionAt = 0;
  private stateWithoutAction: GameState | null = null;

  act(room: RoomMatch, now: number): ReadonlyArray<RoomMessageOutcome> {
    const actAt = this.actAt(room, now);
    if (actAt === null || actAt > now) {
      return [];
    }
    const made = makeBotActions(room, { now, random: this.random }, BOT_ACTIONS_PER_ALARM_RUN);
    this.nextActionAt = now + scaledMs(room.state, BOT_PAUSE_MS);
    this.stateWithoutAction = made.length === 0 ? room.state : null;
    return made;
  }

  actAt(room: RoomMatch, now: number): number | null {
    const bot = botToActIn(room);
    if (
      bot === null ||
      room.state === this.stateWithoutAction ||
      isOutOfTime(room.state, bot.seat, now)
    ) {
      return null;
    }
    return Math.max(this.nextActionAt, now);
  }
}
