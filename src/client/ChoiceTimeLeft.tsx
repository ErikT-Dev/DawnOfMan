import type { ReactElement } from "react";
import type { ClockView } from "../shared/ClockView";
import { clockText } from "./clockText";
import controls from "./controls.module.css";
import { useServerNow } from "./useServerNow";

type Props = {
  readonly clock: ClockView;
  readonly clockOffsetMs: number;
};

export function ChoiceTimeLeft({ clock, clockOffsetMs }: Props): ReactElement {
  const now = useServerNow(clockOffsetMs);
  return (
    <p className={controls["label"]}>Time left to choose: {clockText(clock.deadline - now)}</p>
  );
}
