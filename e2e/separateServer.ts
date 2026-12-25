import { STAND_IN_VARS } from "./STAND_IN_VARS";

type SeparateServer = {
  readonly port: number;
  readonly inspectorPort: number;
  readonly stateFolder: string;
  readonly vars: string;
};

export function separateServer({ port, inspectorPort, stateFolder, vars }: SeparateServer): {
  readonly url: string;
  readonly command: string;
} {
  return {
    url: `http://localhost:${String(port)}`,
    command: [
      `npx wrangler d1 migrations apply dawn-of-man --local --persist-to ${stateFolder}`,
      `npx wrangler dev --port ${String(port)} --inspector-port ${String(inspectorPort)}` +
        ` --persist-to ${stateFolder} ${vars} ${STAND_IN_VARS}`,
    ].join(" && "),
  };
}
