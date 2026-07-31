import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/apps/website/**",
                "**/website/app/**",
                "@kmh/website",
                "@kmh/website/**",
              ],
              message:
                "Spares must not import from the website app. Move shared code into @kmh/ui or @kmh/lib.",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;