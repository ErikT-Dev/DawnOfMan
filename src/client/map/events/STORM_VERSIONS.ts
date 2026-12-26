import type { EventVersions } from "./EventVersions";
import type { StormVersion } from "./StormVersion";

export const STORM_VERSIONS: EventVersions<StormVersion> = [
  {
    seed: 1.7,
    mainBolt: { from: [-0.16, 0.72], turn: 0.08, length: 1.4 },
    sideBolt: null,
    rainSlant: 0.24,
    dryShare: 0.2,
    glow: 0.42,
  },
  {
    seed: 4.4,
    mainBolt: { from: [0.2, 0.7], turn: -0.1, length: 1.4 },
    sideBolt: null,
    rainSlant: -0.24,
    dryShare: 0.2,
    glow: 0.36,
  },
  {
    seed: 6.1,
    mainBolt: { from: [-0.36, 0.62], turn: 0.75, length: 0.8 },
    sideBolt: null,
    rainSlant: 0.12,
    dryShare: 0.1,
    glow: 0.3,
  },
  {
    seed: 2.9,
    mainBolt: { from: [-0.26, 0.68], turn: -0.12, length: 1.35 },
    sideBolt: { from: [0.24, 0.66], turn: 0.2, length: 0.6 },
    rainSlant: 0.34,
    dryShare: 0.3,
    glow: 0.55,
  },
  {
    seed: 8.3,
    mainBolt: { from: [0.02, 0.76], turn: 0.02, length: 1.45 },
    sideBolt: null,
    rainSlant: -0.1,
    dryShare: 0.3,
    glow: 0.5,
  },
  {
    seed: 5.2,
    mainBolt: { from: [0.34, 0.62], turn: -0.7, length: 0.85 },
    sideBolt: null,
    rainSlant: 0.4,
    dryShare: 0.05,
    glow: 0.24,
  },
];
