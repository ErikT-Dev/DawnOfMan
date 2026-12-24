import type { ReactElement } from "react";
import type { RoomPause } from "../shared/RoomPause";
import { NoticePanel } from "./NoticePanel";

type Props = {
  readonly pause: RoomPause;
  readonly onReopen: () => void;
};

const PAUSE_TEXTS = {
  opened_elsewhere: {
    heading: "This room was opened somewhere else.",
    text: "You are in it in another tab or browser. Take it back to go on here.",
    button: "Take it back",
  },
  too_many_rejections: {
    heading: "The connection to the room was closed.",
    text: "The room refused too many messages from this page. Connect again to go on.",
    button: "Connect again",
  },
} as const satisfies Readonly<Record<RoomPause, unknown>>;

export function PausedRoom({ pause, onReopen }: Props): ReactElement {
  return <NoticePanel {...PAUSE_TEXTS[pause]} onPress={onReopen} />;
}
