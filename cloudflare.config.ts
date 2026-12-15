import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "retrace",
		workersDev: false,
		previewUrls: false,
		observability: { enabled: false },
		domains: ["retrace.squeakyfiddlepro.me"],
		compatibilityDate: "2026-11-23",
		entrypoint: "worker/index.ts",
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: [
				"/api/*",
			],
		},
		triggers: [
			triggers.scheduled({
				schedule: "19 */3 * * *",
			}),
		],
		env: {
			DISCORD_CLIENT_ID: bindings.secret(),
			DISCORD_CLIENT_SECRET: bindings.secret(),
			DISCORD_OWNER_ID: bindings.secret(),
			LISTENBRAINZ_USER: bindings.secret(),
			SESSION_SECRET: bindings.secret(),
			TURSO_AUTH_TOKEN: bindings.secret(),
			TURSO_DATABASE_URL: bindings.secret(),
			APP_ORIGIN: bindings.text("https://retrace.squeakyfiddlepro.me"),
		},
	},
});
