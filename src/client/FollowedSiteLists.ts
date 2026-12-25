import type { FollowSiteLists } from "../hosts/FollowSiteLists";
import type { SessionToken } from "../shared/SessionToken";
import type { SiteStoreState } from "./SiteStoreState";

type Followed = {
  readonly token: SessionToken | null;
  readonly stop: () => void;
};

type StoreToTell = {
  readonly getState: () => SiteStoreState;
  readonly update: (change: Partial<SiteStoreState>) => void;
  readonly closeForMaintenance: () => void;
};

export class FollowedSiteLists {
  private readonly followSiteLists: FollowSiteLists;
  private readonly store: StoreToTell;
  private followed: Followed | null = null;

  constructor(followSiteLists: FollowSiteLists, store: StoreToTell) {
    this.followSiteLists = followSiteLists;
    this.store = store;
  }

  followAsCurrentPlayer(): void {
    const { token, isOpening, isUnderMaintenance } = this.store.getState();
    if (isUnderMaintenance) {
      this.stop();
    } else if (!isOpening && (this.followed === null || this.followed.token !== token)) {
      this.stop();
      this.followed = { token, stop: this.follow(token) };
    }
  }

  private follow(token: SessionToken | null): () => void {
    const { getState, update, closeForMaintenance } = this.store;
    return this.followSiteLists(token, {
      onPlayers: (playersOnline) => {
        update({ playersOnline });
      },
      onPublicRooms: (publicRooms) => {
        update({ publicRooms });
      },
      onSavedGames: (savedGames) => {
        const { view } = getState();
        if (view !== null) {
          update({ view: { ...view, savedGames } });
        }
      },
      onMaintenance: closeForMaintenance,
    });
  }

  private stop(): void {
    this.followed?.stop();
    this.followed = null;
  }
}
