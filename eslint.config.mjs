import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
    // RN app template copied into test projects; not linted as part of the harness.
    globalIgnores(["test/template/"]),
    {
        files: ["test/**/*.ts"],
        extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
        languageOptions: {
            parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
        },
        linterOptions: { reportUnusedDisableDirectives: "error" },
        plugins: { "@stylistic": stylistic },
        rules: {
            // `import x = require("x")` is the CommonJS import style under this tsconfig (no esModuleInterop).
            "@typescript-eslint/no-require-imports": ["error", { allowAsImport: true }],
            "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],

            // The harness passes untyped express/Q payloads around; typing them is a separate change.
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-unsafe-argument": "off",
            "@typescript-eslint/no-unsafe-assignment": "off",
            "@typescript-eslint/no-unsafe-call": "off",
            "@typescript-eslint/no-unsafe-member-access": "off",
            "@typescript-eslint/no-unsafe-return": "off",

            // Ported from the former tslint.json.
            "@typescript-eslint/naming-convention": ["error", { selector: ["class", "interface"], format: ["PascalCase"] }],
            "@stylistic/brace-style": ["error", "1tbs", { allowSingleLine: true }],
            "@stylistic/comma-spacing": "error",
            "@stylistic/indent": ["error", 4, { SwitchCase: 1 }],
            "@stylistic/keyword-spacing": "error",
            "@stylistic/quotes": ["error", "double", { avoidEscape: true }],
            "@stylistic/semi": "error",
            "@stylistic/semi-spacing": "error",
            "@stylistic/space-infix-ops": "error",
            "@stylistic/spaced-comment": ["error", "always", { markers: ["/", "//"], exceptions: ["/"] }],
            "@stylistic/type-annotation-spacing": "error",
        },
    },
);
