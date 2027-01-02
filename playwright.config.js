import { defineConfig, devices } from "@playwright/test";
import { defineUi5BddConfig } from "ui5-playwright-gherkin";
import { readFileSync } from "node:fs";
import YAML from "yaml";

const CI = !!process.env.CI;
const { sites } = YAML.parse(readFileSync("defaults.yml", "utf8"));
const server = (port, apps = "") => ({
	command: `node server.js ${apps}`,
	url: `http://localhost:${port}/odata/shop/$metadata`,
	env: { PORT: String(port) },
	gracefulShutdown: { signal: "SIGTERM", timeout: 5000 },
	reuseExistingServer: false
});

export default defineConfig({
	testDir: defineUi5BddConfig({ features: "features/*.feature", steps: "steps/*.js", reuseContext: true }),
	fullyParallel: true,
	forbidOnly: CI,
	reporter: CI ? [["github"], ["list"]] : [["list"], ["json", { outputFile: "test-results/results.json" }]],
	use: {
		...devices["Desktop Chrome"],
		trace: "retain-on-failure",
		locale: "en-US",
		ui5Language: "EN",
		ui5AnimationMode: "none",
		ui5MockTenant: true, // each scenario has its own data
		ui5Sites: sites
	},
	projects: [
		{ name: "as written", use: { baseURL: "http://localhost:8081" } },
		{ name: "as built", use: { baseURL: "http://localhost:8082" } }
	],
	webServer: [server(8081), server(8082, "dist")]
});
