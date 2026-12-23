import { use, type ReactElement } from "react";
import styles from "./PrivacyNotice.module.css";

type Props = {
  readonly contactAddress: Promise<string | null>;
};

export function ContactAddress({ contactAddress }: Props): ReactElement {
  const address = use(contactAddress);
  return address === null ? (
    <strong>
      the contact address, which could not be loaded: please open this page again later
    </strong>
  ) : (
    <a className={styles["textLink"]} href={`mailto:${address}`}>
      {address}
    </a>
  );
}
