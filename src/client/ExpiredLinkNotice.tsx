import type { ReactElement, ReactNode } from "react";
import { AccountPanel } from "./AccountPanel";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly state: SiteStoreState;
  readonly children: ReactNode;
};

export function ExpiredLinkNotice({ state, children }: Props): ReactElement {
  return (
    <AccountPanel title="This link has expired or was already used" state={state}>
      {children}
    </AccountPanel>
  );
}
