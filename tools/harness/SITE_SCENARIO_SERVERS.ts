import { availableParallelism } from "node:os";

const MOST_SERVERS = 5;
const CORES_PER_SERVER = 1.5;

export const SITE_SCENARIO_SERVERS = Math.max(
  1,
  Math.min(MOST_SERVERS, Math.floor(availableParallelism() / CORES_PER_SERVER)),
);
