import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "roadless",
		compatibilityDate: "2026-12-16",
		workersDev: false,
		previewUrls: false,
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "404-page",
		},
		domains: [
			"roadless.dev",
		],
	},
});
