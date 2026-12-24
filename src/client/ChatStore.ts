import type { ActionId } from "../shared/ActionId";
import type { GameHost } from "../shared/GameHost";
import type { GameHostEvent } from "../shared/GameHostEvent";
import type { ReasonCode } from "../shared/ReasonCode";
import { chatStateAfter } from "./chatStateAfter";
import type { ChatState } from "./ChatState";

const INITIAL_STATE: ChatState = {
  messages: null,
  muted: [],
  draft: "",
  sending: null,
  muting: [],
  refusal: null,
  newestArrival: null,
  readUpTo: 0,
  isConnected: false,
};

export class ChatStore {
  private readonly host: GameHost;
  private readonly readBrowserClock: () => number;
  private readonly listeners = new Set<() => void>();
  private state: ChatState = INITIAL_STATE;

  constructor(host: GameHost, readBrowserClock: () => number) {
    this.host = host;
    this.readBrowserClock = readBrowserClock;
  }

  readonly getState = (): ChatState => this.state;

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  changeDraft(draft: string): void {
    const { refusal } = this.state;
    const isStillWaiting = refusal !== null && refusal.canSendAgainAt !== null;
    this.update({ draft, refusal: isStillWaiting ? refusal : null });
  }

  sendDraft(): void {
    const { draft, sending, refusal } = this.state;
    if (sending !== null || (refusal?.canSendAgainAt ?? 0) > this.readBrowserClock()) {
      return;
    }
    if (draft.trim() === "") {
      this.update({ refusal: { reason: "message_empty", canSendAgainAt: null } });
      return;
    }
    this.update({
      sending: this.host.sendChatIntent({ type: "send_chat", text: draft }),
      refusal: null,
    });
  }

  mute(player: number): void {
    this.changeMute("mute", player);
  }

  unmute(player: number): void {
    this.changeMute("unmute", player);
  }

  markRead(): void {
    const newest = this.state.messages?.at(-1)?.id ?? 0;
    if (newest > this.state.readUpTo) {
      this.update({ readUpTo: newest });
    }
  }

  takeEvent(event: GameHostEvent): boolean {
    switch (event.type) {
      case "chat":
      case "chat_history":
      case "chat_sent":
      case "chat_refused":
        this.update(chatStateAfter(this.state, event, this.readBrowserClock()));
        return true;
      case "accepted":
        return this.takeAnswer(event.actionId, null);
      case "rejected":
        return this.takeAnswer(event.actionId, event.reason);
      case "connection":
        this.update({ isConnected: event.status === "connected" });
        return false;
      case "view":
      case "room":
      case "login_in_doubt":
        return false;
    }
  }

  private changeMute(type: "mute" | "unmute", player: number): void {
    const actionId = this.host.sendChatIntent({ type, player });
    this.update({ muting: [...this.state.muting, actionId], refusal: null });
  }

  private takeAnswer(actionId: ActionId | null, reason: ReasonCode | null): boolean {
    const { sending, muting } = this.state;
    if (actionId === null || (actionId !== sending && !muting.includes(actionId))) {
      return false;
    }
    this.update({
      sending: actionId === sending ? null : sending,
      muting: muting.filter((waiting) => waiting !== actionId),
      ...(reason === null ? {} : { refusal: { reason, canSendAgainAt: null } }),
    });
    return true;
  }

  private update(change: Partial<ChatState>): void {
    this.state = { ...this.state, ...change };
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}
