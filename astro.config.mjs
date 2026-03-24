import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const repoName = "portfolio-github";
const basePath = process.env.DEPLOY_BASE ?? `/${repoName}`;

export default defineConfig({
  site: "https://rommelaniciete2.github.io",
  base: basePath,
  output: "static",
  integrations: [sitemap()]
});
