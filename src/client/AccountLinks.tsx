import type { ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import site from "./site.module.css";
import type { SiteView } from "../shared/SiteView";

type Props = {
  readonly view: SiteView | null;
};

export function AccountLinks({ view }: Props): ReactElement | null {
  if (view?.isRegistered === true) {
    return null;
  }
  return (
    <>
      {view === null ? (
        <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.logIn}>
          Log in
        </a>
      ) : null}
      <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.signUp}>
        Sign up
      </a>
    </>
  );
}
