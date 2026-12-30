import { hasEnoughIconContrast } from "../shared/hasEnoughIconContrast";
import type { PlayerIcon } from "../shared/PlayerIcon";

type IconColours = Pick<PlayerIcon, "color" | "background">;
type Channels = readonly [number, number, number];

const HIGHEST_CHANNEL = 255;
const EARTH: Channels = [92, 66, 44];
const SHARE_OF_EARTH = 0.1;
const SHARE_OF_GREY = 0.28;
const TONING_STEPS = [1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1] as const;

function channelAt(hexColour: string, start: number): number {
  return Number.parseInt(hexColour.slice(start, start + 2), 16);
}

function channelsOf(hexColour: string): Channels {
  return [channelAt(hexColour, 1), channelAt(hexColour, 3), channelAt(hexColour, 5)];
}

function hexOf(channels: Channels): string {
  const parts = channels.map((channel) =>
    Math.round(Math.min(HIGHEST_CHANNEL, channel)).toString(16).padStart(2, "0"),
  );
  return `#${parts.join("")}`;
}

function between(from: number, to: number, share: number): number {
  return from + (to - from) * share;
}

function mixed(first: Channels, second: Channels, share: number): Channels {
  return [
    between(first[0], second[0], share),
    between(first[1], second[1], share),
    between(first[2], second[2], share),
  ];
}

function earthier(hexColour: string, strength: number): string {
  const chosen = channelsOf(hexColour);
  const light = chosen[0] * 0.3 + chosen[1] * 0.55 + chosen[2] * 0.15;
  const warmGrey: Channels = [light * 1.08, light, light * 0.86];
  const faded = mixed(chosen, warmGrey, SHARE_OF_GREY * strength);
  return hexOf(mixed(faded, EARTH, SHARE_OF_EARTH * strength));
}

export function shownIconColours({ color, background }: IconColours): IconColours {
  for (const strength of TONING_STEPS) {
    const toned = {
      color: earthier(color, strength),
      background: earthier(background, strength),
    };
    if (hasEnoughIconContrast(toned)) {
      return toned;
    }
  }
  return { color, background };
}
