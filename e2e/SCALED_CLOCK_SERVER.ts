import { separateServer } from "./separateServer";

const CLOCK_SCALE = 0.05;

export const SCALED_CLOCK_SERVER = separateServer({
  port: 8789,
  inspectorPort: 9239,
  stateFolder: ".wrangler/scaled-clock",
  vars: `--var CLOCK_SCALE:${String(CLOCK_SCALE)}`,
});
