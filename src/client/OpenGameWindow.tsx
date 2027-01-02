import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { RoomView } from "../shared/RoomView";
import type { Seat } from "../shared/Seat";
import { DiscoveriesWindow } from "./DiscoveriesWindow";
import { EventsWindow } from "./EventsWindow";
import { ExperienceWindow } from "./ExperienceWindow";
import { GameMenu } from "./GameMenu";
import type { GameRoomSteps } from "./GameRoomSteps";
import type { GameWindow } from "./GameWindow";
import { isStillPlaying } from "./isStillPlaying";
import { LeaveMatchQuestion } from "./LeaveMatchQuestion";
import { MatchMenuItems } from "./MatchMenuItems";
import { MatchRecordWindow } from "./MatchRecordWindow";
import { StrengthWindow } from "./StrengthWindow";
import type { TileAction } from "./TileAction";
import { TraditionsWindow } from "./TraditionsWindow";
import { UpkeepWindow } from "./UpkeepWindow";
import { whyNoCloseVote } from "./whyNoCloseVote";

type Props = {
  readonly view: PlayerView;
  readonly window: GameWindow | null;
  readonly players: ReadonlyArray<string>;
  readonly shownSeat: Seat;
  readonly isGuest: boolean;
  readonly room: RoomView;
  readonly steps: GameRoomSteps;
  readonly matchRecord: ReactNode;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
  readonly onOpen: (window: GameWindow) => void;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

function matchItemsOf({ view, room, steps, onOpen, onClose }: Props): ReactElement | null {
  return isStillPlaying(view) ? (
    <MatchMenuItems
      whyNoVote={whyNoCloseVote(room, view.round)}
      isSending={steps.isSending}
      onCloseMatch={() => {
        onClose();
        steps.callCloseVote();
      }}
      onLeaveMatch={() => {
        onOpen("leave_match");
      }}
    />
  ) : null;
}

export function OpenGameWindow(props: Props): ReactElement | null {
  const { window, isGuest, steps, onClose, children } = props;
  switch (window) {
    case null:
      return null;
    case "discoveries":
      return <DiscoveriesWindow {...props} />;
    case "traditions":
      return <TraditionsWindow {...props}>{children}</TraditionsWindow>;
    case "menu":
      return (
        <GameMenu isGuest={isGuest} onClose={onClose} matchItems={matchItemsOf(props)}>
          {children}
        </GameMenu>
      );
    case "Inhospitable":
    case "Easy going":
    case "Plenty":
      return <EventsWindow {...props} opened={window} />;
    case "upkeep":
      return <UpkeepWindow {...props} />;
    case "experience":
      return <ExperienceWindow {...props} />;
    case "strength":
      return <StrengthWindow {...props} />;
    case "leave_match":
      return (
        <LeaveMatchQuestion
          surface="slate"
          isSending={steps.isSending}
          onLeave={() => {
            onClose();
            steps.leaveMatch();
          }}
          onClose={onClose}
        >
          {children}
        </LeaveMatchQuestion>
      );
    case "match_record":
      return <MatchRecordWindow {...props} />;
  }
}
