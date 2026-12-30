import type { TorchLook } from "./TorchLook";

const GOLD = {
  lineToken: "--colour-torch-line",
  lightToken: "--colour-torch-light",
  lineWidth: 10,
  reach: 52,
  strength: 0.48,
  fill: 0.1,
};
const PALE = {
  lineToken: "--colour-selection",
  lightToken: "--colour-pale-light",
  lineWidth: 10,
  reach: 52,
  strength: 0.5,
  fill: 0,
};

export const TORCH_LOOKS = {
  gold: GOLD,
  picked: {
    ...GOLD,
    lineToken: "--colour-torch-line-picked",
    lineWidth: 15,
    reach: 82,
    strength: 0.78,
    fill: 0.23,
  },
  pale: PALE,
  selected: { ...PALE, lineWidth: 13, reach: 60, strength: 0.65 },
  pointed: { ...PALE, lineWidth: 15, reach: 70, strength: 0.8 },
  found: {
    lineToken: "--colour-found-edge",
    lightToken: "--colour-found-glow",
    lineWidth: 14,
    reach: 36,
    strength: 0.6,
    fill: 0,
  },
} as const satisfies Readonly<Record<string, TorchLook>>;
