import type { ReactElement } from "react";
import { PRIVACY_NOTICE_PATH } from "./PRIVACY_NOTICE_PATH";
import site from "./site.module.css";

export function PrivacyNoticeLink(): ReactElement {
  return (
    <a className={site["link"]} href={PRIVACY_NOTICE_PATH} target="_blank" rel="noreferrer">
      Privacy notice
    </a>
  );
}
