import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RoomSize } from "../shared/RoomSize";
import type { SessionToken } from "../shared/SessionToken";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteStore } from "./SiteStore";

export class RoomSteps {
  private readonly store: SiteStore;

  constructor(store: SiteStore) {
    this.store = store;
  }

  async acceptStart(): Promise<void> {
    await this.send((token) => ({
      type: "answer_start",
      protocolVersion: PROTOCOL_VERSION,
      token,
      answer: "yes",
    }));
  }

  async declineStart(code: string): Promise<void> {
    const isDeclined = await this.send((token) => ({
      type: "answer_start",
      protocolVersion: PROTOCOL_VERSION,
      token,
      answer: "no",
    }));
    if (isDeclined) {
      this.store.sayFarewell({ code, reason: "declined" });
    }
  }

  async continueGame(code: string): Promise<void> {
    await this.send((token) => ({
      type: "continue_game",
      protocolVersion: PROTOCOL_VERSION,
      token,
      code,
    }));
  }

  async leaveMatch(code: string): Promise<void> {
    await this.send((token) => ({
      type: "leave_match",
      protocolVersion: PROTOCOL_VERSION,
      token,
      code,
    }));
  }

  async callCloseVote(code: string): Promise<void> {
    await this.send((token) => ({
      type: "call_close_vote",
      protocolVersion: PROTOCOL_VERSION,
      token,
      code,
    }));
  }

  async answerCloseVote(code: string, answer: "yes" | "no"): Promise<void> {
    await this.send((token) => ({
      type: "answer_close_vote",
      protocolVersion: PROTOCOL_VERSION,
      token,
      code,
      answer,
    }));
  }

  async leave(code: string): Promise<void> {
    await this.send((token) => ({
      type: "leave_room",
      protocolVersion: PROTOCOL_VERSION,
      token,
      code,
    }));
  }

  async changeSize(code: string, size: RoomSize): Promise<void> {
    await this.send((token) => ({
      type: "set_room_size",
      protocolVersion: PROTOCOL_VERSION,
      token,
      code,
      size,
    }));
  }

  private async send(intentFor: (token: SessionToken) => SiteIntent): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const { token } = this.store.getState();
      return token === null ? null : post(intentFor(token));
    });
  }
}
