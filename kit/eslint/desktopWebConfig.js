import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import testingLibrary from "eslint-plugin-testing-library";

export function desktopWebConfig() {
  return [
    {
      files: ["src/client/**/*.tsx"],
      extends: [
        react.configs.flat.recommended,
        react.configs.flat["jsx-runtime"],
        jsxA11y.flatConfigs.recommended,
      ],
      plugins: { "react-hooks": reactHooks },
      settings: { react: { version: "19.1" } },
      rules: {
        ...reactHooks.configs.recommended.rules,
        "react/no-multi-comp": "error",
      },
    },
    {
      files: ["src/client/**/*.test.tsx"],
      extends: [testingLibrary.configs["flat/react"]],
    },
  ];
}
