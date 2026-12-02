// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import cdnImages from "./src/integrations/cdn-images.mjs";
import remarkShortcodes from "./src/plugins/remark-shortcodes.mjs";
import remarkEmbedFacades from "./src/plugins/remark-embed-facades.mjs";
import remarkImageDimensions from "./src/plugins/remark-image-dimensions.mjs";
import rehypeImageDimensions from "./src/plugins/rehype-image-dimensions.mjs";

export default defineConfig({
  site: "https://aenism.com",

  // Hugo served every page as /slug/ — keep it, or every inbound link dies.
  trailingSlash: "always",

  // Astro 7 defaults to "jsx", which drops the space before an inline link
  // that starts a new line in a template ("byEmail" on /contact/). `true` is
  // Astro 5's lossless compression: same bytes saved, same rendering.
  compressHTML: true,

  build: {
    format: "directory",
    // The whole stylesheet is a couple of KB. Inlining it removes the only
    // render-blocking request on the site; Lighthouse costs it at ~150ms.
    inlineStylesheets: "always",
  },

  // Hugo emitted /page/1/ as an alias to the homepage. Keep the URL alive.
  redirects: { "/page/1/": "/" },

  integrations: [sitemap(), cdnImages()],

  vite: {
    build: {
      /*
       * The stylesheet already uses :has(), CSS masks and the individual
       * transform properties, so the real floor is roughly Chrome 105 /
       * Safari 15.4. Shipping helpers and syntax downgrades for browsers that
       * could never render the page anyway is pure weight — Lighthouse costs
       * it at ~11 KB.
       */
      target: ["chrome105", "safari15.4", "firefox110", "edge105"],
    },
  },

  markdown: {
    // Posts still contain raw HTML from the Hugo days (goldmark ran with
    // unsafe: true). Keep allowing it rather than rewriting fifteen articles.
    //
    // Astro 7 defaults to a different Markdown processor; the shortcode,
    // facade and image-dimension plugins are remark/rehype plugins, so the
    // unified processor is named here explicitly.
    processor: unified({
      remarkPlugins: [remarkShortcodes, remarkEmbedFacades, remarkImageDimensions],
      rehypePlugins: [rehypeImageDimensions],
    }),
    shikiConfig: { theme: "github-light", wrap: true },
  },
});
