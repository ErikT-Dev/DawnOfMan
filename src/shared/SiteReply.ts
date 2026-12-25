import type { EmailConfirmedMessage } from "./EmailConfirmedMessage";
import type { GuestMadeMessage } from "./GuestMadeMessage";
import type { LoggedInMessage } from "./LoggedInMessage";
import type { LoggedOutMessage } from "./LoggedOutMessage";
import type { MatchHistoryMessage } from "./MatchHistoryMessage";
import type { MatchRecordMessage } from "./MatchRecordMessage";
import type { RejectedMessage } from "./RejectedMessage";
import type { ResetRequestedMessage } from "./ResetRequestedMessage";
import type { SiteViewMessage } from "./SiteViewMessage";
import type { VisitorViewMessage } from "./VisitorViewMessage";

export type SiteReply =
  | GuestMadeMessage
  | LoggedInMessage
  | SiteViewMessage
  | VisitorViewMessage
  | LoggedOutMessage
  | EmailConfirmedMessage
  | ResetRequestedMessage
  | MatchHistoryMessage
  | MatchRecordMessage
  | RejectedMessage;
