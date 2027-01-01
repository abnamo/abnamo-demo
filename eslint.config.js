import js from "@eslint/js";
import globals from "globals";

export default [
	{ ignores: ["node_modules/", "dist/", ".features-gen/", "test-results/", "playwright-report/"] },
	js.configs.recommended,
	{
		files: ["**/*.js"],
		languageOptions: { ecmaVersion: 2024, sourceType: "module", globals: globals.node },
		linterOptions: { reportUnusedDisableDirectives: "error" },
		rules: {
			"max-len": ["error", { code: 124, tabWidth: 4, ignoreUrls: true }],
			complexity: ["error", 10],
			"max-depth": ["error", 3],
			"max-lines-per-function": ["error", { max: 60, skipBlankLines: true, skipComments: true }],
			eqeqeq: "error",
			"no-else-return": "error",
			"no-nested-ternary": "error",
			"no-shadow": "error",
			"no-var": "error",
			"object-shorthand": ["error", "always", { avoidExplicitReturnArrows: true }],
			"prefer-const": "error"
		}
	},
	{
		files: ["webapp/**/*.js"],
		languageOptions: { sourceType: "script", globals: { ...globals.browser, sap: "readonly" } }
	},
	{
		files: ["backend/**/*.js"],
		languageOptions: { sourceType: "commonjs" }
	}
];
