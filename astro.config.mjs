import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://alessandro-rubin.github.io",
  integrations: [sitemap()],
});
