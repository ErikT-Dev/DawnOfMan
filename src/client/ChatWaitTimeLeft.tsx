import type { ReactElement } from "react";
import { useServerNow } from "./useServerNow";

type Props = {
  readonly endsAt: number;
};

const MS_PER_SECOND = 1000;
const BROWSER_CLOCK = 0;

export function ChatWaitTimeLeft({ endsAt }: Props): ReactElement {
  const now = useServerNow(BROWSER_CLOCK);
  const seconds = Math.ceil(Math.max(0, endsAt - now) / MS_PER_SECOND);
  return (
    <p role="timer">
      {seconds === 0
        ? "You can send it now."
        : `You can send again in ${String(seconds)} ${seconds === 1 ? "second" : "seconds"}.`}
    </p>
  );
}
