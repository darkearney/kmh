import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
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
                "**/apps/spares/**",
                "**/spares/app/**",
                "@kmh/spares",
                "@kmh/spares/**",
              ],
              message:
                "Website must not import from the spares app. Move shared code into @kmh/ui or @kmh/lib.",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;