import type { AccountId } from "../shared/AccountId";
import { findDeletedPlayers } from "./findDeletedPlayers";
import type { MatchStage } from "./MatchStage";

type MatchToLeave = {
  readonly stage: () => MatchStage;
  readonly stillIn: () => ReadonlyArray<AccountId>;
  readonly catchUp: (now: number) => void;
  readonly leave: (accounts: ReadonlyArray<AccountId>, now: number) => void;
  readonly moveAlarmToNextDeadline: () => Promise<void>;
};

export class DeletedPlayers {
  private haveLeft = false;

  constructor(
    private readonly env: Env,
    private readonly match: MatchToLeave,
  ) {}

  mayStillPlay(): boolean {
    return !this.haveLeft && ["running", "closed"].includes(this.match.stage());
  }

  async leave(roomId: string): Promise<void> {
    if (!this.mayStillPlay()) {
      return;
    }
    const deleted = await findDeletedPlayers(this.env.DB, roomId, this.match.stillIn());
    if (deleted.length > 0) {
      const now = Date.now();
      this.match.catchUp(now);
      this.match.leave(deleted, now);
    }
    this.haveLeft = true;
    if (deleted.length > 0 && this.match.stage() === "running") {
      await this.match.moveAlarmToNextDeadline();
    }
  }
}
