import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { GiveUpChoice } from "./GiveUpChoice";
import { ownGiveUp } from "./ownGiveUp";
import { ownHeldResources } from "./ownHeldResources";

type Props = {
  readonly view: PlayerView;
  readonly label: string;
  readonly giveUp: Resource | null;
  readonly onChoose: (giveUp: Resource | null) => void;
};

export function OwnGiveUpChoice({ view, label, giveUp, onChoose }: Props): ReactElement {
  return (
    <GiveUpChoice
      label={label}
      held={ownHeldResources(view)}
      giveUp={ownGiveUp(view, giveUp)}
      onChoose={onChoose}
    />
  );
}
