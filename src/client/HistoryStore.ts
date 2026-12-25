import type { OpenHistoryIntent } from "../shared/OpenHistoryIntent";
import type { OpenRecordIntent } from "../shared/OpenRecordIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { HistoryPage } from "./HistoryPage";
import type { HistoryStoreState } from "./HistoryStoreState";
import type { SiteAnswer } from "./SiteAnswer";
import type { SiteStore } from "./SiteStore";

export class HistoryStore {
  private readonly site: SiteStore;
  private readonly listeners = new Set<() => void>();
  private state: HistoryStoreState = {
    history: null,
    record: null,
    problem: null,
    isReading: false,
  };
  private readsStarted = 0;

  constructor(site: SiteStore) {
    this.site = site;
  }

  readonly getState = (): HistoryStoreState => this.state;

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  readonly open = async (page: HistoryPage): Promise<void> => {
    this.readsStarted += 1;
    this.update({ record: null, problem: null, isReading: false });
    if (page.kind === "match_record") {
      await this.read({
        type: "open_record",
        protocolVersion: PROTOCOL_VERSION,
        recordId: page.recordId,
      });
      return;
    }
    if (this.state.history?.player.account !== page.player) {
      this.update({ history: null });
      await this.read({
        type: "open_history",
        protocolVersion: PROTOCOL_VERSION,
        player: page.player,
        after: null,
      });
    }
  };

  readonly showMore = async (): Promise<void> => {
    const { history, isReading } = this.state;
    if (history !== null && history.moreAfter !== null && !isReading) {
      await this.read({
        type: "open_history",
        protocolVersion: PROTOCOL_VERSION,
        player: history.player.account,
        after: history.moreAfter,
      });
    }
  };

  private async read(intent: OpenHistoryIntent | OpenRecordIntent): Promise<void> {
    this.readsStarted += 1;
    const readNumber = this.readsStarted;
    this.update({ problem: null, isReading: true });
    const answer = await this.site.read(intent);
    if (readNumber === this.readsStarted) {
      this.update({ ...this.changeAfter(answer), isReading: false });
    }
  }

  private changeAfter(answer: SiteAnswer): Partial<HistoryStoreState> {
    if (!answer.ok) {
      return { problem: answer.error };
    }
    const reply = answer.value;
    if (reply.type === "match_history") {
      const earlier = this.state.history?.entries ?? [];
      return { history: { ...reply.history, entries: [...earlier, ...reply.history.entries] } };
    }
    if (reply.type === "match_record") {
      return { record: reply.record };
    }
    return reply.type === "rejected" ? { problem: reply.reason } : {};
  }

  private update(change: Partial<HistoryStoreState>): void {
    this.state = { ...this.state, ...change };
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}
