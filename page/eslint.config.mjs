import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist/", ".astro/", "coverage/", "public/"] },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    // Path standard: import through the @/ alias, never a relative specifier.
    rules: {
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
);
