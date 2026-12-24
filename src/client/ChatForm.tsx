import { useId, type KeyboardEvent, type ReactElement } from "react";
import { ChatRefusalNotice } from "./ChatRefusalNotice";
import type { ChatState } from "./ChatState";
import type { ChatStore } from "./ChatStore";
import styles from "./RoomChat.module.css";
import site from "./site.module.css";

type Props = {
  readonly chat: ChatStore;
  readonly state: ChatState;
};

const DRAFT_ROWS = 2;

export function ChatForm({ chat, state }: Props): ReactElement {
  const { draft, sending, refusal, isConnected } = state;
  const refusalId = useId();
  function sendOnEnter(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) {
      return;
    }
    event.preventDefault();
    if (!event.repeat) {
      chat.sendDraft();
    }
  }
  return (
    <form
      className={styles["form"]}
      aria-label="Write a message"
      onSubmit={(event) => {
        event.preventDefault();
        chat.sendDraft();
      }}
    >
      <div id={refusalId}>{refusal === null ? null : <ChatRefusalNotice refusal={refusal} />}</div>
      {sending !== null && !isConnected ? (
        <p className={styles["hint"]} role="status">
          This message is sent when the connection is back.
        </p>
      ) : null}
      <div className={styles["draftAndSend"]}>
        <textarea
          className={`${site["input"] ?? ""} ${styles["draft"] ?? ""}`}
          aria-label="Message"
          aria-describedby={refusalId}
          placeholder="Write a message"
          rows={DRAFT_ROWS}
          value={draft}
          readOnly={sending !== null}
          onChange={(event) => {
            chat.changeDraft(event.target.value);
          }}
          onKeyDown={sendOnEnter}
        />
        <button type="submit" className={`${site["link"] ?? ""} ${styles["send"] ?? ""}`}>
          Send
        </button>
      </div>
    </form>
  );
}
