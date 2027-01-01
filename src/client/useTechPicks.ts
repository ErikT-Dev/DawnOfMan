import { useState } from "react";
import type { TribeView } from "../shared/TribeView";
import { discoverOptionsOf } from "./discoverOptionsOf";
import type { TechPicks } from "./TechPicks";
import { techsToDiscover } from "./techsToDiscover";

export function useTechPicks(tribe: TribeView, gatheringOptions: ReadonlyArray<string>): TechPicks {
  const [pickedName, setPickedName] = useState<string | null>(null);
  const [chosenOption, setChosenOption] = useState<string | null>(null);
  const picked = techsToDiscover(tribe).find(({ name }) => name === pickedName);
  const options = picked === undefined ? [] : discoverOptionsOf(picked, gatheringOptions);
  function pick(tech: string | null): void {
    setPickedName(tech);
    setChosenOption(null);
  }
  return {
    picked: picked?.name ?? null,
    option: options.find((option) => option === chosenOption) ?? options[0],
    pick,
    choose: setChosenOption,
    clear: () => {
      pick(null);
    },
  };
}
