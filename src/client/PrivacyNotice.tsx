import { Suspense, type ReactElement } from "react";
import { ContactAddress } from "./ContactAddress";
import { PRIVACY_NOTICE_TEXTS } from "./PRIVACY_NOTICE_TEXTS";
import { PrivacyFacts } from "./PrivacyFacts";
import styles from "./PrivacyNotice.module.css";
import { PrivacySection } from "./PrivacySection";
import site from "./site.module.css";

type Props = {
  readonly contactAddress: Promise<string | null>;
};

export function PrivacyNotice({ contactAddress }: Props): ReactElement {
  const contact = (
    <Suspense fallback="the contact address">
      <ContactAddress contactAddress={contactAddress} />
    </Suspense>
  );
  return (
    <article className={`${site["panel"] ?? ""} ${styles["notice"] ?? ""}`}>
      <h1 className={site["title"]}>Privacy notice</h1>
      <PrivacySection title="Who runs Dawn of Man">
        <p className={site["text"]}>One person runs this site. You can reach them at {contact}.</p>
      </PrivacySection>
      <PrivacySection title="What is stored and why">
        <PrivacyFacts facts={PRIVACY_NOTICE_TEXTS.stored} />
      </PrivacySection>
      <PrivacySection title="How long">
        <PrivacyFacts facts={PRIVACY_NOTICE_TEXTS.keptFor} />
        <p className={site["text"]}>
          What has run out is removed once a day, so it can stay up to two days longer.
        </p>
      </PrivacySection>
      <PrivacySection title="Who else handles it">
        <PrivacyFacts facts={PRIVACY_NOTICE_TEXTS.handledBy} />
      </PrivacySection>
      <PrivacySection title="Picture credits">
        <p className={site["text"]}>
          The player icon pictures are by the artists of game-icons.net, under Creative Commons
          Attribution 3.0. The{" "}
          <a className={styles["textLink"]} href="/player-icons/LICENCE.txt">
            licence file
          </a>{" "}
          names the artist of each picture. The pictures are shown with rough edges and in other
          colours.
        </p>
      </PrivacySection>
      <PrivacySection title="Your choices">
        <p className={site["text"]}>
          In the account settings you can see and change your username, icon and email address, and
          registered users can delete their account. For anything else, write to {contact}.
        </p>
      </PrivacySection>
    </article>
  );
}
