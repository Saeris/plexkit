import { defineConfig } from "vite-plus";
import { lint, fmt, mergeLint } from "@saeris/configs";

export default defineConfig({
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false
  },
  resolve: {
    conditions: ["@saeris/plexkit/source"]
  },
  lint: mergeLint(lint, {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    overrides: [
      {
        // Test helpers rather than what's published, as in discordkit.
        files: [`packages/plexkit/src/__mocks__/**/*.ts`],
        rules: {
          "typescript/no-unsafe-type-assertion": `off`,
          "typescript/no-unnecessary-condition": `off`
        }
      }
    ]
  }),
  fmt: {
    ...fmt,
    // Written by machines: Plex's API description, and the changelogs that Bumpy writes on each version PR.
    ignorePatterns: [`docs/openapi/**`, `**/CHANGELOG.md`]
  }
});
