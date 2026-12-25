import * as v from "valibot";
import type { FollowSiteLists } from "../../hosts/FollowSiteLists";
import type { SiteListListeners } from "../../hosts/SiteListListeners";
import type { SitePost } from "../../hosts/SitePost";
import type { OnlinePlayerView } from "../../shared/OnlinePlayerView";
import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import type { PublicRoomView } from "../../shared/PublicRoomView";
import type { ReasonCode } from "../../shared/ReasonCode";
import { SESSION_TOKEN_ENTRY } from "../../shared/SESSION_TOKEN_ENTRY";
import type { SavedGameView } from "../../shared/SavedGameView";
import type { SessionToken } from "../../shared/SessionToken";
import type { SiteIntent } from "../../shared/SiteIntent";
import type { SiteView } from "../../shared/SiteView";
import type { HumanCheckAnswer } from "../HumanCheckAnswer";
import type { SiteAnswer } from "../SiteAnswer";
import type { SessionTokenStore } from "../SessionTokenStore";

export const ANN_TOKEN = v.parse(SESSION_TOKEN_ENTRY, "token-of-ann");

export const NEW_TOKEN = v.parse(SESSION_TOKEN_ENTRY, "token-of-a-new-login");

export class FakeSite {
  readonly intents: Array<SiteIntent> = [];
  readonly followedAs: Array<SessionToken | null> = [];
  savedToken: SessionToken | null;
  humanCheckAnswer: HumanCheckAnswer | null = null;
  private humanChecks = 0;
  private followers: ReadonlyArray<SiteListListeners> = [];
  private answer: (intent: SiteIntent) => SiteAnswer;

  constructor(savedToken: SessionToken | null, answer: (intent: SiteIntent) => SiteAnswer) {
    this.savedToken = savedToken;
    this.answer = answer;
  }

  static view(view: SiteView): SiteAnswer {
    return { ok: true, value: { type: "site_view", protocolVersion: PROTOCOL_VERSION, view } };
  }

  static visitor(suggestedUsername: string): SiteAnswer {
    return {
      ok: true,
      value: { type: "visitor_view", protocolVersion: PROTOCOL_VERSION, suggestedUsername },
    };
  }

  static guestMade(view: SiteView): SiteAnswer {
    return {
      ok: true,
      value: { type: "guest_made", protocolVersion: PROTOCOL_VERSION, token: ANN_TOKEN, view },
    };
  }

  static loggedIn(view: SiteView): SiteAnswer {
    return {
      ok: true,
      value: { type: "logged_in", protocolVersion: PROTOCOL_VERSION, token: NEW_TOKEN, view },
    };
  }

  static answered(type: "email_confirmed" | "reset_requested" | "logged_out"): SiteAnswer {
    return { ok: true, value: { type, protocolVersion: PROTOCOL_VERSION } };
  }

  static rejected(reason: ReasonCode): SiteAnswer {
    return {
      ok: true,
      value: { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId: null, reason },
    };
  }

  answerWith(answer: (intent: SiteIntent) => SiteAnswer): void {
    this.answer = answer;
  }

  readonly post: SitePost = async (intent) => {
    this.intents.push(intent);
    return Promise.resolve(this.answer(intent));
  };

  readonly askHumanCheck = async (): Promise<HumanCheckAnswer> => {
    this.humanChecks += 1;
    return Promise.resolve(
      this.humanCheckAnswer ?? { kind: "passed", token: `human-${String(this.humanChecks)}` },
    );
  };

  readonly followSiteLists: FollowSiteLists = (token, listeners) => {
    this.followedAs.push(token);
    this.followers = [...this.followers, listeners];
    return () => {
      this.followers = this.followers.filter((follower) => follower !== listeners);
    };
  };

  readonly tokens: SessionTokenStore = {
    read: () => this.savedToken,
    save: (token) => {
      this.savedToken = token;
    },
    forget: () => {
      this.savedToken = null;
    },
  };

  sendPlayersOnline(players: ReadonlyArray<OnlinePlayerView>): void {
    for (const follower of this.followers) {
      follower.onPlayers(players);
    }
  }

  sendPublicRooms(rooms: ReadonlyArray<PublicRoomView>): void {
    for (const follower of this.followers) {
      follower.onPublicRooms(rooms);
    }
  }

  sendSavedGames(games: ReadonlyArray<SavedGameView>): void {
    for (const follower of this.followers) {
      follower.onSavedGames(games);
    }
  }

  startMaintenance(): void {
    this.answerWith(() => FakeSite.rejected("maintenance"));
    for (const follower of this.followers) {
      follower.onMaintenance();
    }
  }

  followerCount(): number {
    return this.followers.length;
  }

  intentTypes(): ReadonlyArray<string> {
    return this.intents.map(({ type }) => type);
  }
}
