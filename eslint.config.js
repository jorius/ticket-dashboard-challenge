// Minimal ESLint flat config for the challenge.
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
    },
    plugins: {
      "@typescript-eslint": tseslint.plugin,
    },
    rules: {
      indent: ["error", 2],
      strict: ["error", "global"],
      // `any` is forbidden — model your data with real types.
      "@typescript-eslint/no-explicit-any": "error",
    },
  }
);
