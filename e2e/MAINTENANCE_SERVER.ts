import { separateServer } from "./separateServer";

export const MAINTENANCE_SERVER = separateServer({
  port: 8790,
  inspectorPort: 9240,
  stateFolder: ".wrangler/maintenance",
  vars: "",
});
