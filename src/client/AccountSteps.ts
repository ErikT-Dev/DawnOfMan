import type { SitePost } from "../hosts/SitePost";
import type { DeleteAccountIntent } from "../shared/DeleteAccountIntent";
import type { LogInIntent } from "../shared/LogInIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { SessionToken } from "../shared/SessionToken";
import type { SiteIntent } from "../shared/SiteIntent";
import { closeAccountPage } from "./closeAccountPage";
import type { SignUpDetails } from "./SignUpDetails";
import type { SiteAnswer } from "./SiteAnswer";
import type { SiteStore } from "./SiteStore";

type IntentForLogin = (login: {
  readonly protocolVersion: number;
  readonly token: SessionToken;
}) => SiteIntent;

type IntentWithPassword = LogInIntent | DeleteAccountIntent;

function isAskingForHumanCheck(answer: SiteAnswer): boolean {
  return (
    answer.ok && answer.value.type === "rejected" && answer.value.reason === "human_check_failed"
  );
}

function closingPageWhenLoggedOut(answer: SiteAnswer | null): SiteAnswer | null {
  if (answer?.ok === true && answer.value.type === "logged_out") {
    closeAccountPage();
  }
  return answer;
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
    return this.store.runStep(async (post) =>
      this.postPassword(post, {
        type: "log_in",
        protocolVersion: PROTOCOL_VERSION,
        usernameOrEmail,
        password,
      }),
    );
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
    const isConfirmed = await this.store.runStep(async (post) =>
      post({ type: "confirm_email", protocolVersion: PROTOCOL_VERSION, linkToken }),
    );
    if (isConfirmed) {
      await this.readAccountAgain();
    }
    return isConfirmed;
  }

  async readAccountAgain(): Promise<void> {
    await this.store.refresh();
  }

  async changeUsername(username: string): Promise<boolean> {
    return this.runAsPlayer((login) => ({ ...login, type: "change_username", username }));
  }

  async changeIcon(icon: PlayerIcon): Promise<boolean> {
    return this.runAsPlayer((login) => ({ ...login, type: "change_icon", icon }));
  }

  async changeEmail(email: string): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const { token } = this.store.getState();
      const humanCheck = token === null ? null : await this.store.passHumanCheck();
      return token === null || humanCheck === null
        ? null
        : post({
            type: "change_email",
            protocolVersion: PROTOCOL_VERSION,
            token,
            email,
            humanCheck,
          });
    });
  }

  async resendConfirmation(): Promise<boolean> {
    return this.runAsPlayer((login) => ({ ...login, type: "resend_confirmation" }));
  }

  async logOut(): Promise<boolean> {
    return this.runAsPlayer((login) => ({ ...login, type: "log_out" }));
  }

  async deleteAccount(password: string): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const { token } = this.store.getState();
      return token === null
        ? null
        : closingPageWhenLoggedOut(
            await this.postPassword(post, {
              type: "delete_account",
              protocolVersion: PROTOCOL_VERSION,
              token,
              password,
            }),
          );
    });
  }

  private async postPassword(
    post: SitePost,
    intent: IntentWithPassword,
  ): Promise<SiteAnswer | null> {
    const answer = await post(intent);
    if (!isAskingForHumanCheck(answer)) {
      return answer;
    }
    const humanCheck = await this.store.passHumanCheck();
    return humanCheck === null ? null : post({ ...intent, humanCheck });
  }

  private async runAsPlayer(intentFor: IntentForLogin): Promise<boolean> {
    return this.store.runStep(async (post) => {
      const { token } = this.store.getState();
      return token === null
        ? null
        : closingPageWhenLoggedOut(
            await post(intentFor({ protocolVersion: PROTOCOL_VERSION, token })),
          );
    });
  }

  private async logOutGuest(post: SitePost, token: SessionToken): Promise<void> {
    await post({ type: "log_out", protocolVersion: PROTOCOL_VERSION, token });
  }
}
