import type { GameHost } from "../shared/GameHost";
import type { GameHostEvent } from "../shared/GameHostEvent";
import type { GameIntent } from "../shared/GameIntent";
import { isNewMatch } from "../shared/isNewMatch";
import type { PlayerView } from "../shared/PlayerView";
import { ChatStore } from "./ChatStore";
import type { GameStoreState } from "./GameStoreState";

const INITIAL_STATE: GameStoreState = {
  view: null,
  connection: "connecting",
  pending: [],
  rejection: null,
  clockOffsetMs: 0,
  matchNumber: 1,
};

function beforeView(state: GameStoreState, view: PlayerView): GameStoreState {
  return isNewMatch(state.view, view)
    ? { ...state, pending: [], rejection: null, matchNumber: state.matchNumber + 1 }
    : state;
}

function withEvent(
  state: GameStoreState,
  event: GameHostEvent,
  browserTime: number,
): GameStoreState {
  switch (event.type) {
    case "view":
      return {
        ...beforeView(state, event.view),
        view: event.view,
        clockOffsetMs: event.serverTime - browserTime,
      };
    case "connection":
      return { ...state, connection: event.status };
    case "accepted":
      return {
        ...state,
        pending: state.pending.filter(({ actionId }) => actionId !== event.actionId),
      };
    case "rejected": {
      const rolledBack = state.pending.find(({ actionId }) => actionId === event.actionId);
      return {
        ...state,
        pending: state.pending.filter((pending) => pending !== rolledBack),
        rejection: { reason: event.reason, intent: rolledBack?.intent ?? null },
      };
    }
    case "room":
    case "chat":
    case "chat_history":
    case "chat_sent":
    case "chat_refused":
    case "login_in_doubt":
      return state;
    default: {
      const unhandled: never = event;
      throw new Error(`Unhandled game host event ${JSON.stringify(unhandled)}`);
    }
  }
}

export class GameStore {
  readonly chat: ChatStore;
  private readonly host: GameHost;
  private readonly listeners = new Set<() => void>();
  private state: GameStoreState = INITIAL_STATE;

  constructor(host: GameHost, readBrowserClock: () => number = () => Date.now()) {
    this.host = host;
    this.chat = new ChatStore(host, readBrowserClock);
    host.subscribe((event) => {
      if (!this.chat.takeEvent(event)) {
        this.update(withEvent(this.state, event, readBrowserClock()));
      }
    });
  }

  readonly getState = (): GameStoreState => this.state;

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  sendIntent(intent: GameIntent): void {
    const actionId = this.host.sendIntent(intent);
    this.update({ ...this.state, pending: [...this.state.pending, { actionId, intent }] });
  }

  dismissRejection(): void {
    this.update({ ...this.state, rejection: null });
  }

  private update(state: GameStoreState): void {
    this.state = state;
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}
