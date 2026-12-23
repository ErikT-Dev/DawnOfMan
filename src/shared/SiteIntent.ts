import type { AnswerStartIntent } from "./AnswerStartIntent";
import type { ChangeEmailIntent } from "./ChangeEmailIntent";
import type { ConfirmEmailIntent } from "./ConfirmEmailIntent";
import type { CreateRoomIntent } from "./CreateRoomIntent";
import type { DeleteAccountIntent } from "./DeleteAccountIntent";
import type { JoinRoomIntent } from "./JoinRoomIntent";
import type { LogInIntent } from "./LogInIntent";
import type { LogOutIntent } from "./LogOutIntent";
import type { MakeGuestIntent } from "./MakeGuestIntent";
import type { OpenSiteIntent } from "./OpenSiteIntent";
import type { RequestResetIntent } from "./RequestResetIntent";
import type { ResendConfirmationIntent } from "./ResendConfirmationIntent";
import type { ResetPasswordIntent } from "./ResetPasswordIntent";
import type { SignUpIntent } from "./SignUpIntent";

export type SiteIntent =
  | OpenSiteIntent
  | MakeGuestIntent
  | SignUpIntent
  | ConfirmEmailIntent
  | ResendConfirmationIntent
  | ChangeEmailIntent
  | RequestResetIntent
  | ResetPasswordIntent
  | LogInIntent
  | CreateRoomIntent
  | JoinRoomIntent
  | AnswerStartIntent
  | LogOutIntent
  | DeleteAccountIntent;
