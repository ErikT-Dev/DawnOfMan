import { useSyncExternalStore, type ReactElement } from "react";
import type { HumanCheckDesk } from "./HumanCheckDesk";
import { HumanCheckPanel } from "./HumanCheckPanel";
import type { OpenHumanCheckWidget } from "./OpenHumanCheckWidget";

type Props = {
  readonly desk: HumanCheckDesk;
  readonly openWidget: OpenHumanCheckWidget;
};

export function HumanCheck({ desk, openWidget }: Props): ReactElement | null {
  const checkNumber = useSyncExternalStore(desk.subscribe, desk.openCheckNumber);
  return checkNumber === null ? null : (
    <HumanCheckPanel key={checkNumber} openWidget={openWidget} onAnswer={desk.answer} />
  );
}
