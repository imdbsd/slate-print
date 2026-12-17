import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import {defineConfig} from 'eslint/config';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: {js},
    extends: ['js/recommended'],
    languageOptions: {globals: globals.browser},
  },
  tseslint.configs.recommended,
  eslintReact.configs['recommended-typescript'],
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      'prettier/prettier': [
        'warn',
        {
          singleQuote: true,
          jsxBracketSameLine: true,
          prindWidth: 80,
          trailingComma: 'es5',
          bracketSpacing: false,
          parser: 'typescript',
        },
      ],
    },
  },
  eslintPluginPrettierRecommended,
]);
