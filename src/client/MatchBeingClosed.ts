import type { RoomLoss } from "../shared/RoomLoss";
import type { RoomView } from "../shared/RoomView";
import type { SiteView } from "../shared/SiteView";
import { farewellReason } from "./farewellReason";
import type { RoomFarewell } from "./RoomFarewell";

type SeenMatch = {
  readonly code: string;
  readonly isVoteOpen: boolean;
};

export class MatchBeingClosed {
  private seen: SeenMatch | null = null;

  see({ code, state, closeVote }: RoomView): void {
    this.seen = state === "running" ? { code, isVoteOpen: closeVote !== null } : null;
  }

  loseConnection(): void {
    this.seen = this.seen === null ? null : { ...this.seen, isVoteOpen: false };
  }

  forget(): void {
    this.seen = null;
  }

  reasonForLeaving(room: RoomView, loss: RoomLoss, isOwnStep: boolean): RoomFarewell["reason"] {
    const reason = farewellReason(room, loss, this.reason(isOwnStep));
    if (loss === "match_closed") {
      this.forget();
    }
    return reason;
  }

  private reason(isOwnStep: boolean): RoomFarewell["reason"] {
    if (this.seen?.isVoteOpen === true) {
      return "closed_by_vote";
    }
    return isOwnStep ? "closed_alone" : "match_closed";
  }

  farewellIn({ savedGames }: SiteView, isOwnStep: boolean): RoomFarewell | null {
    const code = this.seen?.code;
    return code !== undefined && savedGames.some((game) => game.code === code)
      ? { code, reason: this.reason(isOwnStep) }
      : null;
  }
}
