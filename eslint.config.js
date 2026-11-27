import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

const workspaceNames = ["common", "core", "family", "react", "reducer"];
const crossPackagePatterns = workspaceNames.flatMap((name) => [
	`../**/${name}`,
	`../**/${name}/**`,
]);

const restrictWorkspaceImports = (disallowed) => ({
	"no-restricted-imports": [
		"error",
		{
			paths: disallowed.map((name) => ({
				name: `@event-dispatcher/${name}`,
				message: "This workspace cannot depend on that package.",
			})),
			patterns: [
				{
					group: crossPackagePatterns,
					message: "Use package imports instead of relative imports across workspaces.",
				},
				{
					group: disallowed.map((name) => `@event-dispatcher/${name}/*`),
					message: "This workspace cannot depend on that package.",
				},
			],
		},
	],
});

export default [
	{
		ignores: ["**/node_modules", "**/dist", "**/coverage"],
	},

	js.configs.recommended,
	...tseslint.configs.recommended,

	{
		files: ["**/*.{js,jsx,ts,tsx}"],
		languageOptions: {
			parserOptions: {
				ecmaVersion: "latest",
				sourceType: "module",
			},
		},
		rules: {
			"linebreak-style": ["error", "unix"],
			quotes: ["error", "double", { avoidEscape: true }],
			semi: ["error", "always"],
			"no-unused-vars": "off",
			"prefer-const": "error",
			"no-var": "error",
			eqeqeq: ["error", "always"],
			"no-nested-ternary": "warn",
			"no-console": "error",
		},
	},

	{
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				project: true,
			},
		},
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					args: "none",
					varsIgnorePattern: "^_",
				},
			],
			"@typescript-eslint/no-explicit-any": "error",
			"@typescript-eslint/prefer-readonly": "error",
			"@typescript-eslint/consistent-type-imports": "error",
		},
	},

	{
		files: ["packages/common/**/*.{js,jsx,ts,tsx}"],
		rules: restrictWorkspaceImports(["core", "family", "react", "reducer"]),
	},
	{
		files: ["packages/core/**/*.{js,jsx,ts,tsx}"],
		rules: restrictWorkspaceImports(["family", "react", "reducer"]),
	},
	{
		files: ["packages/family/**/*.{js,jsx,ts,tsx}"],
		rules: restrictWorkspaceImports(["react", "reducer"]),
	},
	{
		files: ["packages/reducer/**/*.{js,jsx,ts,tsx}"],
		rules: restrictWorkspaceImports(["family", "react"]),
	},
	{
		files: ["packages/react/**/*.{js,jsx,ts,tsx}"],
		plugins: { "react-hooks": reactHooks },
		rules: {
			...restrictWorkspaceImports(["family", "reducer"]),
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "error",
		},
	},
];
