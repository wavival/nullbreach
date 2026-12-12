import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "storybook-static/**",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      globals: { ...globals.browser },
    },
    plugins: {
      "react-hooks": reactHooks,
    },
    extends: [jsxA11y.flatConfigs.strict],
    rules: {
      ...reactHooks.configs.recommended.rules,
      "no-console": "error",
      // Path standard: import through the @/ alias, never a relative specifier.
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^\\.{1,2}/",
              message: "Import through the @/ alias (path standard).",
            },
          ],
        },
      ],
    },
  },
  // Atomic Design: a layer imports only from the layers below it.
  ...[
    ["atoms", ["atoms", "molecules", "organisms"]],
    ["molecules", ["molecules", "organisms"]],
    ["organisms", ["organisms"]],
  ].map(([layer, forbidden]) => ({
    files: [`src/${layer}/**/*.tsx`],
    ignores: ["src/**/*.stories.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^\\.{1,2}/",
              message: "Import through the @/ alias (path standard).",
            },
            {
              regex: `^@/(${forbidden.join("|")})/`,
              message: `A ${layer.slice(0, -1)} imports only from lower layers (Atomic Design).`,
            },
          ],
        },
      ],
    },
  })),
  {
    files: [
      "scripts/**/*.mjs",
      "*.config.{js,mjs,ts}",
      "e2e/**/*.ts",
      ".storybook/**/*.ts",
    ],
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      "no-console": "off",
    },
  },
  ...storybook.configs["flat/recommended"],
  prettier,
);
