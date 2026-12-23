import type { SitePost } from "../hosts/SitePost";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SessionToken } from "../shared/SessionToken";
import type { SignUpDetails } from "./SignUpDetails";
import type { SiteAnswer } from "./SiteAnswer";
import type { SiteStore } from "./SiteStore";

function isAskingForHumanCheck(answer: SiteAnswer): boolean {
  return (
    answer.ok && answer.value.type === "rejected" && answer.value.reason === "human_check_failed"
  );
}

export class AccountSteps {
  private readonly store: SiteStore;

  constructor(store: SiteStore) {
    this.store = store;
  }

  async signUp(details: SignUpDetails): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const humanCheck = await this.store.passHumanCheck();
      const { token } = this.store.getState();
      return humanCheck === null
        ? null
        : post({
            type: "sign_up",
            protocolVersion: PROTOCOL_VERSION,
            ...(token === null ? {} : { token }),
            ...details,
            humanCheck,
          });
    });
  }

  async logIn(usernameOrEmail: string, password: string): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const intent = {
        type: "log_in",
        protocolVersion: PROTOCOL_VERSION,
        usernameOrEmail,
        password,
      } as const;
      const answer = await post(intent);
      if (!isAskingForHumanCheck(answer)) {
        return answer;
      }
      const humanCheck = await this.store.passHumanCheck();
      return humanCheck === null ? null : post({ ...intent, humanCheck });
    });
  }

  async requestReset(email: string): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const humanCheck = await this.store.passHumanCheck();
      return humanCheck === null
        ? null
        : post({ type: "request_reset", protocolVersion: PROTOCOL_VERSION, email, humanCheck });
    });
  }

  async resetPassword(linkToken: string, password: string): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const { token: formerToken, view } = this.store.getState();
      const answer = await post({
        type: "reset_password",
        protocolVersion: PROTOCOL_VERSION,
        linkToken,
        password,
      });
      const isLoggedIn = answer.ok && answer.value.type === "logged_in";
      if (isLoggedIn && formerToken !== null && view?.isRegistered === false) {
        await this.logOutGuest(post, formerToken);
      }
      return answer;
    });
  }

  async confirmEmail(linkToken: string): Promise<boolean> {
    return this.store.runStep(async (post) =>
      post({ type: "confirm_email", protocolVersion: PROTOCOL_VERSION, linkToken }),
    );
  }

  private async logOutGuest(post: SitePost, token: SessionToken): Promise<void> {
    await post({ type: "log_out", protocolVersion: PROTOCOL_VERSION, token });
  }
}
