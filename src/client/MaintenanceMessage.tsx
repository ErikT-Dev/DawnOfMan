import { useState, type ReactElement } from "react";
import type { SiteStatus } from "../hosts/SiteStatus";
import { MAINTENANCE_TEXTS } from "./MAINTENANCE_TEXTS";
import { NoticePanel } from "./NoticePanel";
import { UNREACHABLE_TEXT } from "./UNREACHABLE_TEXT";

type Props = {
  readonly onTryAgain: () => Promise<SiteStatus>;
};

const TEXTS: Readonly<Record<SiteStatus, string>> = {
  open: MAINTENANCE_TEXTS.text,
  closed: MAINTENANCE_TEXTS.stillClosed,
  unreachable: UNREACHABLE_TEXT,
};

export function MaintenanceMessage({ onTryAgain }: Props): ReactElement {
  const [lastAnswer, setLastAnswer] = useState<SiteStatus>("open");
  async function tryAgain(): Promise<void> {
    setLastAnswer(await onTryAgain());
  }
  return (
    <NoticePanel
      heading={MAINTENANCE_TEXTS.heading}
      text={TEXTS[lastAnswer]}
      button={MAINTENANCE_TEXTS.button}
      onPress={() => void tryAgain()}
    />
  );
}
