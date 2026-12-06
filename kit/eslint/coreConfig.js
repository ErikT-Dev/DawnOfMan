import js from "@eslint/js";
import eslintComments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import vitest from "@vitest/eslint-plugin";
import functional from "eslint-plugin-functional";
import { importX } from "eslint-plugin-import-x";
import sonarjs from "eslint-plugin-sonarjs";
import tseslint from "typescript-eslint";
import { noComments } from "./noComments.ts";

const TYPESCRIPT_FILES = ["**/*.ts", "**/*.tsx"];
const ASCII_SENTENCE = "^[\x20-\x7E]+$";
const BOOLEAN_PREFIXES = [
  "is",
  "has",
  "can",
  "should",
  "was",
  "were",
  "did",
  "does",
  "will",
  "needs",
  "allows",
];
const ALWAYS_IGNORED = [
  "dist/",
  "coverage/",
  "harness/",
  "playwright-report/",
  "test-results/",
  "eslint.config.js",
  "kit/eslint/*.js",
];

export function coreConfig({ tsconfigProjects, testFiles, defaultExportFiles, ignores = [] }) {
  return [
    { ignores: [...ALWAYS_IGNORED, ...ignores] },
    {
      files: TYPESCRIPT_FILES,
      extends: [
        js.configs.recommended,
        ...tseslint.configs.strictTypeChecked,
        eslintComments.recommended,
      ],
      languageOptions: {
        parserOptions: { project: tsconfigProjects, tsconfigRootDir: process.cwd() },
      },
      plugins: {
        "import-x": importX,
        sonarjs,
        kit: { rules: { "no-comments": noComments } },
      },
      linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: "error" },
      rules: {
        "kit/no-comments": "error",
        "no-warning-comments": "error",
        "no-inline-comments": "error",
        "@eslint-community/eslint-comments/no-use": ["error", { allow: [] }],
        "@typescript-eslint/ban-ts-comment": [
          "error",
          { "ts-expect-error": true, "ts-ignore": true, "ts-nocheck": true },
        ],
        "@typescript-eslint/no-explicit-any": "error",
        "@typescript-eslint/no-non-null-assertion": "error",
        "@typescript-eslint/consistent-type-assertions": ["error", { assertionStyle: "never" }],
        "@typescript-eslint/switch-exhaustiveness-check": [
          "error",
          { considerDefaultExhaustiveForUnions: false },
        ],
        "@typescript-eslint/no-floating-promises": "error",
        "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
        "@typescript-eslint/naming-convention": [
          "error",
          { selector: "default", format: ["camelCase"], leadingUnderscore: "forbid" },
          { selector: "variable", format: ["camelCase", "UPPER_CASE", "PascalCase"] },
          {
            selector: "variable",
            types: ["boolean"],
            format: ["PascalCase"],
            prefix: BOOLEAN_PREFIXES,
          },
          { selector: "function", format: ["camelCase", "PascalCase"] },
          { selector: "parameter", format: ["camelCase"] },
          {
            selector: "parameter",
            types: ["boolean"],
            format: ["PascalCase"],
            prefix: BOOLEAN_PREFIXES,
          },
          { selector: "typeLike", format: ["PascalCase"] },
          { selector: "typeProperty", format: null },
          { selector: "objectLiteralProperty", format: null },
          { selector: "objectLiteralMethod", format: null },
          { selector: "import", format: null },
        ],
        "import-x/no-default-export": "error",
        "func-style": ["error", "declaration", { allowArrowFunctions: false }],
        "prefer-arrow-callback": "error",
        eqeqeq: ["error", "always"],
        "prefer-const": "error",
        "max-lines": ["error", { max: 300, skipBlankLines: true }],
        "max-lines-per-function": ["error", { max: 60, skipBlankLines: true }],
        "max-params": ["error", 6],
        complexity: ["error", 14],
        "max-depth": ["error", 3],
        "sonarjs/cognitive-complexity": ["error", 15],
      },
    },
    {
      files: ["src/**/*.ts", "src/**/*.tsx"],
      ignores: testFiles,
      plugins: { functional },
      rules: {
        "functional/immutable-data": [
          "error",
          { ignoreClasses: true, ignoreAccessorPattern: ["**.current"] },
        ],
      },
    },
    {
      files: testFiles,
      plugins: { vitest },
      rules: {
        ...vitest.configs.recommended.rules,
        "vitest/no-disabled-tests": "error",
        "vitest/no-focused-tests": "error",
        "vitest/valid-title": [
          "error",
          { mustMatch: { describe: ASCII_SENTENCE, test: ASCII_SENTENCE, it: ASCII_SENTENCE } },
        ],
        "max-lines-per-function": "off",
      },
    },
    {
      files: ["**/*.test.ts"],
      rules: {
        "vitest/no-restricted-matchers": [
          "error",
          {
            toMatchSnapshot: "No snapshots for logic (kit/rules/testing.md TE-05)",
            toMatchInlineSnapshot: "No snapshots for logic (kit/rules/testing.md TE-05)",
          },
        ],
      },
    },
    {
      files: defaultExportFiles,
      rules: { "import-x/no-default-export": "off" },
    },
  ];
}
