import type { SitePost } from "../hosts/SitePost";
import type { OpenHistoryIntent } from "../shared/OpenHistoryIntent";
import type { OpenRecordIntent } from "../shared/OpenRecordIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RoomLoss } from "../shared/RoomLoss";
import type { RoomPause } from "../shared/RoomPause";
import type { RoomView } from "../shared/RoomView";
import type { SessionToken } from "../shared/SessionToken";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteView } from "../shared/SiteView";
import { CLOSED_FOR_MAINTENANCE } from "./CLOSED_FOR_MAINTENANCE";
import { clockOffsetMsOf } from "./clockOffsetMsOf";
import { FollowedSiteLists } from "./FollowedSiteLists";
import { isReplyWithoutLogin } from "./isReplyWithoutLogin";
import { MatchBeingClosed } from "./MatchBeingClosed";
import type { NewRoom } from "./NewRoom";
import { openingSiteState } from "./openingSiteState";
import type { RoomFarewell } from "./RoomFarewell";
import type { SessionTokenStore } from "./SessionTokenStore";
import type { SiteAnswer } from "./SiteAnswer";
import type { SiteStoreOptions } from "./SiteStoreOptions";
import type { SiteStoreState } from "./SiteStoreState";

type IntentForToken = (token: SessionToken) => SiteIntent | Promise<SiteIntent | null>;

export class SiteStore {
  private readonly post: SitePost;
  private readonly tokens: SessionTokenStore;
  private readonly askHumanCheck: SiteStoreOptions["askHumanCheck"];
  private readonly followedLists: FollowedSiteLists;
  private readonly listeners = new Set<() => void>();
  private readonly matchBeingClosed = new MatchBeingClosed();
  private readonly closeForMaintenance = (): void => {
    this.matchBeingClosed.forget();
    this.roomFromConnection = null;
    this.update(CLOSED_FOR_MAINTENANCE);
  };
  private state: SiteStoreState;
  private actionsStarted = 0;
  private roomFromConnection: RoomView | null = null;

  constructor({ post, tokens, askHumanCheck, followSiteLists }: SiteStoreOptions) {
    this.post = post;
    this.tokens = tokens;
    this.askHumanCheck = askHumanCheck;
    this.followedLists = new FollowedSiteLists(followSiteLists, {
      getState: this.getState,
      update: (change) => {
        this.update(change);
      },
      closeForMaintenance: this.closeForMaintenance,
    });
    this.state = openingSiteState(tokens.read());
  }

  readonly getState = (): SiteStoreState => this.state;

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  async refresh(): Promise<void> {
    if (this.state.token !== null) {
      await this.openSite();
    }
    this.update({ isOpening: false });
    await this.askForUsername();
  }

  readonly endLogin = async (token: SessionToken): Promise<void> => {
    if (this.state.token === token) {
      this.forgetLogin();
      await this.askForUsername();
    }
  };

  readonly checkLogin = async (token: SessionToken): Promise<void> => {
    if (this.state.token === token) {
      await this.openSite({ isUnreachableShown: false });
      await this.askForUsername();
    }
  };

  readonly followRoom = (room: RoomView): void => {
    const { view } = this.state;
    if (view?.room?.code === room.code) {
      this.roomFromConnection = room;
      this.matchBeingClosed.see(room);
      this.update({ view: { ...view, room }, roomClockOffsetMs: clockOffsetMsOf(room) });
    }
  };

  readonly loseRoomConnection = (): void => {
    this.roomFromConnection = null;
    this.matchBeingClosed.loseConnection();
  };

  readonly pauseRoom = (code: string, roomPause: RoomPause): void => {
    if (this.state.view?.room?.code === code) {
      this.loseRoomConnection();
      this.update({ roomPause });
    }
  };

  readonly reopenRoom = async (): Promise<void> => {
    this.update({ roomPause: null });
    await this.openSite({ isUnreachableShown: false });
  };

  readonly leaveRoom = async (code: string, loss: RoomLoss): Promise<void> => {
    const { view, isSending } = this.state;
    if (view?.room?.code !== code) {
      return;
    }
    this.roomFromConnection = null;
    const reason = this.matchBeingClosed.reasonForLeaving(view.room, loss, isSending);
    const roomFarewell = isSending && loss === "left_room" ? null : { code, reason };
    this.update({ view: { ...view, room: null }, roomFarewell });
    await this.openSite({ isUnreachableShown: false });
  };

  sayFarewell(roomFarewell: RoomFarewell): void {
    this.update({ roomFarewell });
  }

  async createRoom(username: string, newRoom: NewRoom): Promise<void> {
    await this.runAction(username, async (token) => {
      const humanCheck = await this.passHumanCheck();
      return humanCheck === null
        ? null
        : {
            type: "create_room",
            protocolVersion: PROTOCOL_VERSION,
            token,
            ...newRoom,
            humanCheck,
          };
    });
  }

  async joinRoom(username: string, code: string): Promise<void> {
    await this.runAction(username, (token) => ({
      type: "join_room",
      protocolVersion: PROTOCOL_VERSION,
      token,
      code,
    }));
  }

