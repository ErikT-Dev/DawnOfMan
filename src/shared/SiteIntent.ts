import type { AnswerCloseVoteIntent } from "./AnswerCloseVoteIntent";
import type { AnswerStartIntent } from "./AnswerStartIntent";
import type { CallCloseVoteIntent } from "./CallCloseVoteIntent";
import type { ChangeEmailIntent } from "./ChangeEmailIntent";
import type { ChangeIconIntent } from "./ChangeIconIntent";
import type { ChangeUsernameIntent } from "./ChangeUsernameIntent";
import type { ConfirmEmailIntent } from "./ConfirmEmailIntent";
import type { ContinueGameIntent } from "./ContinueGameIntent";
import type { CreateRoomIntent } from "./CreateRoomIntent";
import type { DeleteAccountIntent } from "./DeleteAccountIntent";
import type { JoinRoomIntent } from "./JoinRoomIntent";
import type { LeaveMatchIntent } from "./LeaveMatchIntent";
import type { LeaveRoomIntent } from "./LeaveRoomIntent";
import type { LogInIntent } from "./LogInIntent";
import type { LogOutIntent } from "./LogOutIntent";
import type { MakeGuestIntent } from "./MakeGuestIntent";
import type { OpenHistoryIntent } from "./OpenHistoryIntent";
import type { OpenRecordIntent } from "./OpenRecordIntent";
import type { OpenSiteIntent } from "./OpenSiteIntent";
import type { RequestResetIntent } from "./RequestResetIntent";
import type { ResendConfirmationIntent } from "./ResendConfirmationIntent";
import type { ResetPasswordIntent } from "./ResetPasswordIntent";
import type { SetRoomSizeIntent } from "./SetRoomSizeIntent";
import type { SignUpIntent } from "./SignUpIntent";

export type SiteIntent =
  | OpenSiteIntent
  | MakeGuestIntent
  | SignUpIntent
  | ConfirmEmailIntent
  | ResendConfirmationIntent
  | ChangeEmailIntent
  | ChangeUsernameIntent
  | ChangeIconIntent
  | RequestResetIntent
  | ResetPasswordIntent
  | LogInIntent
  | CreateRoomIntent
  | JoinRoomIntent
  | LeaveRoomIntent
  | SetRoomSizeIntent
  | AnswerStartIntent
  | ContinueGameIntent
  | CallCloseVoteIntent
  | AnswerCloseVoteIntent
  | LeaveMatchIntent
  | OpenHistoryIntent
  | OpenRecordIntent
  | LogOutIntent
  | DeleteAccountIntent;
