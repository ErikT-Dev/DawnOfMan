import * as v from "valibot";
import type { SiteFailure } from "../../hosts/SiteFailure";
import type { SitePost } from "../../hosts/SitePost";
import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../../shared/ReasonCode";
import type { Result } from "../../shared/Result";
import { SESSION_TOKEN_ENTRY } from "../../shared/SESSION_TOKEN_ENTRY";
import type { SessionToken } from "../../shared/SessionToken";
import type { SiteIntent } from "../../shared/SiteIntent";
import type { SiteReply } from "../../shared/SiteReply";
import type { SiteView } from "../../shared/SiteView";
import type { SessionTokenStore } from "../SessionTokenStore";

type SiteAnswer = Result<SiteReply, SiteFailure>;

export const ANN_TOKEN = v.parse(SESSION_TOKEN_ENTRY, "token-of-ann");

export class FakeSite {
  readonly intents: Array<SiteIntent> = [];
  savedToken: SessionToken | null;
  private answer: (intent: SiteIntent) => SiteAnswer;

  constructor(savedToken: SessionToken | null, answer: (intent: SiteIntent) => SiteAnswer) {
    this.savedToken = savedToken;
    this.answer = answer;
  }

  static view(view: SiteView): SiteAnswer {
    return { ok: true, value: { type: "site_view", protocolVersion: PROTOCOL_VERSION, view } };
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

  readonly tokens: SessionTokenStore = {
    read: () => this.savedToken,
    save: (token) => {
      this.savedToken = token;
    },
    forget: () => {
      this.savedToken = null;
    },
  };

  intentTypes(): ReadonlyArray<string> {
    return this.intents.map(({ type }) => type);
  }
}
