import type { ReactElement } from "react";
import { NoticePanel } from "./NoticePanel";

type Props = {
  readonly onReload: () => void;
};

export function ReloadRequest({ onReload }: Props): ReactElement {
  return (
    <NoticePanel
      heading="Dawn of Man has been updated."
      text="Reload the page to keep playing."
      button="Reload"
      onPress={onReload}
    />
  );
}
