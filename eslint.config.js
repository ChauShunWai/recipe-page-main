import { defineConfig, includeIgnoreFile } from "eslint/config";
import css from "@eslint/css";
import eslintParserHTML from "@html-eslint/parser";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";
import { fileURLToPath } from "node:url";
import html from "@html-eslint/eslint-plugin";
import prettier from "eslint-config-prettier";
import { tailwind4 } from "tailwind-csstree";

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

export default defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
  {
    settings: {
      "better-tailwindcss": {
        entryPoint: "src/css/style.css",
      },
    },
  },
  {
    files: ["**/*.html"],
    plugins: { html },
    extends: [
      "html/recommended",
      eslintPluginBetterTailwindcss.configs.recommended,
    ],
    language: "html/html",
    languageOptions: {
      parser: eslintParserHTML,
    },
    rules: {
      "better-tailwindcss/enforce-consistent-line-wrapping": "off",
    },
  },
  {
    files: ["**/*.css"],
    language: "css/css",
    plugins: { css },
    extends: [
      "css/recommended",
      eslintPluginBetterTailwindcss.configs.recommended,
    ],
    languageOptions: {
      customSyntax: tailwind4,
      tolerant: true,
    },
    rules: {
      "css/no-invalid-at-rules": "off",
    },
  },
  prettier,
]);
