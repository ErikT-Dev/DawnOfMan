import type { ReactElement } from "react";
import { GameNotices } from "./GameNotices";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { RejectionNotice } from "./RejectionNotice";

type Props = {
  readonly store: GameStore;
  readonly state: GameStoreState;
};

export function GameMessages({ store, state }: Props): ReactElement {
  return (
    <>
      <GameNotices connection={state.connection} pending={state.pending} />
      <RejectionNotice
        rejection={state.rejection}
        onDismiss={() => {
          store.dismissRejection();
        }}
      />
    </>
  );
}
