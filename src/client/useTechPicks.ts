import { useState } from "react";
import type { TribeView } from "../shared/TribeView";
import { discoverOptionsOf } from "./discoverOptionsOf";
import type { TechPicks } from "./TechPicks";
import { techsToDiscover } from "./techsToDiscover";

function toggled(names: ReadonlyArray<string>, name: string): ReadonlyArray<string> {
  return names.includes(name) ? names.filter((other) => other !== name) : [...names, name];
}

export function useTechPicks(tribe: TribeView, gatheringOptions: ReadonlyArray<string>): TechPicks {
  const [ticked, setTicked] = useState<ReadonlyArray<string>>([]);
  const [options, setOptions] = useState<Readonly<Record<string, string>>>({});
  const techs = techsToDiscover(tribe);
  const picked = ticked.filter((name) => techs.some((tech) => tech.name === name));
  const choices = Object.fromEntries(
    techs.flatMap((tech) => {
      const [first] = discoverOptionsOf(tech, gatheringOptions);
      return picked.includes(tech.name) && first !== undefined
        ? [[tech.name, options[tech.name] ?? first]]
        : [];
    }),
  );
  return {
    picked,
    choices,
    toggle: (tech) => {
      setTicked(toggled(picked, tech));
    },
    choose: (tech, option) => {
      setOptions({ ...options, [tech]: option });
    },
    clear: () => {
      setTicked([]);
    },
  };
}
