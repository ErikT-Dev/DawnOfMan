import type { AnswerStartIntent } from "./AnswerStartIntent";
import type { ConfirmEmailIntent } from "./ConfirmEmailIntent";
import type { CreateRoomIntent } from "./CreateRoomIntent";
import type { JoinRoomIntent } from "./JoinRoomIntent";
import type { LogInIntent } from "./LogInIntent";
import type { LogOutIntent } from "./LogOutIntent";
import type { MakeGuestIntent } from "./MakeGuestIntent";
import type { OpenSiteIntent } from "./OpenSiteIntent";
import type { ResendConfirmationIntent } from "./ResendConfirmationIntent";
import type { SignUpIntent } from "./SignUpIntent";

export type SiteIntent =
  | OpenSiteIntent
  | MakeGuestIntent
  | SignUpIntent
  | ConfirmEmailIntent
  | ResendConfirmationIntent
  | LogInIntent
  | CreateRoomIntent
  | JoinRoomIntent
  | AnswerStartIntent
  | LogOutIntent;
