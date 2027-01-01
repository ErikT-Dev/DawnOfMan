import type { ActionId } from "../shared/ActionId";
import type { GameHost } from "../shared/GameHost";
import type { GameHostEvent } from "../shared/GameHostEvent";
import type { GameIntent } from "../shared/GameIntent";
import { isNewMatch } from "../shared/isNewMatch";
import type { RematchIntent } from "../shared/RematchIntent";
import { acceptedOrderIn } from "./acceptedOrderIn";
import type { ArrivedView } from "./ArrivedView";
import { ChatStore } from "./ChatStore";
import type { GameStoreState } from "./GameStoreState";
import { rematchAfterRoom } from "./rematchAfterRoom";
import type { RematchState } from "./RematchState";

const NO_REMATCH: RematchState = { sending: null, isAsked: false, isCalledOff: false };

const INITIAL_STATE: GameStoreState = {
  view: null,
  connection: "connecting",
  pending: [],
  isViewAwaited: false,
  acceptedOrder: null,
  rejection: null,
  rematch: NO_REMATCH,
  clockOffsetMs: 0,
  matchNumber: 1,
};

function withAnswer(rematch: RematchState, answered: ActionId | null): RematchState {
  return rematch.sending === answered ? { ...rematch, sending: null } : rematch;
}

function afterMatch({
  connection,
  matchNumber,
}: GameStoreState): Pick<GameStoreState, "connection" | "matchNumber"> {
  return { connection, matchNumber: matchNumber + 1 };
}

type StoreEvent = Exclude<GameHostEvent, { readonly type: "view" }>;

function withAccepted(state: GameStoreState, accepted: ActionId): GameStoreState {
  const answered = state.pending.find(({ actionId }) => actionId === accepted);
  const shownVersion = state.view?.stateVersion ?? null;
  return {
    ...state,
    pending: state.pending.filter((pending) => pending !== answered),
    isViewAwaited:
      answered === undefined ? state.isViewAwaited : answered.stateVersion === shownVersion,
    acceptedOrder: acceptedOrderIn(state, accepted),
    rematch: withAnswer(state.rematch, accepted),
  };
}

function withEvent(state: GameStoreState, event: StoreEvent): GameStoreState {
  switch (event.type) {
    case "connection":
      return {
        ...state,
        connection: event.status,
        rematch: { ...state.rematch, sending: null },
      };
    case "accepted":
      return withAccepted(state, event.actionId);
    case "rejected": {
      const rolledBack = state.pending.find(({ actionId }) => actionId === event.actionId);
      return {
        ...state,
        pending: state.pending.filter((pending) => pending !== rolledBack),
        isViewAwaited: state.isViewAwaited || event.reason === "stale_state",
        rejection: { reason: event.reason, intent: rolledBack?.intent ?? null },
        rematch: withAnswer(state.rematch, event.actionId),
      };
    }
    case "room":
      return { ...state, rematch: rematchAfterRoom(state.rematch, event.room) };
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
  private rematchWithoutSeats: ArrivedView | null = null;

  constructor(host: GameHost, readBrowserClock: () => number = () => Date.now()) {
    this.host = host;
    this.chat = new ChatStore(host, readBrowserClock);
    host.subscribe((event) => {
      if (!this.chat.takeEvent(event)) {
        this.takeEvent(event, readBrowserClock());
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
    const stateVersion = this.state.view?.stateVersion ?? null;
    this.update({
      ...this.state,
      pending: [...this.state.pending, { actionId, intent, stateVersion }],
    });
  }

  sendRematch(intent: RematchIntent): void {
    const sending = this.host.sendRematchIntent(intent);
    this.update({
      ...this.state,
      rejection: null,
      rematch: { ...this.state.rematch, sending },
    });
  }

  dismissRejection(): void {
    this.update({ ...this.state, rejection: null });
  }

  private takeEvent(event: GameHostEvent, browserTime: number): void {
    if (event.type === "view") {
      this.takeView({ view: event.view, clockOffsetMs: event.serverTime - browserTime });
      return;
    }
    const next = withEvent(this.state, event);
    const rematch = this.rematchWithoutSeats;
    if (event.type === "connection") {
      this.rematchWithoutSeats = null;
    }
    if (event.type === "room" && event.room.state === "running" && rematch !== null) {
      this.rematchWithoutSeats = null;
      this.update({ ...INITIAL_STATE, ...rematch, ...afterMatch(next) });
      return;
    }
    this.update(next);
  }

  private takeView(arrived: ArrivedView): void {
    if (this.rematchWithoutSeats !== null || isNewMatch(this.state.view, arrived.view)) {
      this.rematchWithoutSeats = arrived;
      return;
    }
    this.update({ ...this.state, ...arrived, isViewAwaited: false, acceptedOrder: null });
  }

  private update(state: GameStoreState): void {
    this.state = state;
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}
