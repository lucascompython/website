// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

import playformCompress from "@playform/compress";

// https://astro.build/config
export default defineConfig({
  site: "https://lucascompython.github.io",
  base: "/website",
  integrations: [
    sitemap(),
    playformCompress({
      HTML: {
        "html-minifier-terser": {
          removeAttributeQuotes: false,
          sortAttributes: false,
        },
      },
    }),
  ],
  i18n: {
    locales: ["en", "pt", "fr"],
    defaultLocale: "en",
  },
  prefetch: {
    defaultStrategy: "load",
    prefetchAll: true,
  },
});
