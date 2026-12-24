import { useState, type ReactElement } from "react";
import type { TestRoomFailure } from "../hosts/TestRoomFailure";
import type { RoomSize } from "../shared/RoomSize";
import { AccountField } from "./AccountField";
import { AccountForm } from "./AccountForm";
import styles from "./AccountPanel.module.css";
import { RoomSizeField } from "./RoomSizeField";
import site from "./site.module.css";
import panel from "./TestRoomPanel.module.css";
import { testRoomFailureText } from "./testRoomFailureText";

type Props = {
  readonly isLoggedIn: boolean;
  readonly onRequest: (secret: string, size: RoomSize) => Promise<TestRoomFailure | null>;
  readonly onCreated: () => void;
};

export function TestRoomPanel({ isLoggedIn, onRequest, onCreated }: Props): ReactElement {
  const [secret, setSecret] = useState("");
  const [size, setSize] = useState<RoomSize>(2);
  const [isSending, setIsSending] = useState(false);
  const [failure, setFailure] = useState<TestRoomFailure | null>(null);
  async function createTestRoom(): Promise<void> {
    setIsSending(true);
    setFailure(null);
    const failed = await onRequest(secret, size);
    setFailure(failed);
    setIsSending(false);
    if (failed === null) {
      onCreated();
    }
  }
  return (
    <article className={`${site["panel"] ?? ""} ${panel["panel"] ?? ""}`}>
      <h1 className={site["title"]}>Test room</h1>
      <p className={site["text"]}>
        A match that starts at once, with bots as the other players. Only the people who run the
        site can create one.
      </p>
      {failure === null ? null : (
        <p className={styles["notice"]} role="alert">
          {testRoomFailureText(failure)}
        </p>
      )}
      {isLoggedIn ? (
        <AccountForm
          submitText="Create test room"
          isSending={isSending}
          onSubmit={() => void createTestRoom()}
        >
          <AccountField
            label="The site's secret"
            type="password"
            autoComplete="off"
            value={secret}
            onChange={setSecret}
          />
          <RoomSizeField size={size} onChange={setSize} />
        </AccountForm>
      ) : (
        <>
          <p className={site["text"]}>Log in or sign up first, then open this page again.</p>
          <a className={site["link"]} href="/">
            To the lobby
          </a>
        </>
      )}
    </article>
  );
}
