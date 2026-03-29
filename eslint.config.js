import js from "@eslint/js";
import globals from "globals";
import importPlugin from "eslint-plugin-import-x";
import nodePlugin from "eslint-plugin-n";
import unicornPlugin from "eslint-plugin-unicorn";
import prettierPlugin from "eslint-plugin-prettier/recommended";

export default [
  js.configs.recommended,
  importPlugin.flatConfigs.recommended,
  nodePlugin.configs["flat/recommended-module"],
  unicornPlugin.configs["flat/recommended"],
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: globals.node,
    },
    rules: {
      // Import rules
      "import-x/order": [
        "error",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          "newlines-between": "always",
          alphabetize: { order: "asc" },
        },
      ],
      "import-x/no-unresolved": "off",

      // Node rules
      "n/no-process-exit": "off",
      "n/no-unsupported-features/node-builtins": "off",

      // Unicorn rules — turn off overly opinionated ones for a small CLI
      "unicorn/no-process-exit": "off",
      "unicorn/prevent-abbreviations": "off",
      "unicorn/no-null": "off",
      "unicorn/prefer-top-level-await": "off",
    },
  },
  { ignores: ["node_modules/", "templates/"] },
  prettierPlugin,
];
