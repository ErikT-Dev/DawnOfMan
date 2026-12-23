import * as v from "valibot";
import type { FollowPlayersOnline } from "../../hosts/FollowPlayersOnline";
import type { SiteFailure } from "../../hosts/SiteFailure";
import type { SitePost } from "../../hosts/SitePost";
import type { OnlinePlayerView } from "../../shared/OnlinePlayerView";
import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../../shared/ReasonCode";
import type { Result } from "../../shared/Result";
import { SESSION_TOKEN_ENTRY } from "../../shared/SESSION_TOKEN_ENTRY";
import type { SessionToken } from "../../shared/SessionToken";
import type { SiteIntent } from "../../shared/SiteIntent";
import type { SiteReply } from "../../shared/SiteReply";
import type { SiteView } from "../../shared/SiteView";
import type { HumanCheckAnswer } from "../HumanCheckAnswer";
import type { SessionTokenStore } from "../SessionTokenStore";

type SiteAnswer = Result<SiteReply, SiteFailure>;

export const ANN_TOKEN = v.parse(SESSION_TOKEN_ENTRY, "token-of-ann");

export class FakeSite {
  readonly intents: Array<SiteIntent> = [];
  readonly followedAs: Array<SessionToken | null> = [];
  savedToken: SessionToken | null;
  humanCheckAnswer: HumanCheckAnswer | null = null;
  private humanChecks = 0;
  private followers: ReadonlyArray<(players: ReadonlyArray<OnlinePlayerView>) => void> = [];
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

  readonly followPlayersOnline: FollowPlayersOnline = (token, onPlayers) => {
    this.followedAs.push(token);
    this.followers = [...this.followers, onPlayers];
    return () => {
      this.followers = this.followers.filter((follower) => follower !== onPlayers);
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
      follower(players);
    }
  }

  followerCount(): number {
    return this.followers.length;
  }

  intentTypes(): ReadonlyArray<string> {
    return this.intents.map(({ type }) => type);
  }
}
