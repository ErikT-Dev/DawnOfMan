import type { DiscoverIntent } from "../shared/DiscoverIntent";

export function discoverIntent(
  techs: ReadonlyArray<string>,
  choices: Readonly<Record<string, string>>,
): DiscoverIntent {
  const chosen = Object.fromEntries(
    Object.entries(choices).filter(([tech]) => techs.includes(tech)),
  );
  return Object.keys(chosen).length === 0
    ? { type: "discover", techs }
    : { type: "discover", techs, choices: chosen };
}
