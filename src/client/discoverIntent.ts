import type { DiscoverIntent } from "../shared/DiscoverIntent";

export function discoverIntent(tech: string, option: string | undefined): DiscoverIntent {
  return option === undefined
    ? { type: "discover", techs: [tech] }
    : { type: "discover", techs: [tech], choices: { [tech]: option } };
}
