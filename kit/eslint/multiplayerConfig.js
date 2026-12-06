export function multiplayerConfig() {
  return [
    {
      files: ["src/rules/**/*.ts"],
      rules: {
        "@typescript-eslint/prefer-readonly-parameter-types": [
          "error",
          { ignoreInferredTypes: true },
        ],
        "no-restricted-globals": [
          "error",
          "Date",
          "setTimeout",
          "setInterval",
          "fetch",
          "crypto",
          "performance",
          "globalThis",
          "window",
          "console",
        ],
        "no-restricted-properties": ["error", { object: "Math", property: "random" }],
      },
    },
  ];
}
