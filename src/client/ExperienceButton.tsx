import { useId, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { canUseExperience } from "./canUseExperience";
import { StatButton } from "./StatButton";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly onOpen: () => void;
};

export function ExperienceButton({ view, tribe, onOpen }: Props): ReactElement {
  const usableId = useId();
  const isUsable = canUseExperience(view);
  return (
    <>
      <StatButton
        name="Experience"
        value={String(tribe.experience)}
        explainedBy={isUsable ? usableId : null}
        onOpen={onOpen}
      />
      {isUsable ? (
        <span id={usableId} hidden>
          You can use it now.
        </span>
      ) : null}
    </>
  );
}
