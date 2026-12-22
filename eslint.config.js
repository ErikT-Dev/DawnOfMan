import tseslint from "typescript-eslint";
import { coreConfig } from "./kit/eslint/coreConfig.js";
import { desktopWebConfig } from "./kit/eslint/desktopWebConfig.js";
import { durableObjectsConfig } from "./kit/eslint/durableObjectsConfig.js";
import { multiplayerConfig } from "./kit/eslint/multiplayerConfig.js";

export default tseslint.config(
  ...coreConfig({
    tsconfigProjects: [
      "./tsconfig.engine.json",
      "./tsconfig.server.json",
      "./tsconfig.client.json",
      "./tsconfig.json",
    ],
    testFiles: ["**/*.test.ts", "**/*.test.tsx", "e2e/**/*.ts"],
    defaultExportFiles: ["*.config.ts", "src/server/worker.ts"],
    ignores: [".wrangler/", "worker-configuration.d.ts", "design/", ".dependency-cruiser.cjs"],
  }),
  ...multiplayerConfig(),
  ...durableObjectsConfig(),
  {
    files: ["src/server/**/*.test.ts"],
    rules: { "no-restricted-syntax": "off" },
  },
  ...desktopWebConfig(),
  {
    files: ["src/client/**/*.tsx"],
    rules: {
      "jsx-a11y/no-noninteractive-tabindex": [
        "error",
        { tags: ["aside"], roles: ["tabpanel"], allowExpressionValues: true },
      ],
    },
  },
  {
    files: ["src/client/map/**/*.tsx"],
    rules: {
      "react/no-unknown-property": [
        "error",
        {
          ignore: [
            "args",
            "depthTest",
            "dispose",
            "geometry",
            "intensity",
            "map",
            "material",
            "position",
            "renderOrder",
            "rotation",
            "scale",
            "toneMapped",
            "transparent",
          ],
        },
      ],
    },
  },
);
