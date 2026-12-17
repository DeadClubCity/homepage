import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { siteBasePath } from "../site.config.mjs";

const outputDirectory = path.resolve("dist");

async function prefixAssetUrls(directory) {
	for (const entry of await readdir(directory, { withFileTypes: true })) {
		const filePath = path.join(directory, entry.name);

		if (entry.isDirectory()) {
			await prefixAssetUrls(filePath);
			continue;
		}

		if (!/\.(html|xml)$/.test(entry.name)) {
			continue;
		}

		const content = await readFile(filePath, "utf8");
		const updated = content
			.replace(/(src|href)=(["'])\/assets\//g, `$1=$2${siteBasePath}/assets/`)
			.replace(
				/(src|href)=(&quot;)\/assets\//g,
				`$1=$2${siteBasePath}/assets/`,
			);

		if (updated !== content) {
			await writeFile(filePath, updated);
		}
	}
}

await prefixAssetUrls(outputDirectory);
