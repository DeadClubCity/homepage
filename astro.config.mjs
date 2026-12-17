import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { siteBase, siteUrl } from "./site.config.mjs";

export default defineConfig({
	site: siteUrl,
	base: siteBase,
	integrations: [sitemap()],
	markdown: {
		shikiConfig: {
			theme: "material-theme-darker",
			langs: [],
		},
	},
	compressHTML: true,
});