  async runStep(ask: (post: SitePost) => Promise<SiteAnswer | null>): Promise<boolean> {
    if (this.state.isSending || this.state.failure === "outdated") {
      return false;
    }
    this.actionsStarted += 1;
    this.update({ isSending: true, rejection: null, roomFarewell: null });
    const wasLoggedInBefore = this.state.token !== null;
    const answer = await ask(this.post);
    const wasLoggedIn = wasLoggedInBefore || this.state.token !== null;
    if (answer !== null) {
      this.applyAnswer(answer, { isQuiet: false });
    }
    this.update({ isSending: false });
    if (wasLoggedIn) {
      await this.askForUsername();
    }
    return answer?.ok === true && answer.value.type !== "rejected";
  }

  async read(intent: OpenHistoryIntent | OpenRecordIntent): Promise<SiteAnswer> {
    const answer = await this.post(intent);
    this.applyAnswer(answer, { isQuiet: true });
    return answer;
  }

  async passHumanCheck(): Promise<string | null> {
    const answer = await this.askHumanCheck();
    if (answer.kind === "failed") {
      this.update({ failure: null, rejection: "human_check_failed" });
    }
    return answer.kind === "passed" ? answer.token : null;
  }

  clearRejection(): void {
    if (this.state.rejection !== null) {
      this.update({ rejection: null });
    }
  }

  readonly dismissNotice = (): void => {
    this.update({ failure: null, rejection: null, roomFarewell: null });
  };

  private async runAction(username: string, intentFor: IntentForToken): Promise<void> {
    await this.runStep(async (post) => {
      const token = this.state.token ?? (await this.makeGuest(username));
      const intent = token === null ? null : await intentFor(token);
      return intent === null ? null : post(intent);
    });
  }

  private async askForUsername(): Promise<void> {
    if (this.state.token === null && this.state.suggestedUsername === null) {
      await this.openSite();
    }
  }

  private async openSite({ isUnreachableShown } = { isUnreachableShown: true }): Promise<void> {
    const { token, failure, isSending } = this.state;
    if (failure === "outdated" || isSending) {
      return;
    }
    const actionsBefore = this.actionsStarted;
    const answer = await this.post({
      type: "open_site",
      protocolVersion: PROTOCOL_VERSION,
      ...(token === null ? {} : { token }),
    });
    const isOvertaken = this.actionsStarted !== actionsBefore || this.state.token !== token;
    const isHidden = !isUnreachableShown && !answer.ok && answer.error === "unreachable";
    if (!isOvertaken && !isHidden) {
      this.applyAnswer(answer, { isQuiet: true });
    }
  }

  private async makeGuest(username: string): Promise<SessionToken | null> {
    const humanCheck = await this.passHumanCheck();
    if (humanCheck === null) {
      return null;
    }
    const answer = await this.post({
      type: "make_guest",
      protocolVersion: PROTOCOL_VERSION,
      username,
      humanCheck,
    });
    this.applyAnswer(answer, { isQuiet: false });
    return this.state.token;
  }

  private applyAnswer(answer: SiteAnswer, { isQuiet }: { readonly isQuiet: boolean }): void {
    if (!answer.ok) {
      this.update({ failure: answer.error });
      return;
    }
    const reply = answer.value;
    if (reply.type === "rejected" && reply.reason === "maintenance") {
      this.closeForMaintenance();
      return;
    }
    if (isReplyWithoutLogin(reply)) {
      this.update({ failure: null });
      return;
    }
    switch (reply.type) {
      case "guest_made":
      case "logged_in":
        this.tokens.save(reply.token);
        this.update({ token: reply.token, ...this.answeredView(reply.view) });
        return;
      case "site_view":
        this.update(this.answeredView(reply.view));
        return;
      case "visitor_view":
        this.update({
          suggestedUsername: reply.suggestedUsername,
          failure: null,
          isUnderMaintenance: false,
        });
        return;
      case "logged_out":
        this.forgetLogin();
        this.update({ failure: null });
        return;
      case "rejected":
        if (reply.reason === "invalid_token" || reply.reason === "not_logged_in") {
          this.forgetLogin();
        }
        this.update({ failure: null, ...(isQuiet ? {} : { rejection: reply.reason }) });
        return;
      default: {
        const unhandled: never = reply;
        throw new Error(`Unhandled site reply ${JSON.stringify(unhandled)}`);
      }
    }
  }

  private answeredView(view: SiteView): Partial<SiteStoreState> {
    const followed = this.roomFromConnection;
    const room = followed !== null && followed.code === view.room?.code ? followed : view.room;
    const farewell = this.farewellAfter(view, room);
    const isSameRoom = room !== null && room.code === this.state.view?.room?.code;
    return {
      view: { ...view, room },
      failure: null,
      isUnderMaintenance: false,
      ...(room === null && farewell === null ? {} : { roomFarewell: farewell }),
      ...(room === null || room === followed ? {} : { roomClockOffsetMs: clockOffsetMsOf(room) }),
      ...(isSameRoom ? {} : { roomPause: null }),
    };
  }

  private farewellAfter(view: SiteView, room: RoomView | null): RoomFarewell | null {
    if (room !== null) {
      this.matchBeingClosed.see(room);
      return null;
    }
    const farewell = this.matchBeingClosed.farewellIn(view, this.state.isSending);
    this.matchBeingClosed.forget();
    return farewell;
  }

  private forgetLogin(): void {
    this.matchBeingClosed.forget();
    if (this.tokens.read() === this.state.token) {
      this.tokens.forget();
    }
    this.update({ token: null, view: null, suggestedUsername: null, roomPause: null });
  }

  private update(change: Partial<SiteStoreState>): void {
    this.state = { ...this.state, ...change };
    this.followedLists.followAsCurrentPlayer();
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}
